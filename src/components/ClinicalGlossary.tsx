import React, { useState, useMemo } from 'react';
import { SHOW_PRECEPTOR_IA } from '../config/featureFlags';
import {
  Search,
  BookMarked,
  Filter,
  Copy,
  Check,
  ShieldCheck,
  Scale,
  Sparkles,
  ExternalLink,
  BookOpen,
  AlertTriangle,
  HelpCircle,
  FileText,
  Building2,
  ThermometerSnowflake,
  Clock,
  ChevronRight,
  Info,
  Printer,
} from 'lucide-react';

export interface ClinicalGlossaryItem {
  id: string;
  term: string;
  shortAcronym?: string;
  category: 'ISP y Farmacovigilancia' | 'D.S. 466 (Reglamento de Farmacias)' | 'D.S. 404 y 405 (Controlados)' | 'Ley de Fármacos (Ley 20.724)' | 'Cadena de Frío y BPD' | 'Farmacia Asistencial';
  legalSource: string; // e.g. "D.S. 466 Art. 35", "Ley 20.724 Art. 100"
  definition: string;
  clinicalImpact: string;
  tensDispensingTip: string;
  penaltyOrPitfall?: string;
  tags: string[];
}

export const CLINICAL_LEGAL_TERMS: ClinicalGlossaryItem[] = [
  // --- ISP & FARMACOVIGILANCIA ---
  {
    id: 'isp-definicion',
    term: 'Instituto de Salud Pública de Chile (ISP)',
    shortAcronym: 'ISP',
    category: 'ISP y Farmacovigilancia',
    legalSource: 'Ley N° 18.122 y Código Sanitario (Libro VI)',
    definition: 'Organismo público de referencia nacional encargado del registro sanitario, control de calidad, bioequivalencia, inspección y vigilancia de todos los productos farmacéuticos, cosméticos y dispositivos médicos que circulan en Chile.',
    clinicalImpact: 'Ningún medicamento puede venderse o administrarse en Chile sin contar con su Registro Sanitario ISP otorgado (código alfanumérico visible en el envase, ej. F-18450/21).',
    tensDispensingTip: 'Verificar siempre que el envase contenga el número de Registro ISP visible y el precinto intacto al momento de la recepción técnica en bodega.',
    penaltyOrPitfall: 'Comercializar productos sin registro ISP o adulterados constituye delito sanitario tipificado en el Código Sanitario con sumario y clausura.',
    tags: ['isp', 'registro sanitario', 'código sanitario', 'autorización', 'vigilancia'],
  },
  {
    id: 'red-ram',
    term: 'Plataforma RED-RAM y Notificación de SRAM',
    shortAcronym: 'RED-RAM',
    category: 'ISP y Farmacovigilancia',
    legalSource: 'D.S. N° 3/2010 (Art. 217), Norma Técnica N° 140 MINSAL/ISP y Res. Ex. ISP N° 1.287/2012',
    definition: 'Sistema informático oficial del Centro Nacional de Farmacovigilancia del ISP donde los profesionales y técnicos reportan las Sospechas de Reacciones Adversas a Medicamentos (SRAM) y fallas de calidad.',
    clinicalImpact: 'Permite identificar alertas poblacionales tempranas, como lotes contaminados, efectos adversos raros pero mortales, o falta de eficacia en medicamentos esenciales.',
    tensDispensingTip: 'Toda reacción adversa grave (que provoque hospitalización, riesgo vital o muerte) o inesperada debe comunicarse inmediatamente al Químico Farmacéutico para el envío de la ficha RED-RAM en un plazo no mayor a 72 horas.',
    penaltyOrPitfall: 'No es requisito tener certeza absoluta para reportar; basta con la fundada SOSPECHA clínica de que el fármaco causó el evento adverso.',
    tags: ['red-ram', 'farmacovigilancia', 'sram', 'ram', 'notificación', 'isp'],
  },
  {
    id: 'bioequivalencia-franja-amarilla',
    term: 'Bioequivalencia y Franja Amarilla Oficial',
    shortAcronym: 'BE',
    category: 'Ley de Fármacos (Ley 20.724)',
    legalSource: 'Ley N° 20.724 (Art. 100 Código Sanitario) y D.S. N° 3/2010 MINSAL',
    definition: 'Certificación técnica emitida por el ISP que demuestra mediante ensayos in vivo que dos medicamentos con el mismo principio activo alcanzan igual concentración en sangre a la misma velocidad que el fármaco de referencia original.',
    clinicalImpact: 'Garantiza intercambiabilidad terapéutica con la misma eficacia y perfil de seguridad clínica a menor costo para el usuario.',
    tensDispensingTip: 'Se identifica obligatoriamente por la FRANJA AMARILLA horizontal en el tercio inferior del envase con la leyenda en mayúsculas: "BIOEQUIVALENTE". En mostrador, el técnico debe informar al paciente sobre la opción bioequivalente disponible.',
    penaltyOrPitfall: 'Un fármaco genérico NO es bioequivalente a menos que apruebe los estudios del ISP y porte la franja amarilla oficial. No intercambiar fármacos de estrecho margen terapéutico sin autorización.',
    tags: ['bioequivalencia', 'franja amarilla', 'ley 20724', 'intercambiabilidad', 'isp'],
  },
  {
    id: 'prohibicion-canela',
    term: 'Prohibición de la "Canela" o Incentivos Económicos',
    category: 'Ley de Fármacos (Ley 20.724)',
    legalSource: 'Ley N° 20.724 (Art. 100 Código Sanitario)',
    definition: 'Prohibición legal estricta y absoluta de cualquier incentivo económico, comisión, bonificación o premio pecuniario dirigido al personal de farmacia por inducir, preferir o cambiar la venta de una marca o laboratorio específico.',
    clinicalImpact: 'Protege el derecho de salud del paciente y la ética profesional del equipo dispensador, impidiendo que el tratamiento prescrito sea alterado por motivos de lucro comercial.',
    tensDispensingTip: 'El técnico debe dispensar con estricto apego a la prescripción médica o informar neutralmente la alternativa bioequivalente más económica cuando el usuario solicite sustitución por DCI.',
    penaltyOrPitfall: 'El pago o cobro de "canela" es sancionado por la SEREMI y el ISP con multas de hasta 1.000 UTM y eventual inhabilitación profesional.',
    tags: ['canela', 'ley 20724', 'código sanitario', 'ética', 'comisiones', 'multas'],
  },
  {
    id: 'prescripcion-dci',
    term: 'Prescripción por DCI (Denominación Común Internacional)',
    shortAcronym: 'DCI',
    category: 'Ley de Fármacos (Ley 20.724)',
    legalSource: 'Ley N° 20.724 (Art. 101 Código Sanitario)',
    definition: 'Obligación médica de prescribir todo medicamento señalando su Denominación Común Internacional (nombre genérico del principio activo oficializado por la OMS), pudiendo agregar la marca comercial de fantasía únicamente como recomendación.',
    clinicalImpact: 'Evita monopolios de marcas comerciales y faculta al paciente a elegir libremente la alternativa de menor precio o el genérico bioequivalente.',
    tensDispensingTip: 'Al leer una receta médica, identificar en primer lugar la DCI (ej. "Losartán Potásico 50 mg") antes de buscar la marca comercial en el software de farmacia.',
    penaltyOrPitfall: 'Recetas que contengan únicamente nombre de fantasía sin señalar la DCI infringen el Código Sanitario.',
    tags: ['dci', 'genérico', 'ley 20724', 'prescripción', 'receta médica'],
  },
  // --- DECRETO SUPREMO N° 466 ---
  {
    id: 'farmacia-centro-salud',
    term: 'La Farmacia como Centro de Salud',
    category: 'D.S. 466 (Reglamento de Farmacias)',
    legalSource: 'Decreto Supremo N° 466 / 1984 (Art. 1 y Art. 3 Código Sanitario)',
    definition: 'Definición legal según la cual las farmacias son centros de salud vinculados a la red sanitaria nacional, cuya misión principal es la custodia, preparación, fraccionamiento y dispensación informada de medicamentos.',
    clinicalImpact: 'Supera el concepto meramente mercantil de "comercio" o "tienda": prima el fin sanitario de salud pública, la continuidad del servicio y la farmacovigilancia.',
    tensDispensingTip: 'Cada acto de dispensación debe acompañarse de orientación técnica clara: posología, advertencias de conservación y recordatorio de no automedicarse.',
    penaltyOrPitfall: 'Subordinar la salud del paciente a metas comerciales de venta rápida contraviene el espíritu del D.S. 466.',
    tags: ['ds 466', 'centro de salud', 'farmacia', 'reglamento', 'minsal'],
  },
  {
    id: 'direccion-tecnica-qf',
    term: 'Dirección Técnica Químico Farmacéutica',
    shortAcronym: 'DT',
    category: 'D.S. 466 (Reglamento de Farmacias)',
    legalSource: 'D.S. N° 466 (Art. 5, 6 y 7) y Código Sanitario (Art. 129)',
    definition: 'Exigencia sanitaria que impone que toda farmacia, droguería o almacén farmacéutico debe funcionar bajo la dirección y presencia permanente y continua de un profesional Químico Farmacéutico durante todo su horario de atención al público.',
    clinicalImpact: 'Garantiza la supervisión técnica de los procesos de almacenamiento, control de estupefacientes, recetario magistral y resolución de consultas terapéuticas complejas.',
    tensDispensingTip: 'El TENS en farmacia no debe atender público si el Químico Farmacéutico no se encuentra presente físicamente en el establecimiento (o su reemplazante legal acreditado).',
    penaltyOrPitfall: 'El funcionamiento de una farmacia sin la presencia del DT es causal inmediata de sumario sanitario y clausura por la SEREMI de Salud.',
    tags: ['dirección técnica', 'químico farmacéutico', 'ds 466', 'seremi', 'clausura'],
  },
  {
    id: 'petitorio-minimo',
    term: 'Petitorio Mínimo Nacional de Medicamentos',
    category: 'D.S. 466 (Reglamento de Farmacias)',
    legalSource: 'D.S. N° 466 (Art. 25 a 28) y Resolución Ministerial Exenta',
    definition: 'Nómina oficial de medicamentos esenciales que toda farmacia comunitaria del país debe mantener obligatoriamente en stock permanente para asegurar la respuesta inmediata ante patologías prevalentes.',
    clinicalImpact: 'Asegura que medicamentos críticos (ej. antibióticos básicos, analgésicos, antipiréticos, broncodilatadores y antihipertensivos) estén siempre disponibles para la comunidad.',
    tensDispensingTip: 'Reportar de inmediato al Director Técnico cualquier quiebre o stock crítico de productos pertenecientes al Petitorio Mínimo para su reposición prioritaria.',
    penaltyOrPitfall: 'No tener disponible en mostrador algún fármaco del Petitorio Mínimo durante una fiscalización de la SEREMI genera multas y actas de infracción.',
    tags: ['petitorio mínimo', 'ds 466', 'stock obligatorio', 'seremi', 'minsal'],
  },
  {
    id: 'turnos-urgencia',
    term: 'Turnos de Urgencia Farmacéutica Obligatorios',
    category: 'D.S. 466 (Reglamento de Farmacias)',
    legalSource: 'D.S. N° 466 (Art. 14 a 19) y Código Sanitario',
    definition: 'Régimen de atención fijado por la SEREMI de Salud que obliga a las farmacias designadas a permanecer abiertas en horario nocturno, domingos y festivos para asegurar el acceso ininterrumpido a medicamentos.',
    clinicalImpact: 'Garantiza que una persona con urgencia médica nocturna pueda adquirir analgésicos, antibióticos o insumos de primeros auxilios sin importar la hora.',
    tensDispensingTip: 'Durante el turno de urgencia, la farmacia debe exhibir en su frontis de manera visible e iluminada el cartel oficial del turno y mantener al DT en funciones.',
    penaltyOrPitfall: 'No abrir o cerrar antes del horario fijado en el turno de urgencia es una falta sanitaria de extrema gravedad sancionada con las penas máximas del Código Sanitario.',
    tags: ['turnos', 'urgencia', 'ds 466', 'seremi', 'nocturno'],
  },
  {
    id: 'rotulacion-magistral',
    term: 'Requisitos de Rotulación Magistral (Art. 60 D.S. 466)',
    category: 'D.S. 466 (Reglamento de Farmacias)',
    legalSource: 'D.S. N° 466 (Art. 60) y Farmacopea Chilena',
    definition: 'Exigencias reglamentarias obligatorias que debe incluir la etiqueta de todo preparado magistral o fórmula oficinal elaborada en recetario.',
    clinicalImpact: 'Evita confusiones fatales de dosis, vías de administración y fechas de expiración en fórmulas artesanales personalizadas.',
    tensDispensingTip: 'El rótulo debe contener: nombre de la farmacia y DT, nombre del paciente y médico, fórmula cuali-cuantitativa completa, posología, fecha de elaboración, fecha de vencimiento (BUD), número correlativo en el Libro Copiador y advertencia "USO EXTERNO" en fondo rojo si corresponde.',
    penaltyOrPitfall: 'Entregar una fórmula magistral sin rótulo completo o con fecha de vencimiento superior a la estabilidad real vulnera el D.S. 466.',
    tags: ['rotulación', 'magistral', 'art 60', 'ds 466', 'bud', 'recetario'],
  },
  // --- CONTROLADOS (D.S. 404 Y D.S. 405) ---
  {
    id: 'receta-cheque',
    term: 'Receta Cheque Oficial del MINSAL',
    shortAcronym: 'RCh',
    category: 'D.S. 404 y 405 (Controlados)',
    legalSource: 'Decreto Supremo N° 404 (Estupefacientes) y D.S. N° 405 (Psicotrópicos Lista II)',
    definition: 'Formulario oficial impreso en papel moneda de seguridad foliado, emitido por el Ministerio de Salud / Servicios de Salud, de uso obligatorio para la prescripción de opioides mayores y psicotrópicos Lista II.',
    clinicalImpact: 'Máximo nivel de control sobre sustancias con alto potencial de abuso, dependencia y sobredosis letal (ej. Morfina, Fentanilo, Metadona, Metilfenidato).',
    tensDispensingTip: 'Vigencia estricta de 30 días corridos desde su emisión. Requiere verificación de la identidad del adquirente con cédula de identidad, registro en el Libro Oficial foliado y custodia bajo llave en caja de seguridad.',
    penaltyOrPitfall: 'Dispensar un estupefaciente sin la receta cheque oficial o con receta caduca (>30 días) constituye delito penal conforme a la Ley N° 20.000 de Tráfico Ilícito de Drogas.',
    tags: ['receta cheque', 'ds 404', 'ds 405', 'estupefacientes', 'morfina', 'fentanilo'],
  },
  {
    id: 'receta-retenida-saldo',
    term: 'Receta Médica Retenida con Control de Saldo (RR-CS)',
    shortAcronym: 'RR-CS',
    category: 'D.S. 404 y 405 (Controlados)',
    legalSource: 'Decreto Supremo N° 405 (Psicotrópicos Lista IV: Benzodiazepinas)',
    definition: 'Modalidad de venta para psicofármacos ansiolíticos, hipnóticos y anticonvulsivantes (Clonazepam, Alprazolam, Diazepam, Zolpidem) en la cual la receta original se retiene físicamente y se descuenta del inventario oficial.',
    clinicalImpact: 'Frena el abuso crónico de benzodiazepinas y previene el desvío ilícito hacia el mercado negro.',
    tensDispensingTip: 'Vigencia de 30 días corridos. Registrar obligatoriamente el RUT, nombre y firma de quien retira el producto y asentar el descargo de saldo en el software y libro visado por la SEREMI.',
    penaltyOrPitfall: 'Tener descuadraturas entre el stock físico de pastillas de Clonazepam y el saldo registrado en el libro oficial es causal de sumario sanitario inmediato.',
    tags: ['receta retenida', 'control de saldo', 'ds 405', 'clonazepam', 'benzodiazepinas'],
  },
  {
    id: 'antibioticos-rr',
    term: 'Expendio de Antibióticos bajo Receta Retenida (RR)',
    shortAcronym: 'RR Antibióticos',
    category: 'D.S. 466 (Reglamento de Farmacias)',
    legalSource: 'D.S. N° 466 (Art. 21 y 32-38) y Condición de Venta ISP',
    definition: 'Normativa nacional que exige la presentación y retención física de la receta médica para antibióticos sistémicos en Chile, con archivo en el establecimiento durante al menos 1 año.',
    clinicalImpact: 'Estrategia sanitaria de salud pública global para frenar la proliferación de bacterias multirresistentes provocadas por automedicación indiscriminada.',
    tensDispensingTip: 'Explicar con empatía al usuario que los antibióticos no curan resfríos virales y que requieren receta médica retenida.',
    penaltyOrPitfall: 'Vender antibióticos sin receta médica acarrea sanciones graves por el ISP y la SEREMI de Salud.',
    tags: ['antibióticos', 'receta retenida', 'ds 466', 'resistencia bacteriana', 'isp'],
  },
  // --- CADENA DE FRÍO & BPD ---
  {
    id: 'cadena-frio-nt147',
    term: 'Cadena de Frío Asistencial (Norma Técnica N° 147)',
    shortAcronym: 'NT 147',
    category: 'Cadena de Frío y BPD',
    legalSource: 'Norma Técnica N° 147 ISP / MINSAL para Medicamentos Termolábiles',
    definition: 'Conjunto de normas técnicas, equipamiento y procedimientos que aseguran la conservación ininterrumpida de productos termolábiles dentro del rango obligatorio de +2.0°C a +8.0°C.',
    clinicalImpact: 'Protege la estructura molecular terciaria de insulinas, vacunas, interferones y colirios termolábiles; una excursión térmica anula su eficacia inmunológica o biológica.',
    tensDispensingTip: 'Realizar y registrar la medición bidiaria de temperatura (mañana y tarde) en la planilla oficial. NUNCA colocar medicamentos en la puerta del refrigerador ni pegados a la pared del fondo.',
    penaltyOrPitfall: 'Las insulinas o vacunas que hayan sufrido congelación accidental (<0°C) quedan irreversiblemente desnaturalizadas; está estrictamente prohibido volver a calentarlas y dispensarlas.',
    tags: ['cadena de frío', 'nt 147', '2 a 8 grados', 'termolábiles', 'insulina', 'vacunas'],
  },
  {
    id: 'fefo-inventario',
    term: 'Principio FEFO (First Expired, First Out)',
    shortAcronym: 'FEFO',
    category: 'Cadena de Frío y BPD',
    legalSource: 'Normas de Buenas Prácticas de Almacenamiento (BPA) ISP / OMS',
    definition: 'Regla de gestión logística farmacéutica que establece que el lote cuya fecha de vencimiento sea la más próxima debe ser el primero en ubicarse en primera línea para su dispensación.',
    clinicalImpact: 'Evita mermas por medicamentos caducados en estantería y previene la dispensación accidental de fármacos vencidos a pacientes.',
    tensDispensingTip: 'Al recibir stock nuevo de bodega o distribuidor, colocar las cajas con vencimiento más lejano al fondo del estante y dejar las de vencimiento próximo adelante (acompañado de semaforización visual rojo/amarillo/verde).',
    penaltyOrPitfall: 'Dispensar un medicamento cuya fecha de vencimiento caduque durante el curso del tratamiento prescrito constituye infracción a las BPD y pone en riesgo al paciente.',
    tags: ['fefo', 'vencimientos', 'almacenamiento', 'bpa', 'semaforización'],
  },
  {
    id: 'tall-man-lettering',
    term: 'Tall Man Lettering y Medicamentos LASA',
    shortAcronym: 'Tall Man',
    category: 'Farmacia Asistencial',
    legalSource: 'Protocolo de Seguridad del Paciente MINSAL e ISMP (Institute for Safe Medication Practices)',
    definition: 'Estrategia tipográfica que resalta con letras MAYÚSCULAS las sílabas ortográficas o fonéticas que diferencian a medicamentos con nombres muy similares o de apariencia visual semejante (LASA).',
    clinicalImpact: 'Reduce drásticamente los errores de selección visual en el mostrador y carros de enfermería hospitalaria.',
    tensDispensingTip: 'Ejemplos en Chile: DOBUTamina vs DOPAmina | CEFAZolina vs CEFOTaxima | predniSONA vs prednisoLONA. Almacenarlos físicamente separados en cajetines con rótulo de alerta.',
    penaltyOrPitfall: 'Almacenar dos fármacos LASA juntos en la misma gaveta por simple orden alfabético multiplica el riesgo de confusión fatal.',
    tags: ['tall man', 'lasa', 'ismp', 'seguridad del paciente', 'errores de medicación'],
  },
  {
    id: 'gestion-reas',
    term: 'Reglamento REAS y Desecho de Fármacos Caducos',
    shortAcronym: 'REAS',
    category: 'Cadena de Frío y BPD',
    legalSource: 'Decreto Supremo N° 6 / 2009 MINSAL (Manejo de Residuos de Salud)',
    definition: 'Reglamento oficial que regula el manejo, segregación, transporte y disposición final de los Residuos de Establecimientos de Atención de Salud (REAS).',
    clinicalImpact: 'Impide la contaminación ambiental de aguas superficiales y subterráneas por antibióticos o citotóxicos y evita la reutilización ilícita de mermas.',
    tensDispensingTip: 'Los medicamentos vencidos, mermas o restos de ampollas se clasifican como Residuos Especiales o Peligrosos; deben confinarse en contenedores amarillos/rojos rotulados para retiro por empresa certificada.',
    penaltyOrPitfall: 'Tirar medicamentos o ampollas por el desagüe o a la basura común contraviene la ley sanitaria y ambiental con sanciones penales.',
    tags: ['reas', 'ds 6', 'residuos', 'medio ambiente', 'fármacos vencidos'],
  },
  {
    id: 'farma-ges-auge',
    term: 'Canastas de Medicamentos GES / AUGE',
    shortAcronym: 'GES/AUGE',
    category: 'Farmacia Asistencial',
    legalSource: 'Ley N° 19.966 (Régimen General de Garantías en Salud)',
    definition: 'Conjunto de medicamentos e insumos clínicos garantizados por ley para 87 patologías priorizadas (ej. Hipertensión, Diabetes Tipo 1 y 2, Asma, Depresión, Cáncer).',
    clinicalImpact: 'Garantiza las 4 garantías constitucionales: Acceso, Oportunidad, Calidad y Protección Financiera con copago regulado.',
    tensDispensingTip: 'En farmacias de CESFAM y hospitales, los medicamentos de la canasta GES no pueden sufrir quiebres de stock injustificados; si falta una entrega, se debe activar la compra de auxilio o bono Fonasa.',
    penaltyOrPitfall: 'Negar la entrega de un fármaco garantizado GES a un usuario crónico con control vigente vulnera la garantía legal de oportunidad con reclamos ante la Superintendencia de Salud.',
    tags: ['ges', 'auge', 'ley 19966', 'canastas', 'fonasa', 'fofar', 'aps'],
  },
  {
    id: 'fofar-minsal',
    term: 'Fondo de Farmacia (FOFAR) en Atención Primaria',
    shortAcronym: 'FOFAR',
    category: 'Farmacia Asistencial',
    legalSource: 'Programa Ministerial de Salud APS / MINSAL',
    definition: 'Política pública sanitaria chilena que asegura la entrega 100% gratuita y oportuna de los medicamentos para hipertensión, diabetes mellitus tipo 2 y dislipidemia en todos los centros de salud familiar (CESFAM) del país.',
    clinicalImpact: 'Elimina las barreras económicas para el control de patologías crónicas cardiovasculares de alta prevalencia poblacional.',
    tensDispensingTip: 'Si en el consultorio se agota un fármaco FOFAR (ej. Metformina o Enalapril), el protocolo exige gestionar su reposición comunal o despacho domiciliario en menos de 24 a 48 horas.',
    penaltyOrPitfall: 'No avisar a tiempo sobre quiebres de FOFAR compromete el cumplimiento de metas sanitarias comunales y la salud cardiovascular del paciente.',
    tags: ['fofar', 'aps', 'cesfam', 'hipertensión', 'diabetes', 'minsal'],
  },
];

