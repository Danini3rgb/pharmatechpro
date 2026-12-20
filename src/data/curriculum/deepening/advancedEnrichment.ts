import type { LessonEnrichment } from './types';

export const ADVANCED_ENRICHMENT: Record<string, LessonEnrichment[]> = {
  'ONC-402': [
    {
      sections: [
        [
          'Marco de clasificación NIOSH / ISP y vías de exposición ocupacional',
          'Los medicamentos peligrosos se clasifican no solo por ser antineoplásicos, sino también por carcinogenicidad, teratogenicidad, toxicidad reproductiva, genotoxicidad o toxicidad orgánica a bajas dosis (referencias NIOSH adaptadas en lineamientos del ISP). Las vías de exposición más frecuentes en el circuito farmacéutico son contacto dérmico directo con envases contaminados, inhalación de aerosoles/polvo y exposición accidental por punción.',
        ],
      ],
      table: {
        caption: 'Jerarquía de controles frente a medicamentos peligrosos',
        rows: [
          ['Nivel', 'Ejemplo práctico', 'Eficacia relativa'],
          ['Controles de ingeniería', 'Cabinas de seguridad biológica certificadas y presiones negativas', 'Alta (primera barrera estructural)'],
          ['Controles administrativos', 'Protocolos, turnos, capacitación y vigilancia ocupacional', 'Media'],
          ['EPP específico', 'Guantes probados para citotóxicos, batas impermeables, protección ocular', 'Complemento esencial (nunca único)'],
        ],
      },
      commonErrors: [
        ['Suponer que solo los citotóxicos endovenosos requieren precauciones', 'Algunas tabletas orales hormonales o inmunomoduladores también clasifican como peligrosos; verifica la lista vigente ISP.'],
        ['Manipular envases con guantes comunes de examen sin certificación', 'Algunos citotóxicos permean rápidamente materiales estándar; exige EPP validado.'],
      ],
      unitSummary: 'Peligro intrínseco, vía de exposición y jerarquía de controles definen la seguridad ocupacional frente a medicamentos peligrosos.',
    },
    {
      sections: [
        [
          'Individualización oncológica y doble verificación de esquemas',
          'Los esquemas antineoplásicos suelen calcularse por superficie corporal (SC), área bajo la curva (AUC) o peso, y dependen de ciclos específicos (días de administración y descanso). Por su estrechísimo margen terapéutico, una confusión de unidad (mg vs mg/m²), de día del ciclo o de vía de administración (ej. vincristina intratecal, error históricamente mortal) resulta catastrófica.',
        ],
      ],
      table: {
        caption: 'Elementos obligatorios de conciliación en prescripción oncológica',
        rows: [
          ['Parámetro', 'Qué se verifica', 'Riesgo prevenido'],
          ['Base de cálculo', 'Peso, talla, SC o función renal documentada', 'Sobredosificación grave por dato desactualizado'],
          ['Ciclo y frecuencia', 'Día exacto del ciclo y fecha de última dosis', 'Administración diaria errónea de fármaco semanal'],
          ['Vía exclusiva', 'Confirmar vía autorizada (ej. IV únicamente)', 'Error mortal de vía (como vincristina intratecal)'],
        ],
      },
      commonErrors: [
        ['No distinguir dosis por ciclo semanal de dosis diaria', 'Fármacos como metotrexato oral tienen toxicidad grave si se toman a diario por error.'],
      ],
      unitSummary: 'La conciliación oncológica comprueba identidad, base de cálculo, ciclo y vía exclusiva antes de cualquier validación profesional.',
    },
    {
      sections: [
        [
          'Monitoreo de diferenciales de presión y mantenimiento certificado',
          'Las áreas limpias de preparación de medicamentos peligrosos utilizan presión negativa respecto al entorno adyacente para contener aerosoles dentro de la sala, complementadas con esclusas, filtración HEPA y pruebas periódicas de certificación (flujo laminar, integridad de filtros y recambio de aire). Un equipo con alarma fuera de rango detiene la operación hasta evaluación autorizada.',
        ],
      ],
      commonErrors: [
        ['Ignorar un diferencial de presión fuera de rango porque «la cabina prende igual»', 'El encendido eléctrico no garantiza contención aerodinámica segura.'],
      ],
      unitSummary: 'Sin certificación vigente, presión controlada y bitácoras al día, la disponibilidad operativa de un área especializada queda suspendida.',
    },
    {
      sections: [
        [
          'Segregación y gestión de residuos citotóxicos bajo D.S. 6 (REAS)',
          'El Reglamento sobre Manejo de Residuos de Establecimientos de Atención de Salud (REAS, D.S. 6) establece categorías diferenciadas (especiales, peligrosos, asimilables a domiciliarios y radiactivos). Los residuos contaminados con medicamentos citotóxicos se manejan como residuos peligrosos en contenedores rígidos/herméticos específicamente rotulados para tratamiento autorizado (habitualmente incineración a alta temperatura según normativa).',
        ],
      ],
      commonErrors: [
        ['Eliminar restos de viales citotóxicos en bolsas de basura común o desagües', 'Contamina el ambiente y vulnera el D.S. 6 y la seguridad de trabajadores de aseo.'],
      ],
      unitSummary: 'Separar en el origen, rotular y documentar cadena de entrega hasta gestor autorizado cumple el D.S. 6 REAS.',
    },
    {
      sections: [
        [
          'Kits de derrame y contención inmediata por personal entrenado',
          'Los establecimientos que gestionan medicamentos peligrosos mantienen kits de derrame específicos (EPP de doble barrera, paños absorbentes, pala/pinzas, bolsas sellables y señalética de aislamiento). Ante sospecha de derrame se aísla el área, se evita generar polvo o aerosoles y se activa el protocolo institucional con personal entrenado y registro de evaluación ocupacional.',
        ],
      ],
      commonErrors: [
        ['Usar aspiradora doméstica o escoba sobre polvo citotóxico', 'Dispersa aerosoles peligrosos aumentando la exposición respiratoria.'],
      ],
      unitSummary: 'Ante un derrame o exposición sospechada prevalece aislar el área, no improvisar limpieza y activar de inmediato el plan institucional.',
    },
    {
      sections: [
        [
          'Cierre de auditoría de lotes peligrosos',
          'Una conciliación completa de un lote de alto riesgo cruza facturas, registros de preparación/entrega, saldos físicos en almacén y registros de mermas/REAS. Toda unidad sin localizar mantiene la investigación abierta.',
        ],
      ],
      commonErrors: [
        ['Dar por cerrado un balance usando solo datos del software sin conteo físico', 'La verificación documental exige contraste físico documentado.'],
      ],
      unitSummary: 'La auditoría cierra solo cuando cada unidad recibida está localizada, administrada, devuelta o dispuesta con respaldo verificable.',
    },
  ],
  'FTE-301': [
    {
      sections: [
        [
          'Norma Técnica 206 (Chile) y estructura de la nutrición parenteral',
          'En Chile, la Norma Técnica 206 (Decreto Exento 39/2019) regula la elaboración y control de calidad de la nutrición parenteral (NP) como medicamento estéril individualizado. Incluye macronutrientes (aminoácidos, dextrosa, emulsiones lipídicas) y micronutrientes (electrolitos, vitaminas y elementos traza), todos sensibles a incompatibilidades fisicoquímicas y contaminación microbiológica.',
        ],
      ],
      table: {
        caption: 'Componentes mayores de una mezcla de nutrición parenteral',
        rows: [
          ['Componente', 'Función principal', 'Aspecto crítico de estabilidad'],
          ['Aminoácidos + dextrosa', 'Aporte proteico y energético', 'Reacción de Maillard y ajuste de pH'],
          ['Emulsión lipídica', 'Ácidos grasos y energía concentrada', 'Riesgo de cremado/coalescencia por exceso de cationes'],
          ['Electrolitos (Ca / P)', 'Balance hidroelectrolítico', 'Riesgo de precipitación fosfato de calcio'],
        ],
      },
      commonErrors: [
        ['Asumir que una bolsa multicámara industrial y una NP individualizada tienen iguales plazos', 'Las preparaciones extemporáneas poseen estabilidad significativamente menor definida por evidencia específica.'],
      ],
      unitSummary: 'La NP es un medicamento estéril de alta complejidad regulado en Chile por la Norma Técnica 206.',
    },
    {
      sections: [
        [
          'Cálculo conceptual de osmolaridad y selección de vía',
          'La osmolaridad teórica estima la concentración total de partículas osmóticamente activas por litro (mOsm/L). La administración por vía periférica suele tener límites de osmolaridad mucho más bajos que la vía venosa central debido al riesgo de flebitis e irritación endotelial; sin embargo, la decisión final de vía corresponde siempre al equipo clínico considerando pH, velocidad, duración y estado vascular del paciente.',
        ],
      ],
      examples: [
        [
          'Estimación académica de mOsm/L para NaCl 0,9 %',
          [
            'Masa molar NaCl ≈ 58,44 g/mol; 0,9 % p/v = 9 g/L.',
            'Molaridad ≈ 9 / 58,44 ≈ 0,154 mol/L.',
            'Como el NaCl se disocia en 2 iones (Na+ y Cl−), osmolaridad teórica ideal ≈ 0,154 × 2 × 1000 ≈ 308 mOsm/L.',
          ],
        ],
      ],
      commonErrors: [
        ['Olvidar el factor de disociación iónica al estimar osmolaridad', 'Cada mol de NaCl aporta ~2 osmoles en modelo ideal; la dextrosa (no electrolito) aporta 1.'],
      ],
      unitSummary: 'Unidades consistentes y factor de disociación permiten comprender la osmolaridad, siempre supeditada a evaluación clínica integral.',
    },
    {
      sections: [
        [
          'Factores que gobiernan la precipitación calcio–fosfato',
          'La precipitación de fosfato de calcio en mezclas parenterales depende del tipo de sal (orgánica vs inorgánica), concentración de aminoácidos (efecto tampón), pH, temperatura (el calentamiento aumenta el riesgo), orden de adición y concentración final. Un precipitado microscópico puede no verse a simple vista y causar embolia pulmonar.',
        ],
      ],
      commonErrors: [
        ['Confiar en que «si no se ve nada blanco, está compatible»', 'Las emulsiones lipídicas opacas impiden ver precipitados y los microcristales requieren filtros y evidencia validada.'],
      ],
      unitSummary: 'La compatibilidad en NP depende de concentraciones, sales, pH, orden de adición y temperatura, nunca solo de apariencia visual.',
    },
    {
      sections: [
        [
          'Ambientes controlados y validación de procesos asépticos',
          'La preparación de mezclas estériles se ejecuta en áreas limpias clasificadas (cabinas ISO clase 5 dentro de entornos controlados) mediante técnicas asépticas validadas (como pruebas de llenado de medio o media fill), monitoreo microbiológico ambiental y control estricto de vestimenta e higiene.',
        ],
      ],
      commonErrors: [
        ['Tratar la inspección visual final como prueba de esterilidad', 'La contaminación microbiana rara vez enturbia una solución recién preparada.'],
      ],
      unitSummary: 'La esterilidad se construye mediante diseño de área, personal capacitado, procesos validados y documentación íntegra, no solo por revisión final.',
    },
    {
      sections: [
        [
          'Fotoprotección y estabilidad térmica de NP',
          'Vitaminas como la riboflavina o el retinol y algunos aminoácidos se degradan frente a la luz, formando peróxidos tóxicos especialmente relevantes en neonatología. Por ello muchas formulaciones exigen bolsas fotoprotectoras y control estricto de cadena de frío durante almacenamiento y traslado.',
        ],
      ],
      commonErrors: [
        ['Dejar una bolsa de NP expuesta a luz solar directa durante el traslado', 'Acelera oxidación y degradación de vitaminas sensibles.'],
      ],
      unitSummary: 'Cadena de frío documentada y fotoprotección resguardan la estabilidad química y seguridad de la nutrición parenteral.',
    },
    {
      sections: [
        [
          'Conciliación integral de etiqueta, destinatario y volumen',
          'En NP individualizada, un intercambio de bolsa entre dos pacientes representa un error grave con impacto electrolítico y metabólico inmediato. La verificación en cada traspaso cruza dos identificadores de paciente, composición, fecha límite de uso y estado del envase.',
        ],
      ],
      commonErrors: [
        ['Guiarse solo por el número de cama al entregar una bolsa', 'Los pacientes cambian de ubicación; verifica siempre al menos dos identificadores personales.'],
      ],
      unitSummary: 'Dos identificadores, trazabilidad completa y liberación autorizada evitan intercambios de alto riesgo en mezclas individualizadas.',
    },
  ],
  'HOS-403': [
    {
      sections: [
        [
          'Marco de gases medicinales como productos farmacéuticos',
          'Los gases medicinales (oxígeno, aire medicinal, óxido nitroso, dióxido de carbono) se consideran medicamentos cuando tienen uso terapéutico o diagnóstico y exigen estándares de pureza, trazabilidad de lote, etiqueta oficial y certificados de análisis. La codificación por color es solo una ayuda visual secundaria que varía entre normas (ISO vs CGA): la etiqueta textual oficial es siempre la referencia inequívoca.',
        ],
      ],
      table: {
        caption: 'Verificaciones mínimas en recepción de cilindros medicinales',
        rows: [
          ['Elemento', 'Control requerido', 'Criterio de rechazo / cuarentena'],
          ['Etiqueta y lote', 'Nombre del gas, pureza, lote y fecha de vencimiento', 'Etiqueta ilegible o desprendida'],
          ['Válvula y sello', 'Sello de seguridad intacto y conexión compatible', 'Signos de golpe, fuga o aceite/grasa'],
          ['Documento', 'Certificado o guía vinculada al lote', 'Inconsistencia entre guía y cilindro'],
        ],
      },
      commonErrors: [
        ['Identificar el contenido de un cilindro solo por el color de pintura', 'Los esquemas de color pueden variar según proveedor o país y jamás reemplazan la etiqueta.'],
      ],
      unitSummary: 'Todo gas medicinal se identifica por etiqueta oficial y trazabilidad de lote, nunca únicamente por color del cilindro.',
    },
    {
      sections: [
        [
          'Compatibilidad de materiales y riesgo extremo con aceites/grasas',
          'En presencia de oxígeno comprimido o atmósferas enriquecidas, sustancias combustibles como aceites, grasas o cremas pueden inflamarse espontáneamente generando incendios violentos. Por eso se prohíbe estrictamente lubricar válvulas o manipular conexiones de oxígeno con manos con grasa.',
        ],
      ],
      commonErrors: [
        ['Aplicar lubricante doméstico o aceite a una válvula dura de oxígeno', 'Puede provocar ignición violenta bajo presión.'],
      ],
      unitSummary: 'Los cilindros exigen sujeción mecánica estable, protección contra golpes y ausencia total de aceites, grasas o fuentes de ignición.',
    },
    {
      sections: [
        [
          'Separación lleno/vacío y ventilación de acopios hospitalarios',
          'Los depósitos de gases medicinales separan físicamente cilindros llenos de vacíos (evitando pérdidas de tiempo en emergencias), disponen de ventilación adecuada, señalización de «NO FUMAR / OXÍGENO», cadenas o soportes individuales y separación entre gases oxidantes y combustibles.',
        ],
      ],
      commonErrors: [
        ['Mezclar cilindros vacíos con llenos sin rotulación clara', 'Retrasa gravemente la atención durante una urgencia respiratoria.'],
      ],
      unitSummary: 'Un almacén seguro mantiene ventilación, fijación, señalización y separación clara entre llenos y vacíos con inspecciones registradas.',
    },
    {
      sections: [
        [
          'Estimación académica de autonomía de un cilindro de oxígeno',
          'En formación hospitalaria se utiliza la estimación teórica simplificada: volumen disponible (L) ≈ capacidad de agua del cilindro (L) × presión manométrica (bar), dividido por el flujo indicado (L/min), descontando siempre el margen de seguridad residual exigido por el protocolo local para no vaciar el cilindro por completo.',
        ],
      ],
      examples: [
        [
          'Estimación educativa de autonomía (sin reemplazar protocolo local)',
          [
            'Cilindro ficticio de 10 L de capacidad de agua con presión manométrica de 150 bar y flujo de 5 L/min (ejemplo académico).',
            'Volumen teórico total = 10 × 150 = 1.500 L.',
            'Duración teórica total = 1.500 / 5 = 300 min (5 h). Descontando reserva de seguridad operativa, el recambio debe planificarse con anticipación según protocolo hospitalario.',
          ],
        ],
      ],
      commonErrors: [
        ['Calcular hasta 0 bar sin considerar presión residual de seguridad', 'Se requiere planificar recambio antes de agotar el suministro para proteger al paciente.'],
      ],
      unitSummary: 'La autonomía estimada debe incorporar siempre margen de seguridad y verificarse con presión real del manómetro y flujo indicado.',
    },
    {
      sections: [
        [
          'Red centralizada, alarmas de presión y respaldo',
          'Los hospitales críticos cuentan con central de gases (estanques criogénicos o baterías de cilindros), válvulas de corte por sector y alarmas audibles/visuales. Reconocer qué área afecta una caída de presión permite escalar de inmediato al equipo técnico y activar reservas autorizadas.',
        ],
      ],
      commonErrors: [
        ['Manipular válvulas sectoriales sin autorización técnica', 'Puede interrumpir el suministro de áreas críticas como pabellones o UCI.'],
      ],
      unitSummary: 'Las alarmas de presión y fallas de red activan protocolos de contingencia institucional operados únicamente por personal competente.',
    },
    {
      sections: [
        [
          'Trazabilidad de cilindros por serie única',
          'Cada cilindro posee un número de serie troquelado y fecha de prueba hidrostática vigente. Conciliar movimientos por identificador único detecta duplicidades, envases retenidos y necesidades de renovación.',
        ],
      ],
      commonErrors: [
        ['Contar solo «cantidad total» sin registrar números de serie o lote', 'Impide rastrear un envase específico ante defecto o falla de válvula.'],
      ],
      unitSummary: 'La conciliación por identificador único, lote y respaldo documental asegura continuidad y seguridad en el suministro hospitalario.',
    },
  ],
};
