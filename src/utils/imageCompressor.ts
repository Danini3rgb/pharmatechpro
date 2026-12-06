/**
 * imageCompressor.ts
 * Utilidad de seguridad y optimización para comprobantes de pago y transferencias.
 *
 * Peligros que soluciona:
 * 1. Desbordamiento de 1 MiB en Firestore: las cámaras de teléfonos modernos toman fotos
 *    de 5 a 15 MB. Convertidas a Base64 crudo superan los 10-20 MB, rompiendo Firestore y
 *    saturando la red móvil del usuario.
 * 2. Carga de archivos maliciosos: valida tipos MIME permitidos (JPG, PNG, WEBP, PDF)
 *    e impide subida de scripts o ejecutables (.exe, .sh, .html, .svg peligroso).
 * 3. Legibilidad de comprobante: redimensiona con algoritmo bilineal preservando
 *    la máxima nitidez en texto pequeño (RUT, N° de operación TEF, montos y fecha).
 */

export interface ProcessedReceipt {
  dataUrl: string;
  compressedSizeKb: number;
  originalSizeKb: number;
  fileName: string;
  fileType: string;
  isImage: boolean;
  isPdf: boolean;
}

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
const ALLOWED_MIME_TYPES = [...ALLOWED_IMAGE_TYPES, 'application/pdf'];
const MAX_RAW_SIZE_BYTES = 12 * 1024 * 1024; // 12 MB máximo de archivo original
const MAX_IMAGE_DIMENSION = 1280; // Resolución óptima para leer TEF sin gastar memoria
const JPEG_QUALITY = 0.78; // Balance perfecto de nitidez y peso (~100-200 KB)

export async function processAndCompressReceipt(file: File): Promise<ProcessedReceipt> {
  const originalSizeKb = Math.round(file.size / 1024);

  // 1. Validación de seguridad de tipo MIME
  const mimeType = (file.type || '').toLowerCase();
  const fileExt = (file.name.split('.').pop() || '').toLowerCase();

  const isAllowedMime = ALLOWED_MIME_TYPES.includes(mimeType);
  const isAllowedExt = ['jpg', 'jpeg', 'png', 'webp', 'pdf'].includes(fileExt);

  if (!isAllowedMime && !isAllowedExt) {
    throw new Error(
      '⚠️ Tipo de archivo no permitido. Solo se aceptan capturas de imagen (JPG, PNG, WEBP) o documentos PDF oficiales de transferencia.'
    );
  }

  // 2. Validación de tamaño máximo de archivo de entrada
  if (file.size > MAX_RAW_SIZE_BYTES) {
    throw new Error(
      `⚠️ El archivo original es demasiado pesado (${originalSizeKb} KB). El límite máximo admitido es 12 MB.`
    );
  }

  // 3. Validación de archivo vacío o corrupto
  if (file.size < 512) {
    throw new Error('⚠️ El archivo seleccionado está vacío o corrupto (menos de 512 bytes).');
  }

  const isPdf = mimeType === 'application/pdf' || fileExt === 'pdf';

  // Manejo de PDF
  if (isPdf) {
    if (file.size > 750 * 1024) {
      throw new Error(
        `⚠️ El documento PDF pesa ${originalSizeKb} KB. Para evitar límites en la base de datos (máx 1 MiB), por favor sube una captura de pantalla del comprobante o un PDF inferior a 700 KB.`
      );
    }

    const dataUrl = await readFileAsDataUrl(file);
    return {
      dataUrl,
      compressedSizeKb: originalSizeKb,
      originalSizeKb,
      fileName: sanitizeFileName(file.name),
      fileType: 'application/pdf',
      isImage: false,
      isPdf: true,
    };
  }

  // Manejo de Imágenes con compresión y reescalado Canvas
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error('Error al leer el archivo de imagen.'));
    reader.onload = () => {
      const img = new Image();

      img.onerror = () => {
        reject(new Error('El archivo no es una imagen válida o está dañado.'));
      };

      img.onload = () => {
        try {
          let { width, height } = img;

          // Reescalar manteniendo proporción si excede MAX_IMAGE_DIMENSION
          if (width > MAX_IMAGE_DIMENSION || height > MAX_IMAGE_DIMENSION) {
            if (width > height) {
              height = Math.round((height * MAX_IMAGE_DIMENSION) / width);
              width = MAX_IMAGE_DIMENSION;
            } else {
              width = Math.round((width * MAX_IMAGE_DIMENSION) / height);
              height = MAX_IMAGE_DIMENSION;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          if (!ctx) {
            throw new Error('No se pudo inicializar el procesador de imágenes.');
          }

          // Fondo blanco para prevenir transparencias negras al exportar a JPEG
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, width, height);

          // Calidad de renderizado suave
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';

          ctx.drawImage(img, 0, 0, width, height);

          // Exportar como JPEG optimizado
          const compressedDataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
          const compressedSizeBytes = Math.round((compressedDataUrl.length * 3) / 4);
          const compressedSizeKb = Math.round(compressedSizeBytes / 1024);

          resolve({
            dataUrl: compressedDataUrl,
            compressedSizeKb,
            originalSizeKb,
            fileName: sanitizeFileName(file.name.replace(/\.[^/.]+$/, '') + '.jpg'),
            fileType: 'image/jpeg',
            isImage: true,
            isPdf: false,
          });
        } catch (err: any) {
          reject(new Error(err?.message || 'Error durante la compresión de la imagen.'));
        }
      };

      img.src = reader.result as string;
    };

    reader.readAsDataURL(file);
  });
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Error al leer el documento.'));
    reader.onload = () => resolve(reader.result as string);
    reader.readAsDataURL(file);
  });
}

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
}