interface ClinicalGlossaryProps {
  onAskPreceptor?: (termName: string) => void;
}

export const ClinicalGlossary: React.FC<ClinicalGlossaryProps> = ({ onAskPreceptor }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedTermForDetail, setSelectedTermForDetail] = useState<ClinicalGlossaryItem | null>(null);

  const categories = [
    'Todos',
    'ISP y Farmacovigilancia',
    'D.S. 466 (Reglamento de Farmacias)',
    'D.S. 404 y 405 (Controlados)',
    'Ley de Fármacos (Ley 20.724)',
    'Cadena de Frío y BPD',
    'Farmacia Asistencial',
  ];

  const filteredTerms = useMemo(() => {
    return CLINICAL_LEGAL_TERMS.filter((item) => {
      // Category match
      if (selectedCategory !== 'Todos' && item.category !== selectedCategory) {
        return false;
      }

      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const inTerm = item.term.toLowerCase().includes(q);
        const inShort = item.shortAcronym ? item.shortAcronym.toLowerCase().includes(q) : false;
        const inSource = item.legalSource.toLowerCase().includes(q);
        const inDef = item.definition.toLowerCase().includes(q);
        const inTip = item.tensDispensingTip.toLowerCase().includes(q);
        const inImpact = item.clinicalImpact.toLowerCase().includes(q);
        const inTags = item.tags.some((t) => t.toLowerCase().includes(q));
        return inTerm || inShort || inSource || inDef || inTip || inImpact || inTags;
      }

      return true;
    });
  }, [searchQuery, selectedCategory]);

  const handleCopy = (item: ClinicalGlossaryItem) => {
    const text = `*${item.term}* (${item.legalSource})\nDefinición: ${item.definition}\nImpacto Clínico: ${item.clinicalImpact}\nRol del TENS: ${item.tensDispensingTip}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const getCategoryColor = (cat: ClinicalGlossaryItem['category']) => {
    switch (cat) {
      case 'ISP y Farmacovigilancia':
        return 'bg-teal-50 text-teal-800 border-teal-200';
      case 'D.S. 466 (Reglamento de Farmacias)':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'D.S. 404 y 405 (Controlados)':
        return 'bg-rose-50 text-rose-800 border-rose-200';
      case 'Ley de Fármacos (Ley 20.724)':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'Cadena de Frío y BPD':
        return 'bg-cyan-50 text-cyan-800 border-cyan-200';
      case 'Farmacia Asistencial':
        return 'bg-indigo-50 text-indigo-800 border-indigo-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header and Hero Info Card */}
      <div className="bg-linear-to-r from-slate-900 via-slate-800 to-teal-950 text-white rounded-2xl p-6 sm:p-7 border border-slate-800 shadow-xs relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-semibold uppercase tracking-wider">
            <BookMarked className="w-3.5 h-3.5 text-teal-300" />
            <span>Herramientas Clínicas · Glosario Legal & Normativo de Chile</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-white">
            Glosario de Términos: ISP, D.S. 466 y Ley de Fármacos
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Consulta rápida de conceptos reglamentarios indispensables para el mostrador de farmacia, fiscalizaciones de la SEREMI de Salud y auditorías asistenciales: definiciones exactas, citas jurídicas, recomendaciones de dispensación y perlas para el TENS.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-slate-300">
            <span className="px-2.5 py-1 rounded-md bg-slate-800/90 border border-slate-700 font-mono">
              {CLINICAL_LEGAL_TERMS.length} Términos Referenciales
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-800/90 border border-slate-700">
              ISP · D.S. 466 · D.S. 404/405 · Ley 20.724 · NT 147
            </span>
            <button
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-teal-500/20 hover:bg-teal-500/30 border border-teal-400/40 text-teal-200 transition-colors cursor-pointer text-xs font-semibold ml-auto"
              title="Imprimir glosario o guardar en PDF"
            >
              <Printer className="w-3.5 h-3.5 text-teal-300" />
              <span>Imprimir / Guardar PDF</span>
            </button>
          </div>
        </div>

        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none p-6 transform translate-x-4 translate-y-4">
          <Scale className="w-64 h-64 text-white" />
        </div>
      </div>

      {/* Search and Category Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por término, ley, artículo (ej. '466', 'ISP', 'franja amarilla', 'receta cheque', 'cadena de frío')..."
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all placeholder:text-slate-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 px-1 py-0.5"
            >
              Limpiar
            </button>
          )}
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-100">
          <span className="text-xs font-semibold text-slate-500 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            Filtrar:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-2xs font-semibold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count & Quick Status */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>Mostrando <strong>{filteredTerms.length}</strong> conceptos normativos</span>
        {selectedCategory !== 'Todos' && (
          <span className="text-teal-700 font-medium">Categoría: {selectedCategory}</span>
        )}
      </div>

      {/* Terms Grid */}
      {filteredTerms.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-slate-200 p-8 space-y-3">
          <Info className="w-10 h-10 text-slate-400 mx-auto" />
          <h4 className="text-sm font-bold text-slate-800">No se encontraron términos para "{searchQuery}"</h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Prueba buscando por palabras clave como "ISP", "Receta", "Bioequivalente", "Almacenamiento" o selecciona otra categoría.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('Todos');
            }}
            className="px-3 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 transition-colors"
          >
            Ver todos los términos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTerms.map((item) => {
            const isCopied = copiedId === item.id;

            return (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-slate-200 hover:border-teal-300 p-5 shadow-2xs hover:shadow-xs transition-all space-y-3.5 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  {/* Category and Legal Basis Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${getCategoryColor(item.category)}`}>
                      {item.category}
                    </span>

                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                      {item.legalSource}
                    </span>
                  </div>

                  {/* Term Title */}
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm sm:text-base font-bold text-slate-900 font-display flex items-center gap-1.5">
                      <span>{item.term}</span>
                      {item.shortAcronym && (
                        <span className="text-xs font-mono font-semibold text-teal-700 px-1.5 py-0.2 rounded bg-teal-50 border border-teal-200">
                          {item.shortAcronym}
                        </span>
                      )}
                    </h4>

                    <button
                      onClick={() => handleCopy(item)}
                      title="Copiar definición completa"
                      className="p-1 text-slate-400 hover:text-teal-700 hover:bg-teal-50 rounded-md transition-colors cursor-pointer shrink-0"
                    >
                      {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Definition */}
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {item.definition}
                  </p>

                  {/* Clinical Impact */}
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-slate-800 text-[11px]">
                      <Scale className="w-3.5 h-3.5 text-slate-600" />
                      <span>Impacto Sanitario & Regulatorio:</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-[11px]">
                      {item.clinicalImpact}
                    </p>
                  </div>

                  {/* TENS Dispensing Tip */}
                  <div className="p-2.5 rounded-lg bg-teal-50/70 border border-teal-100 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-teal-900 text-[11px]">
                      <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                      <span>Guía de Mostrador para el TENS:</span>
                    </div>
                    <p className="text-teal-950 leading-relaxed text-[11px]">
                      {item.tensDispensingTip}
                    </p>
                  </div>

                  {/* Penalty / Pitfall if any */}
                  {item.penaltyOrPitfall && (
                    <div className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200 text-xs space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-amber-900 text-[11px]">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                        <span>Infracción o Error Común:</span>
                      </div>
                      <p className="text-amber-950 leading-relaxed text-[11px]">
                        {item.penaltyOrPitfall}
                      </p>
                    </div>
                  )}
                </div>

                {/* Card Footer: Tags & Ask Preceptor Trigger */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {item.tags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="text-[10px] text-slate-500 font-mono">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {SHOW_PRECEPTOR_IA && onAskPreceptor && (
                    <button
                      onClick={() => onAskPreceptor(item.term)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 hover:text-teal-900 hover:bg-teal-50 px-2 py-1 rounded-md transition-colors cursor-pointer"
                      title="Consultar al Preceptor Clínico IA sobre este concepto"
                    >
                      <Sparkles className="w-3 h-3 text-teal-600" />
                      <span>Consultar Preceptor</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
