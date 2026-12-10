import { jsPDF } from 'jspdf';
import { ISPDrugSheet, getDrugSheetRegulatoryDisplay } from '../types/ispDrugSheet';

/**
 * Generador de Fichas Educativas de Medicamentos en Formato PDF
 * Material educativo independiente · No oficial (uso formativo).
 */

// Helper to sanitize text for Latin characters in jsPDF
export function cleanPdfText(text: string | undefined | null): string {
  if (!text) return '';
  return text
    .replace(/[•●▪]/g, '-')
    .replace(/[★☆]/g, '*')
    .replace(/[❄❅]/g, '')
    .replace(/[⚠]/g, '!')
    .replace(/[💡]/g, '')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[—–]/g, '-')
    .replace(/[^\x00-\x7F\xC0-\xFF]/g, ' ')
    .trim();
}

/**
 * Genera y descarga directamente un archivo PDF educativo listo para imprimir.
 */
export function generateDrugSheetPDF(sheet: ISPDrugSheet): void {
  const reg = getDrugSheetRegulatoryDisplay(sheet);
  const regText = reg.ispRegistration;
  const saleText = reg.saleCondition;
  const bioeqText = reg.bioequivalence;
  const gesText = reg.gesCoverage;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  // Colors
  const primaryTeal = [13, 148, 136]; // #0d9488
  const darkSlate = [15, 23, 42]; // #0f172a
  const amberWarning = [217, 119, 6]; // #d97706
  const alertRed = [220, 38, 38]; // #dc2626

  // Helper for page break
  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - margin - 12) {
      doc.addPage();
      y = margin;
      drawHeaderSmall();
    }
  };

  const drawHeaderSmall = () => {
    doc.setFillColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.rect(margin, y, contentWidth, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text('MATERIAL EDUCATIVO INDEPENDIENTE - NO OFICIAL | PHARMATECH PRO', margin + 3, y + 5.5);
    doc.setFont('helvetica', 'normal');
    doc.text(`Ficha: ${cleanPdfText(sheet.dci)} | Reg. ISP: ${cleanPdfText(regText)}`, pageWidth - margin - 3, y + 5.5, { align: 'right' });
    y += 12;
  };

  // --- HEADER EDUCATIVO DE LA FICHA ---
  doc.setFillColor(darkSlate[0], darkSlate[1], darkSlate[2]);
  doc.rect(margin, y, contentWidth, 24, 'F');

  // Subheader bar
  doc.setFillColor(primaryTeal[0], primaryTeal[1], primaryTeal[2]);
  doc.rect(margin, y + 24, contentWidth, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(253, 230, 138); // Amber 200
  doc.text('MATERIAL EDUCATIVO INDEPENDIENTE - NO OFICIAL (USO FORMATIVO)', margin + 4, y + 6);

  doc.setFontSize(13);
  doc.setTextColor(255, 255, 255);
  doc.text('FICHA EDUCATIVA DE MEDICAMENTO PARA ESTUDIO', margin + 4, y + 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(226, 232, 240);
  doc.text('Referencia docente (D.S. 466, D.S. 404, D.S. 405, Ley 20.724) - Verificar en fuente oficial ISP / MINSAL / BCN', margin + 4, y + 19);

  const nowFormatted = new Date().toLocaleDateString('es-CL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  doc.text(`Emision: ${nowFormatted}`, pageWidth - margin - 4, y + 6, { align: 'right' });
  doc.text('Material no oficial', pageWidth - margin - 4, y + 11, { align: 'right' });
  doc.text(`Reg. ISP: ${cleanPdfText(regText)}`, pageWidth - margin - 4, y + 16, { align: 'right' });

  y += 30;

  // --- 1. CLASIFICACION REFERENCIAL Y TRAZABILIDAD ---
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(margin, y, contentWidth, 35, 2, 2, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 35, 2, 2, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
  doc.text(cleanPdfText(sheet.dci), margin + 4, y + 7);

  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(100, 116, 139);
  doc.text('CODIGO ATC:', margin + 4, y + 13);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  doc.text(cleanPdfText(sheet.atcCode), margin + 26, y + 13);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(100, 116, 139);
  doc.text('REGISTRO ISP:', margin + 65, y + 13);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  doc.text(cleanPdfText(regText), margin + 90, y + 13);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(100, 116, 139);
  doc.text('CLASE FARMACOLOGICA:', margin + 4, y + 19);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  const classText = doc.splitTextToSize(cleanPdfText(sheet.pharmacologicalClass), contentWidth - 45);
  doc.text(classText, margin + 44, y + 19);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(100, 116, 139);
  doc.text('MARCAS COMERCIALES:', margin + 4, y + 25);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  const tradeLines = doc.splitTextToSize(cleanPdfText(reg.tradeNames), contentWidth - 45);
  doc.text(tradeLines[0] || '', margin + 44, y + 25);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(100, 116, 139);
  doc.text('FUENTE Y FECHA CONSULTA:', margin + 4, y + 31);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(15, 23, 42);
  const sourceSummary = reg.isVerified ? `${reg.sourceLabel} (${reg.verifiedAt})` : 'Por verificar';
  const sourceLines = doc.splitTextToSize(cleanPdfText(sourceSummary), contentWidth - 52);
  doc.text(sourceLines[0] || '', margin + 50, y + 31);

  y += 39;

  // --- SELLOS DE TRAZABILIDAD (Condicion de Venta, Bioequivalencia, GES) ---
  const badgeY = y;
  const badgeH = 10;

  // Badge 1: Condición de Venta
  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(148, 163, 184);
  doc.roundedRect(margin, badgeY, 64, badgeH, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.8);
  doc.setTextColor(51, 65, 85);
  doc.text('CONDICION DE VENTA:', margin + 2, badgeY + 4);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.text(cleanPdfText(saleText).substring(0, 38), margin + 2, badgeY + 8);

  // Badge 2: Bioequivalencia
  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(148, 163, 184);
  doc.roundedRect(margin + 67, badgeY, 58, badgeH, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.8);
  doc.setTextColor(51, 65, 85);
  doc.text('BIOEQUIVALENCIA:', margin + 69, badgeY + 4);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.text(cleanPdfText(bioeqText), margin + 69, badgeY + 8);

  // Badge 3: Cobertura GES
  doc.setFillColor(239, 246, 255);
  doc.setDrawColor(59, 130, 246);
  doc.roundedRect(margin + 128, badgeY, contentWidth - 128, badgeH, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.8);
  doc.setTextColor(30, 64, 175);
  doc.text('COBERTURA GES:', margin + 130, badgeY + 4);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.text(cleanPdfText(gesText), margin + 130, badgeY + 8);

  y += badgeH + 4;

  // --- 2. ADVERTENCIAS DE ALMACENAMIENTO (Norma Técnica N° 147 del ISP) ---
  checkPageBreak(32);

  const isColdChain = sheet.storageConditions.isColdChain;
  if (isColdChain) {
    doc.setFillColor(240, 249, 255);
    doc.setDrawColor(2, 132, 199);
  } else {
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
  }
  doc.roundedRect(margin, y, contentWidth, 27, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  if (isColdChain) {
    doc.setTextColor(3, 105, 161);
    doc.text('[CADENA DE FRIO] ADVERTENCIA ESTRICTA DE ALMACENAMIENTO (Norma Tecnica N 147 del ISP)', margin + 4, y + 5.5);
  } else {
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text('CONDICIONES DE ALMACENAMIENTO Y CONSERVACION (Norma Tecnica N 147 del ISP)', margin + 4, y + 5.5);
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(15, 23, 42);
  doc.text(`- Rango de Temperatura: ${cleanPdfText(sheet.storageConditions.temperature)}`, margin + 4, y + 10.5);
  doc.text(`- Sensibilidad Fotoluminica: ${sheet.storageConditions.lightProtection ? 'Medicamento FOTOSENSIBLE (Conservar en empaque secundario original)' : 'Conservacion estandar protegida de la humedad'}`, margin + 4, y + 14.5);
  doc.text(`- Directriz Sanitaria ISP: ${cleanPdfText(sheet.storageConditions.ispStandardNote)}`, margin + 4, y + 18.5);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text('- Contingencia: Ante cualquier excursion termica fuera del rango, cuarentenar lote y reportar al Director Tecnico.', margin + 4, y + 23);

  y += 31;

  // --- 3. RIESGOS ASOCIADOS Y ADVERTENCIAS CRITICAS SEGUN EL ISP ---
  checkPageBreak(35);

  if (sheet.blackBoxWarning) {
    doc.setFillColor(254, 242, 242);
    doc.setDrawColor(220, 38, 38);
    doc.roundedRect(margin, y, contentWidth, 16, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(alertRed[0], alertRed[1], alertRed[2]);
    doc.text('[ALERTA SANITARIA] ADVERTENCIA DE CAJA NEGRA (BLACK BOX) ISP / FDA', margin + 4, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(127, 29, 29);
    const boxText = doc.splitTextToSize(cleanPdfText(sheet.blackBoxWarning), contentWidth - 8);
    doc.text(boxText, margin + 4, y + 9.5);

    y += 19;
  }

  // --- 4. CONTRAINDICACIONES Y EMBARAZO ---
  checkPageBreak(28);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
  doc.text('CONTRAINDICACIONES ABSOLUTAS Y PRECAUCIONES SANITARIAS', margin, y);
  y += 4;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);
  sheet.contraindications.forEach((ci) => {
    const ciLines = doc.splitTextToSize(`- ${cleanPdfText(ci)}`, contentWidth - 4);
    doc.text(ciLines, margin + 2, y);
    y += ciLines.length * 3.6;
  });

  // Embarazo y Lactancia
  y += 1.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text(`EMBARAZO Y LACTANCIA (Categoria de Riesgo Ref.: ${sheet.pregnancyLactation.fdaCategory}):`, margin, y);
  y += 3.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);
  const pregText = doc.splitTextToSize(cleanPdfText(sheet.pregnancyLactation.summary), contentWidth);
  doc.text(pregText, margin, y);
  y += pregText.length * 3.6 + 3;

  // --- 4.B REACCIONES ADVERSAS (RAM) Y FARMACOVIGILANCIA RED-RAM ISP ---
  if (sheet.adverseReactionsRAM && sheet.adverseReactionsRAM.length > 0) {
    checkPageBreak(20);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text('FARMACOVIGILANCIA RED-RAM (D.S. 3/2010 ART. 217) - RAM REFERENCIALES:', margin, y);
    y += 4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(71, 85, 105);
    sheet.adverseReactionsRAM.slice(0, 3).forEach((ram) => {
      const ramLines = doc.splitTextToSize(`- [${cleanPdfText(ram.frequency)}] ${cleanPdfText(ram.description)}`, contentWidth - 2);
      doc.text(ramLines, margin + 2, y);
      y += ramLines.length * 3.4;
    });
    y += 2;
  }

  // --- 5. INTERACCIONES MEDICAMENTOSAS CRITICAS SEGUN ISP ---
  if (sheet.criticalInteractions && sheet.criticalInteractions.length > 0) {
    checkPageBreak(30);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text('INTERACCIONES MEDICAMENTOSAS DE ALTO RIESGO CLINICO', margin, y);
    y += 4;

    sheet.criticalInteractions.forEach((inter) => {
      checkPageBreak(15);
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(margin, y, contentWidth, 13.5, 1.5, 1.5, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
      doc.text(`Farmaco: ${cleanPdfText(inter.drug)}`, margin + 3, y + 4);

      doc.setFontSize(7);
      doc.setTextColor(inter.severity === 'Alta' ? alertRed[0] : amberWarning[0], inter.severity === 'Alta' ? alertRed[1] : amberWarning[1], inter.severity === 'Alta' ? alertRed[2] : amberWarning[2]);
      doc.text(`Riesgo: ${cleanPdfText(inter.severity)}`, pageWidth - margin - 3, y + 4, { align: 'right' });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(71, 85, 105);
      doc.text(`Efecto: ${cleanPdfText(inter.clinicalEffect).substring(0, 115)}`, margin + 3, y + 7.8);
      doc.text(`Conducta TENS: ${cleanPdfText(inter.recommendation).substring(0, 115)}`, margin + 3, y + 11.2);

      y += 15.5;
    });
  }

  // --- 6. INDICACIONES REFERENCIALES Y POSOLOGIA ---
  checkPageBreak(26);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
  doc.text('INDICACIONES REFERENCIALES Y POSOLOGIA (VERIFICAR FOLLETO ISP)', margin, y);
  y += 4;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(51, 65, 85);
  doc.text(`- Indicaciones: ${cleanPdfText(sheet.therapeuticIndications.join(', '))}`, margin + 2, y);
  y += 4.5;
  const adultPos = doc.splitTextToSize(`- Posologia Adultos: ${cleanPdfText(sheet.posologyAdult)}`, contentWidth - 4);
  doc.text(adultPos, margin + 2, y);
  y += adultPos.length * 3.6;
  const pedPos = doc.splitTextToSize(`- Consideraciones Pediatricas: ${cleanPdfText(sheet.posologyPediatric)}`, contentWidth - 4);
  doc.text(pedPos, margin + 2, y);
  y += pedPos.length * 3.6 + 3;

  // --- 7. ROL DEL TENS EN DISPENSACION Y BUENAS PRACTICAS (BPD D.S. 466) ---
  checkPageBreak(25);

  doc.setFillColor(240, 253, 250);
  doc.setDrawColor(94, 234, 212);
  doc.roundedRect(margin, y, contentWidth, 22, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(primaryTeal[0], primaryTeal[1], primaryTeal[2]);
  doc.text('ORIENTACION DE DISPENSACION PARA EL TENS (D.S. N 466)', margin + 4, y + 4.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(19, 78, 74);
  sheet.tensDispensingRole.slice(0, 3).forEach((role, idx) => {
    const roleLines = doc.splitTextToSize(`- ${cleanPdfText(role)}`, contentWidth - 8);
    doc.text(roleLines, margin + 4, y + 8.5 + idx * 4);
  });

  y += 25;

  // --- 8. PERLA RAPIDA DE MOSTRADOR ---
  checkPageBreak(14);
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(245, 158, 11);
  doc.roundedRect(margin, y, contentWidth, 11, 1.5, 1.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(180, 83, 9);
  doc.text('PERLA RAPIDA DE MOSTRADOR:', margin + 3, y + 4);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.setTextColor(120, 53, 15);
  const pearlLines = doc.splitTextToSize(cleanPdfText(sheet.summaryPearl), contentWidth - 6);
  doc.text(pearlLines, margin + 3, y + 7.8);

  y += 14;

  if (sheet.clinicalReferenceSources && sheet.clinicalReferenceSources.length > 0) {
    checkPageBreak(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(51, 65, 85);
    doc.text('FUENTES CLINICAS Y ALERTAS CONSULTADAS (MATERIAL EDUCATIVO):', margin, y + 3);
    y += 5.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    sheet.clinicalReferenceSources.forEach((src) => {
      const refLines = doc.splitTextToSize(
        `- ${cleanPdfText(src.name)}: ${cleanPdfText(src.url)} (Consulta: ${cleanPdfText(src.consultedAt)})`,
        contentWidth - 2
      );
      checkPageBreak(refLines.length * 3.2 + 2);
      doc.text(refLines, margin + 2, y);
      y += refLines.length * 3.2;
    });
    y += 3;
  }

  // --- 9. AVISO EDUCATIVO Y VERIFICACION EN FUENTE OFICIAL ---
  checkPageBreak(22);
  y = Math.max(y, pageHeight - margin - 20);

  doc.setFillColor(255, 251, 235);
  doc.setDrawColor(217, 119, 6);
  doc.roundedRect(margin, y, contentWidth, 16, 1.5, 1.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.8);
  doc.setTextColor(146, 64, 14);
  doc.text('MATERIAL EDUCATIVO INDEPENDIENTE - NO OFICIAL', margin + 3, y + 4.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.3);
  doc.setTextColor(120, 53, 15);
  const disclaimerLines = doc.splitTextToSize(
    'Este documento es una sintesis docente y no es emitido por el ISP, MINSAL ni un establecimiento sanitario. Registros sanitarios, marcas comerciales, condiciones de venta, cobertura GES y bioequivalencia requieren verificacion por producto en la fuente oficial vigente (ISP: ispch.cl, MINSAL: minsal.cl, BCN: bcn.cl).',
    contentWidth - 6
  );
  doc.text(disclaimerLines, margin + 3, y + 8.5);

  // Save the generated PDF file directly to downloads
  const filename = `Ficha_Educativa_${sheet.dci.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;
  doc.save(filename);
  try {
    localStorage.setItem('pharmatech_pdf_downloaded', 'true');
  } catch {}
}

/**
 * Retorna el documento HTML estructurado para vista previa y renderizado de impresión A4.
 */
export function getDrugSheetPrintHtml(sheet: ISPDrugSheet): string {
  const reg = getDrugSheetRegulatoryDisplay(sheet);
  const regText = reg.ispRegistration;
  const saleText = reg.saleCondition;
  const bioeqText = reg.bioequivalence;
  const gesText = reg.gesCoverage;

  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Ficha Educativa (No oficial) — ${sheet.dci}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 10mm 12mm;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      line-height: 1.35;
      font-size: 11px;
    }
    .header-bar {
      background: #0f172a;
      color: #ffffff;
      padding: 14px 16px;
      border-radius: 8px 8px 0 0;
      border-bottom: 3px solid #0d9488;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    .minsal-tag {
      font-size: 8.5px;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #99f6e4;
      margin-bottom: 4px;
    }
    .main-title {
      font-size: 16px;
      font-weight: 800;
      letter-spacing: -0.01em;
      color: #ffffff;
    }
    .subtitle {
      font-size: 9.5px;
      color: #cbd5e1;
      margin-top: 2px;
    }
    .meta-box {
      text-align: right;
      font-size: 9px;
      color: #e2e8f0;
    }
    .badge-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 10px 0;
    }
    .badge {
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 9.5px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .badge-sale {
      background: #fef3c7;
      color: #92400e;
      border: 1px solid #f59e0b;
    }
    .badge-bio {
      background: #fef08a;
      color: #713f12;
      border: 1px solid #eab308;
    }
    .badge-ges {
      background: #dbeafe;
      color: #1e40af;
      border: 1px solid #3b82f6;
    }
    .badge-cold {
      background: #e0f2fe;
      color: #0369a1;
      border: 1px solid #0284c7;
    }
    .drug-identity-card {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 12px 14px;
      margin-bottom: 12px;
    }
    .dci-title {
      font-size: 18px;
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 6px;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px 16px;
      font-size: 10px;
    }
    .label {
      font-weight: 700;
      color: #64748b;
    }
    .section-title {
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #0f172a;
      border-bottom: 1.5px solid #0d9488;
      padding-bottom: 3px;
      margin-top: 10px;
      margin-bottom: 6px;
    }
    .storage-box {
      background: #f0fdf4;
      border: 1.5px solid #86efac;
      border-radius: 8px;
      padding: 10px 12px;
      margin: 8px 0;
    }
    .storage-box.cold {
      background: #f0f9ff;
      border: 1.5px solid #7dd3fc;
    }
    .black-box-alert {
      background: #fef2f2;
      border: 1.5px solid #ef4444;
      border-radius: 8px;
      padding: 8px 12px;
      margin: 8px 0;
      color: #991b1b;
    }
    .interaction-table {
      width: 100%;
      border-collapse: collapse;
      margin: 6px 0;
      font-size: 9.5px;
    }
    .interaction-table th {
      background: #f1f5f9;
      color: #334155;
      text-align: left;
      padding: 5px 8px;
      border: 1px solid #cbd5e1;
      font-weight: 700;
    }
    .interaction-table td {
      padding: 5px 8px;
      border: 1px solid #e2e8f0;
      vertical-align: top;
    }
    .tens-box {
      background: #f0fdfa;
      border: 1px solid #5eead4;
      border-radius: 8px;
      padding: 10px 12px;
      margin: 8px 0;
      color: #134e4a;
    }
    .pearl-box {
      background: #fffbeb;
      border: 1px solid #fde68a;
      border-radius: 8px;
      padding: 8px 12px;
      margin: 8px 0;
      color: #92400e;
      font-size: 10px;
    }
    .signature-row {
      margin-top: 24px;
      display: flex;
      justify-content: space-around;
      padding-top: 10px;
    }
    .signature-line {
      border-top: 1px solid #94a3b8;
      width: 200px;
      text-align: center;
      padding-top: 4px;
      font-size: 9px;
      font-weight: 700;
      color: #64748b;
    }
    .footer-note {
      text-align: center;
      font-size: 8px;
      color: #94a3b8;
      margin-top: 14px;
      border-top: 1px solid #f1f5f9;
      padding-top: 6px;
    }
  </style>
</head>
<body>
  <div class="header-bar">
    <div>
      <div class="minsal-tag">Material educativo independiente · No oficial</div>
      <div class="main-title">FICHA EDUCATIVA DE MEDICAMENTO (USO FORMATIVO)</div>
      <div class="subtitle">Guía docente para estudio TENS · No emitida por ISP ni MINSAL · Verificar datos en fuente oficial vigente</div>
    </div>
    <div class="meta-box">
      <div><strong>Emisión:</strong> ${new Date().toLocaleDateString('es-CL')}</div>
      <div><strong>Reg. ISP:</strong> ${regText}</div>
      <div><strong>Estado:</strong> Material no oficial (${reg.statusLabel})</div>
    </div>
  </div>

  <div class="badge-strip">
    <span class="badge" style="background:#f1f5f9;color:#334155;border:1px solid #94a3b8;">Condición de Venta: ${saleText}</span>
    <span class="badge" style="background:#f1f5f9;color:#334155;border:1px solid #94a3b8;">Bioequivalencia: ${bioeqText}</span>
    <span class="badge badge-ges">Cobertura GES: ${gesText}</span>
    ${sheet.storageConditions.isColdChain ? '<span class="badge badge-cold">❄ CADENA DE FRÍO (2°C - 8°C)</span>' : ''}
  </div>

  <div class="drug-identity-card">
    <div class="dci-title">${sheet.dci}</div>
    <div class="grid-2">
      <div><span class="label">Código ATC:</span> ${sheet.atcCode}</div>
      <div><span class="label">Registro Sanitario ISP:</span> ${regText}</div>
      <div><span class="label">Clase Farmacológica:</span> ${sheet.pharmacologicalClass}</div>
      <div><span class="label">Marco Normativo:</span> ${reg.legalBasis}</div>
      <div style="grid-column: 1 / -1;"><span class="label">Marcas comerciales:</span> ${reg.tradeNames}</div>
      <div><span class="label">Fuente Oficial del Producto:</span> ${reg.sourceLabel}</div>
      <div><span class="label">Fecha de Consulta:</span> ${reg.verifiedAt}</div>
      ${
        sheet.clinicalReferenceSources && sheet.clinicalReferenceSources.length > 0
          ? `<div style="grid-column: 1 / -1; margin-top: 2px;"><span class="label">Fuentes Clínicas Consultadas (Educativo):</span> ${sheet.clinicalReferenceSources
              .map((s) => `${s.name} (${s.url} · ${s.consultedAt})`)
              .join(' | ')}</div>`
          : ''
      }
    </div>
  </div>

  <div class="section-title">1. Condiciones de Almacenamiento y Conservación (Referencia Norma Técnica N° 147)</div>
  <div class="storage-box ${sheet.storageConditions.isColdChain ? 'cold' : ''}">
    <div style="font-weight: 700; margin-bottom: 4px; color: ${sheet.storageConditions.isColdChain ? '#0369a1' : '#15803d'};">
      ${sheet.storageConditions.isColdChain ? '❄ MEDICAMENTO TERMOLÁBIL — CADENA DE FRÍO (Referencia NT 147)' : '✓ ALMACENAMIENTO A TEMPERATURA CONTROLADA (Referencia NT 147)'}
    </div>
    <div><strong>• Rango Térmico:</strong> ${sheet.storageConditions.temperature}</div>
    <div><strong>• Fotosensibilidad y Humedad:</strong> ${sheet.storageConditions.lightProtection ? 'Medicamento FOTOSENSIBLE. Proteger de luz directa y conservar en estuche original. Humedad relativa < 65%.' : 'Conservación estándar protegido de la humedad (<65% HR).'}</div>
    <div><strong>• Nota Técnica Referencial:</strong> ${sheet.storageConditions.ispStandardNote}</div>
    <div><strong>• Contingencia de Cadena de Frío:</strong> En caso de excursión térmica fuera del rango autorizado, cuarentenar el lote y reportar al Director Técnico (D.S. 466).</div>
  </div>

  ${sheet.blackBoxWarning ? `
  <div class="black-box-alert">
    <div style="font-weight: 800; font-size: 10px; margin-bottom: 2px;">⚠ ADVERTENCIA DE SEGURIDAD (REFERENCIAL — VERIFICAR EN ISP / FDA):</div>
    <div style="font-size: 9.5px;">${sheet.blackBoxWarning}</div>
  </div>
  ` : ''}

  <div class="section-title">2. Riesgos Sanitarios, Contraindicaciones y Seguridad Materno-Fetal</div>
  <div style="margin: 4px 0 8px 0; font-size: 10px;">
    <div><strong>• Contraindicaciones Referenciales:</strong> ${sheet.contraindications.join('; ')}</div>
    <div style="margin-top: 3px;"><strong>• Embarazo y Lactancia (Categoría: ${sheet.pregnancyLactation.fdaCategory}):</strong> ${sheet.pregnancyLactation.summary}</div>
  </div>

  ${sheet.adverseReactionsRAM && sheet.adverseReactionsRAM.length > 0 ? `
  <div style="margin: 6px 0; padding: 6px 10px; background: #fefce8; border: 1px solid #fde047; border-radius: 6px; font-size: 9.5px; color: #713f12;">
    <strong>• Farmacovigilancia y Reacciones Adversas (RAM) prioritarias (RED-RAM):</strong>
    <ul style="margin: 3px 0 0 16px;">
      ${sheet.adverseReactionsRAM.map((r) => `<li><strong>${r.frequency}:</strong> ${r.description}</li>`).join('')}
    </ul>
  </div>
  ` : ''}

  <div class="section-title">3. Interacciones Medicamentosas Críticas (Referencia)</div>
  <table class="interaction-table">
    <thead>
      <tr>
        <th style="width: 25%;">Fármaco / Sustancia</th>
        <th style="width: 12%;">Severidad</th>
        <th style="width: 33%;">Efecto Clínico</th>
        <th style="width: 30%;">Recomendación TENS</th>
      </tr>
    </thead>
    <tbody>
      ${sheet.criticalInteractions.map((i) => `
        <tr>
          <td><strong>${i.drug}</strong></td>
          <td style="color:${i.severity === 'Alta' ? '#dc2626' : '#d97706'};font-weight:700;">${i.severity}</td>
          <td>${i.clinicalEffect}</td>
          <td>${i.recommendation}</td>
        </tr>
      `).join('')}
    </tbody>
  </table>

  <div class="section-title">4. Indicaciones Referenciales y Pautas Posológicas (Verificar en Folleto ISP)</div>
  <div style="margin: 4px 0 8px 0; font-size: 10px;">
    <div><strong>• Indicaciones Referenciales:</strong> ${sheet.therapeuticIndications.join('; ')}</div>
    <div style="margin-top: 3px;"><strong>• Posología Adultos:</strong> ${sheet.posologyAdult}</div>
    <div style="margin-top: 3px;"><strong>• Consideraciones Pediátricas:</strong> ${sheet.posologyPediatric}</div>
  </div>

  <div class="section-title">5. Orientación para el Técnico en Farmacia (Buenas Prácticas de Dispensación)</div>
  <div class="tens-box">
    <ul style="padding-left: 16px;">
      ${sheet.tensDispensingRole.map((role) => `<li style="margin-bottom: 2px;">${role}</li>`).join('')}
    </ul>
  </div>

  <div class="pearl-box">
    <strong>💡 Perla Clínica Rápida de Mostrador:</strong> ${sheet.summaryPearl}
  </div>

  <div style="margin-top: 14px; padding: 8px 10px; background: #fffbeb; border: 1px solid #f59e0b; border-radius: 6px; font-size: 8.5px; color: #78350f; line-height: 1.4;">
    <strong>Material educativo independiente · No oficial:</strong> Este documento tiene fines estrictamente formativos y no es emitido por el ISP, MINSAL ni por un establecimiento sanitario. Los registros sanitarios, marcas comerciales, condiciones de venta, cobertura GES y bioequivalencia requieren verificación por producto en las fuentes oficiales vigentes: Instituto de Salud Pública (ispch.cl), MINSAL (minsal.cl) y Biblioteca del Congreso Nacional (bcn.cl).
  </div>
</body>
</html>
  `;
}

/**
 * Genera el documento HTML completo y abre el diálogo nativo de impresión / "Guardar como PDF"
 * como material educativo independiente (no oficial).
 */
export function printDrugSheetOfficial(sheet: ISPDrugSheet): void {
  const printContent = getDrugSheetPrintHtml(sheet);

  // Use hidden iframe to avoid popup blocker and iframe limitations
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document || iframe.contentDocument;
  if (doc) {
    doc.open();
    doc.write(printContent);
    doc.close();

    setTimeout(() => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        localStorage.setItem('pharmatech_pdf_downloaded', 'true');
      } catch {
        window.print();
      }
    }, 400);

    // Clean up iframe after printing
    setTimeout(() => {
      try {
        document.body.removeChild(iframe);
      } catch {
        // Ignored
      }
    }, 60000);
  }
}
