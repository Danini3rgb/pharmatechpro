import {
  ISPDrugSheet,
  isProductRegulatoryVerified,
  normalizeDrugSheetRegulatoryTraceability,
} from '../types/ispDrugSheet';
import { ALL_MODULAR_DRUG_SHEETS } from './drugSheets';

/**
 * Biblioteca Educativa Independiente de Medicamentos Esenciales (Material educativo · No oficial)
 * Los registros sanitarios, marcas comerciales, condiciones de venta, coberturas y bioequivalencia son referenciales
 * y requieren verificación en la fuente oficial vigente del Instituto de Salud Pública de Chile (ISP).
 */
const BASE_ISP_ESSENTIAL_DRUGS: ISPDrugSheet[] = [
  {
    "id": "paracetamol",
    "dci": "Paracetamol (Acetaminofén)",
    "tradeNamesChile": [
      "Kitadol",
      "Tylenol",
      "Panadol",
      "Gesidol",
      "Paracetamol Bioequivalente"
    ],
    "atcCode": "N02BE01",
    "pharmacologicalClass": "Analgésicos y antipiréticos derivados de la anilina",
    "ispRegistration": "F-14221/19",
    "saleCondition": "Venta Directa (VD)",
    "regulatoryLegalBasis": "D.S. N° 466 y condición de venta según registro sanitario vigente (verificar en fuente oficial ISP).",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Tratamiento sintomático del dolor leve a moderado (cefalea, odontalgia, dismenorrea)",
      "Estados febriles en adultos y pediatría",
      "Fármaco analgésico de primera línea en artrosis y pacientes de edad avanzada"
    ],
    "posologyAdult": "500 mg a 1000 mg cada 6 a 8 horas vía oral. Dosis máxima diaria recomendada: 4000 mg (4 g/día). En pacientes con hepatopatía crónica o consumo de alcohol limitar a 2 g/día.",
    "posologyPediatric": "10 a 15 mg/kg por dosis cada 6 u 8 horas vía oral (máximo 60 mg/kg/día). Precaución en gotas infantiles: dosificar siempre con pipeta o jeringa graduada.",
    "contraindications": [
      "Hipersensibilidad conocida al paracetamol",
      "Insuficiencia hepática grave o hepatitis aguda activa",
      "Consumo concomitante de alcohol crónico excesivo"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Fármaco analgésico y antipirético de primera elección en todos los trimestres del embarazo y durante la lactancia materna a dosis terapéuticas estándar."
    },
    "criticalInteractions": [
      {
        "drug": "Alcohol etílico",
        "severity": "Alta",
        "clinicalEffect": "Inducción de la enzima CYP2E1 que incrementa la producción del metabolito hepatotóxico NAPQI, elevando el riesgo de necrosis hepática fulminante.",
        "recommendation": "Advertir expresamente al paciente que no consuma bebidas alcohólicas durante el tratamiento con paracetamol."
      },
      {
        "drug": "Acenocumarol / Warfarina",
        "severity": "Moderada",
        "clinicalEffect": "El uso frecuente o prolongado de paracetamol puede asociarse a elevación del INR en algunos pacientes anticoagulados.",
        "recommendation": "Orientar al paciente a informar a su equipo tratante si requiere paracetamol continuo para que evalúe el monitoreo de INR."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Buena tolerancia gastrointestinal a dosis estándar."
      },
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Reacciones cutáneas eritematosas, urticaria o trombocitopenia leve."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Necrosis hepática por sobredosis aguda (>7.5 g en adulto o >150 mg/kg en niños). Antídoto específico: N-Acetilcisteína antes de las 8-10 horas."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C en lugar seco",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Cumplir Norma Técnica N° 147 del ISP. Proteger de la humedad en blíster sellado."
    },
    "tensDispensingRole": [
      "Orientar al usuario para que verifique que otros antigripales o analgésicos combinados (ej. Nastizol, Tapsin) no contengan también paracetamol, evitando intoxicación accidental por duplicidad.",
      "Recordar que en dosis mayores a 4 gramos al día existe grave riesgo de daño hepático.",
      "Aclarar que no produce irritación gástrica ni altera la coagulación, siendo seguro en hipertensos y úlcera gástrica controlada."
    ],
    "summaryPearl": "El analgésico más seguro en mostrador, pero el de mayor riesgo de daño hepático si se duplica la dosis con antigripales combinados."
  },
  {
    "id": "ibuprofeno",
    "dci": "Ibuprofeno",
    "tradeNamesChile": [
      "Advil",
      "Actron",
      "Dolalgial",
      "Ibuprofeno Bioequivalente",
      "Buprex"
    ],
    "atcCode": "M01AE01",
    "pharmacologicalClass": "AINEs (Derivados del ácido propiónico)",
    "ispRegistration": "F-16880/20",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Presentaciones de 400 mg autorizadas en Venta Directa en envases individuales; 600 mg y 800 mg bajo Receta Médica.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Dolor inflamatorio agudo leve a moderado",
      "Artritis reumatoide y osteoartritis",
      "Fiebre refractaria a paracetamol",
      "Dismenorrea primaria y cefalea tensional"
    ],
    "posologyAdult": "400 mg a 600 mg cada 6 a 8 horas con las comidas (máximo 2400 mg/día).",
    "posologyPediatric": "5 a 10 mg/kg/dosis cada 6 u 8 horas (máximo 40 mg/kg/día). No usar en menores de 6 meses.",
    "contraindications": [
      "Úlcera gastroduodenal activa o antecedentes de hemorragia digestiva por AINEs",
      "Insuficiencia cardíaca severa (NYHA IV) e insuficiencia renal avanzada",
      "Tercer trimestre de embarazo (cierre prematuro del ductus arterioso)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Categoría C en 1° y 2° trimestre; Categoría D en 3° trimestre (contraindicado por riesgo de oligohidramnios y cierre precoz del ductus arterioso). Compatible con lactancia."
    },
    "criticalInteractions": [
      {
        "drug": "Enalapril / Losartán / IECAs y ARA-II",
        "severity": "Alta",
        "clinicalEffect": "Los AINEs inhiben las prostaglandinas vasodilatadoras renales reduciendo la filtración glomerular; causan fracaso renal agudo y descompensan la presión arterial.",
        "recommendation": "Evitar el uso prolongado de AINEs en hipertensos y diabéticos; preferir paracetamol."
      },
      {
        "drug": "Acenocumarol / Warfarina / Anticoagulantes orales",
        "severity": "Alta",
        "clinicalEffect": "Aumenta el riesgo de hemorragia gastrointestinal al combinar efectos sobre plaquetas, mucosa gástrica y coagulación.",
        "recommendation": "Evitar automedicación con AINEs; cualquier uso conjunto requiere indicación y supervisión médica expresa."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Dispepsia, pirosis, dolor epigástrico, náuseas."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Retención de líquidos, edema periférico, mareos."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Hemorragia digestiva alta, úlcera perforada, nefritis intersticial y eventos trombóticos cardiovasculares."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C en lugar fresco y seco",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147. Almacenar fuera del alcance de los niños."
    },
    "tensDispensingRole": [
      "Recomendar siempre consumir el medicamento junto con alimentos o leche para disminuir el malestar gástrico.",
      "Alertar a pacientes hipertensos que el ibuprofeno puede elevar las cifras de presión arterial y neutralizar su terapia antihipertensiva.",
      "Confirmar que el paciente no padezca asma inducida por aspirina/AINEs (riesgo de broncoespasmo grave)."
    ],
    "summaryPearl": "Potente antiinflamatorio, pero el principal desencadenante de descompensación hipertensiva y falla renal aguda en adultos mayores cuando se usa con IECAs."
  },
  {
    "id": "ketoprofeno",
    "dci": "Ketoprofeno",
    "tradeNamesChile": [
      "Profenid",
      "Dolgenal",
      "Ketoprofeno Bioequivalente"
    ],
    "atcCode": "M01AE03",
    "pharmacologicalClass": "AINEs (Derivados del ácido propiónico)",
    "ispRegistration": "F-15632/18",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Requiere Receta Médica para su dispensación.",
    "isBioequivalent": true,
    "isGesAuge": false,
    "therapeuticIndications": [
      "Dolor musculoesquelético agudo",
      "Traumatismos, esguinces y lumbalgias",
      "Cólico renal y dolor postoperatorio"
    ],
    "posologyAdult": "50 mg a 100 mg cada 8 horas o 200 mg una vez al día en formulaciones de liberación prolongada.",
    "posologyPediatric": "No recomendado en pediatría sin supervisión médica estricta.",
    "contraindications": [
      "Hipersensibilidad al ketoprofeno o antecedentes de asma inducida por AINEs",
      "Úlcera péptica activa",
      "Insuficiencia renal o hepática grave"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Contraindicado en el tercer trimestre del embarazo. Precaución durante la lactancia."
    },
    "criticalInteractions": [
      {
        "drug": "Metotrexato",
        "severity": "Alta",
        "clinicalEffect": "Disminución de la excreción renal de metotrexato con aumento crítico de pancitopenia y toxicidad medular.",
        "recommendation": "Evitar la asociación; suspender ketoprofeno 48 horas antes de dosis altas de metotrexato."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Molestias digestivas, náuseas, gastralgias."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Fotosensibilidad severa con formulaciones tópicas y riesgo de sangrado digestivo alto."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Recomendar protección solar si se utilizan formulaciones tópicas (riesgo de fotosensibilización y dermatitis eccematosa).",
      "Verificar duración acotada del tratamiento (máximo 5 a 7 días en patología aguda)."
    ],
    "summaryPearl": "Muy eficaz en dolor musculoesquelético agudo; en geles tópicos exige evitar el sol por riesgo de fotosensibilidad grave."
  },
  {
    "id": "ketorolaco",
    "dci": "Ketorolaco Trometamol",
    "tradeNamesChile": [
      "Dolten",
      "Toradol",
      "Ketorolaco Bioequivalente",
      "Syndol"
    ],
    "atcCode": "M01AB15",
    "pharmacologicalClass": "AINEs (Derivados del ácido pirrolizínico)",
    "ispRegistration": "F-13490/19",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Tratamiento estrictamente a corto plazo (máx 5 días oral, máx 2 días parenteral).",
    "isBioequivalent": true,
    "isGesAuge": false,
    "therapeuticIndications": [
      "Tratamiento a corto plazo del dolor moderado a severo postoperatorio u odontológico agudo"
    ],
    "posologyAdult": "10 mg cada 6 a 8 horas vía oral. Dosis máxima diaria: 40 mg/día por un máximo de 5 días continuos.",
    "posologyPediatric": "Contraindicado en pediatría ambulatoria.",
    "contraindications": [
      "Uso superior a 5 días continuos",
      "Antecedentes de úlcera péptica o hemorragia",
      "Insuficiencia renal moderada a severa",
      "Hemorragia cerebrovascular o diátesis hemorrágica"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Contraindicado en el embarazo, trabajo de parto y lactancia materna."
    },
    "criticalInteractions": [
      {
        "drug": "Otros AINEs o anticoagulantes",
        "severity": "Alta",
        "clinicalEffect": "Efecto sinérgico ulcerogénico y antiagregante; riesgo extremo de hemorragia digestiva masiva.",
        "recommendation": "Nunca combinar con otros AINEs ni ácido acetilsalicílico."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Dolor abdominal, dispepsia, náuseas."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Perforación gastrointestinal, falla renal aguda y hemorragias graves. Fármaco con mayor tasa de úlceras en tratamientos prolongados."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la luz",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Alertar enfáticamente al usuario que NO debe tomarlo por más de 5 días consecutivos.",
      "Comprobar que el paciente no esté tomando simultáneamente ibuprofeno, diclofenaco o aspirina."
    ],
    "summaryPearl": "Excelente analgésico post-extracción dental o postquirúrgico, pero JAMÁS debe superar los 5 días de tratamiento por alto riesgo de hemorragia digestiva."
  },
  {
    "id": "diclofenaco-sodico",
    "dci": "Diclofenaco Sódico / Potásico",
    "tradeNamesChile": [
      "Voltaren",
      "Cataflam",
      "Lertus",
      "Diclofenaco Bioequivalente",
      "Artren"
    ],
    "atcCode": "M01AB05",
    "pharmacologicalClass": "AINEs (Derivados del ácido acético)",
    "ispRegistration": "F-11029/17",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Comprimidos e inyectables bajo Receta Médica; geles tópicos en Venta Directa.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Crisis agudas de gota y artritis",
      "Dismenorrea y cólico nefrítico",
      "Dolor postraumático e inflamación"
    ],
    "posologyAdult": "50 mg cada 8 horas o 75 mg a 100 mg una vez al día en formulaciones retard (máximo 150 mg/día).",
    "posologyPediatric": "0.5 a 2 mg/kg/día fraccionado en 2 a 3 tomas. No usar en menores de 1 año.",
    "contraindications": [
      "Enfermedad coronaria isquémica confirmada o insuficiencia cardíaca congestiva",
      "Úlcera péptica activa",
      "Tercer trimestre de gestación"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Categoría C (D en tercer trimestre). Pasa a leche materna en cantidades mínimas."
    },
    "criticalInteractions": [
      {
        "drug": "Digoxina / Litio",
        "severity": "Alta",
        "clinicalEffect": "Aumento de las concentraciones plasmáticas de digoxina o litio por disminución de su aclaramiento renal, arriesgando intoxicación digitálica o por litio.",
        "recommendation": "Monitorear niveles plasmáticos y signos de toxicidad."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Elevación de transaminasas hepáticas, náuseas, epigastralgia."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Eventos cardiovasculares aterotrombóticos (infarto agudo al miocardio) y hepatotoxicidad idiosincrásica."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Recordar que diclofenaco potásico (Cataflam) tiene absorción más rápida para dolor agudo, mientras el sódico (Voltaren) es más prolongado.",
      "Evitar en pacientes con antecedentes de infarto o cardiopatía isquémica."
    ],
    "summaryPearl": "El diclofenaco potásico actúa más rápido para el dolor agudo que el sódico; en cardiópatas se desaconseja por mayor riesgo trombótico."
  },
  {
    "id": "meloxicam",
    "dci": "Meloxicam",
    "tradeNamesChile": [
      "Mobic",
      "Tenaron",
      "Meloxicam Bioequivalente"
    ],
    "atcCode": "M01AC06",
    "pharmacologicalClass": "AINEs (Oxicamos, inhibidor preferente COX-2)",
    "ispRegistration": "F-17340/21",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Requiere Receta Médica.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Osteoartritis crónica y artrosis de rodilla/cadera",
      "Artritis reumatoide y espondilitis anquilosante"
    ],
    "posologyAdult": "7.5 mg a 15 mg una sola vez al día junto con el almuerzo (dosis máxima 15 mg/día).",
    "posologyPediatric": "No recomendado en menores de 16 años.",
    "contraindications": [
      "Úlcera gastroduodenal activa",
      "Insuficiencia hepática o renal severa no dializada",
      "Embarazo"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Contraindicado en el tercer trimestre de gestación."
    },
    "criticalInteractions": [
      {
        "drug": "Diuréticos (Furosemida, Hidroclorotiazida)",
        "severity": "Moderada",
        "clinicalEffect": "Disminución del efecto natriurético y antihipertensivo del diurético.",
        "recommendation": "Monitorear presión arterial y peso del paciente."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Dispepsia leve, náuseas, dolor abdominal, cefalea."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Riesgo cardiovascular trombótico y sangrado gastrointestinal en pacientes añosos."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Instruir al paciente que se toma una sola vez al día (vida media de 20 horas).",
      "No duplicar la dosis de 15 mg si persiste dolor; consultar al médico."
    ],
    "summaryPearl": "Comodidad posológica de una sola toma al día para artrosis, con menor toxicidad gastrointestinal que el piroxicam."
  },
  {
    "id": "celecoxib",
    "dci": "Celecoxib",
    "tradeNamesChile": [
      "Celebrex",
      "Isel",
      "Celecoxib Bioequivalente"
    ],
    "atcCode": "M01AH01",
    "pharmacologicalClass": "AINEs (Inhibidor selectivo de la COX-2)",
    "ispRegistration": "F-18920/22",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": false,
    "therapeuticIndications": [
      "Alivio de síntomas en osteoartritis y artritis reumatoide en pacientes con alto riesgo gastrointestinal"
    ],
    "posologyAdult": "100 mg a 200 mg una vez al día o cada 12 horas (máximo 400 mg/día).",
    "posologyPediatric": "Uso pediátrico reservado para artritis idiopática juvenil.",
    "contraindications": [
      "Alergia a sulfamidas (contiene grupo sulfonamida)",
      "Cardiopatía isquémica establecida, ACV previo o insuficiencia cardíaca",
      "Úlcera péptica activa"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Contraindicado en el tercer trimestre de embarazo."
    },
    "criticalInteractions": [
      {
        "drug": "Fluconazol",
        "severity": "Moderada",
        "clinicalEffect": "Inhibición del CYP2C9 por fluconazol; duplica la concentración plasmática de celecoxib.",
        "recommendation": "Reducir la dosis de celecoxib a la mitad si se coadministra con fluconazol."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Hipertensión arterial, mareos, edema periférico."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Eventos cardiovasculares trombóticos (IAM / ACV) y reacciones alérgicas graves tipo Stevens-Johnson."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Preguntar siempre si el paciente tiene alergia conocida a las sulfas (Sulfametoxazol / Cotrimoxazol) antes de dispensar.",
      "Contraindicado si el paciente tiene antecedentes de infarto cardíaco o stent coronario."
    ],
    "summaryPearl": "Protege mejor el estómago que los AINEs clásicos, pero está prohibido en pacientes alérgicos a sulfas y en cardiópatas."
  },
  {
    "id": "naproxeno",
    "dci": "Naproxeno Sódico",
    "tradeNamesChile": [
      "Flanax",
      "Aleve",
      "Deucox",
      "Naproxeno Bioequivalente"
    ],
    "atcCode": "M01AE02",
    "pharmacologicalClass": "AINEs (Derivados del ácido propiónico)",
    "ispRegistration": "F-12450/18",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Dosis de 275 mg autorizadas en Venta Directa; 550 mg bajo Receta Médica.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Dolor e inflamación osteomuscular",
      "Crisis de migraña y cefalea",
      "Dismenorrea y odontalgias"
    ],
    "posologyAdult": "275 mg a 550 mg cada 12 horas con las comidas (máximo 1100 mg/día).",
    "posologyPediatric": "10 mg/kg/día fraccionado cada 12 horas en mayores de 2 años.",
    "contraindications": [
      "Úlcera péptica activa",
      "Tercer trimestre de embarazo",
      "Insuficiencia renal severa"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Categoría C (D en tercer trimestre). Compatible con lactancia en tratamientos cortos."
    },
    "criticalInteractions": [
      {
        "drug": "Aspirina a dosis bajas (cardioprotectora)",
        "severity": "Moderada",
        "clinicalEffect": "Naproxeno puede competir por el sitio de unión de la COX-1 en las plaquetas y neutralizar el efecto cardioprotector de la aspirina.",
        "recommendation": "Tomar la aspirina al menos 2 horas antes del naproxeno."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Malestar gástrico, acidez, náuseas."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Hemorragia digestiva alta y daño renal por uso prolongado."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "El AINE con mejor perfil de seguridad cardiovascular en pacientes con riesgo coronario que requieran obligatoriamente un antiinflamatorio.",
      "Tomar cada 12 horas con comida abundante."
    ],
    "summaryPearl": "Considerado el AINE con menor riesgo de trombosis cardiovascular, ideal para migraña o dolor dental si se toman cada 12 horas."
  },
  {
    "id": "metamizol",
    "dci": "Metamizol Sódico (Dipirona)",
    "tradeNamesChile": [
      "Novalgina",
      "Baralgina",
      "Metamizol Bioequivalente",
      "Galfen"
    ],
    "atcCode": "N02BB02",
    "pharmacologicalClass": "Pirazolonas (Analgésico y antipirético)",
    "ispRegistration": "F-10230/16",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Requiere Receta Médica en farmacias chilenas.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Dolor agudo moderado a intenso postoperatorio o postraumático",
      "Dolor tipo cólico visceral (biliar, renal)",
      "Fiebre alta refractaria a otros antipiréticos"
    ],
    "posologyAdult": "500 mg a 1000 mg cada 6 a 8 horas vía oral (máximo 4000 mg/día). Gotas: 20 a 40 gotas por toma.",
    "posologyPediatric": "10 a 15 mg/kg por dosis cada 8 horas. No administrar en lactantes menores de 3 meses o con peso inferior a 5 kg.",
    "contraindications": [
      "Hipersensibilidad a pirazolonas",
      "Antecedentes de agranulocitosis o anemia aplásica",
      "Déficit de glucosa-6-fosfato deshidrogenasa (riesgo de hemólisis)",
      "Hipotensión arterial preexistente (en inyección rápida)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "No recomendado en el primer y tercer trimestre de embarazo. Se excreta en leche materna; suspender lactancia 48 horas tras la administración."
    },
    "criticalInteractions": [
      {
        "drug": "Clorpromazina / Fenotiazinas",
        "severity": "Alta",
        "clinicalEffect": "Riesgo de hipotermia grave e incontrolable.",
        "recommendation": "Evitar la asociación en pacientes febriles o de urgencia."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Reacciones de hipotensión leve, erupciones cutáneas."
      },
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Agranulocitosis inmunológica idiosincrásica (neutropenia profunda febril) y shock anafiláctico."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la luz",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Advertir al paciente que si presenta fiebre súbita, odinofagia o úlceras orales debe suspender el fármaco de inmediato y consultar a urgencias (sospecha de agranulocitosis).",
      "Recordar que en ampollas inyectables la infusión debe ser muy lenta para evitar hipotensión brusca y colapso circulatorio."
    ],
    "summaryPearl": "El antipirético y antiespasmódico más potente de uso hospitalario y ambulatorio en Chile; la infusión endovenosa rápida puede causar shock hipotensivo."
  },
  {
    "id": "tramadol",
    "dci": "Tramadol Clorhidrato",
    "tradeNamesChile": [
      "Tramal",
      "Nobligan",
      "Zaldiar (con Paracetamol)",
      "Tramadol Bioequivalente",
      "Calmador"
    ],
    "atcCode": "N02AX02",
    "pharmacologicalClass": "Analgésicos opioides (Agonista mu débil e inhibidor de recaptación de serotonina/noradrenalina)",
    "ispRegistration": "F-13840/18",
    "saleCondition": "Receta Médica Retenida con Control de Saldo (RR-CS)",
    "regulatoryLegalBasis": "D.S. N° 404 (Reglamento de Estupefacientes). Requiere Receta Retenida con registro de RUT, control de saldo en Libro Foliado y custodia bajo llave.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Dolor moderado a intenso agudo o crónico que no responde a AINEs",
      "Dolor oncológico y neuropático"
    ],
    "posologyAdult": "50 mg a 100 mg cada 6 a 8 horas vía oral (máximo 400 mg/día en adultos; 300 mg/día en mayores de 75 años).",
    "posologyPediatric": "Contraindicado en menores de 12 años.",
    "contraindications": [
      "Insuficiencia respiratoria grave",
      "Epilepsia no controlada (disminuye el umbral convulsivo)",
      "Uso concomitante de IMAOs o intoxicación aguda por alcohol o hipnóticos"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Contraindicado en el embarazo (síndrome de abstinencia neonatal) y lactancia."
    },
    "criticalInteractions": [
      {
        "drug": "ISRS / IRSN (Fluoxetina, Sertralina, Venlafaxina) / Tramadol",
        "severity": "Alta",
        "clinicalEffect": "Inhibición dual de la recaptación de serotonina desencadenando Síndrome Serotoninérgico potencialmente letal (hipertermia, mioclonías, agitación).",
        "recommendation": "Evitar la combinación o monitorear estrictamente signos de toxicidad serotoninérgica."
      },
      {
        "drug": "Carbamazepina",
        "severity": "Alta",
        "clinicalEffect": "Inducción del metabolismo de tramadol reduciendo drásticamente su eficacia analgésica y aumentando riesgo de convulsiones.",
        "recommendation": "Evitar la asociación."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Náuseas, mareos, somnolencia, constipación persistente."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Boca seca, sudoración, confusión en ancianos."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Depresión respiratoria, convulsiones generalizadas y dependencia física con síndrome de abstinencia."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "D.S. 404: Custodia obligatoria bajo llave en estante de psicotrópicos/estupefacientes."
    },
    "tensDispensingRole": [
      "Exigir cédula de identidad del adquirente y registrar en el Libro de Control de Estupefacientes foliado el RUT, nombre, N° de receta y médico prescriptor.",
      "Comprobar que la receta tenga timbre, firma manuscrita y no supere 30 días desde su emisión (si aplica bajo D.S. 404/405).",
      "Educar sobre la somnolencia y prohibición de conducir o manejar maquinaria."
    ],
    "summaryPearl": "Opioide atípico que además actúa sobre serotonina; causa constipación severa y al asociarse con antidepresivos puede provocar síndrome serotoninérgico fatal."
  },
  {
    "id": "morfina",
    "dci": "Morfina Clorhidrato / Sulfato",
    "tradeNamesChile": [
      "MST Continus",
      "Oramorph",
      "Morfina Clorhidrato Ampollas ISP"
    ],
    "atcCode": "N02AA01",
    "pharmacologicalClass": "Opioides mayores (Agonista puro del receptor opioide mu)",
    "ispRegistration": "F-9201/15",
    "saleCondition": "Receta Cheque (RCh)",
    "regulatoryLegalBasis": "D.S. N° 404 (Lista I de Estupefacientes). Requiere talonario oficial de Receta Cheque del MINSAL, libro foliado y balance mensual a la SEREMI de Salud.",
    "isBioequivalent": false,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Dolor oncológico severo refractario",
      "Dolor agudo severo del infarto agudo al miocardio",
      "Edema agudo de pulmón y sedación en cuidados paliativos"
    ],
    "posologyAdult": "Dosis individualizada y titulada por médico especialista (ej. 10 a 30 mg cada 4 horas vía oral o 5 a 10 mg SC/IV según respuesta).",
    "posologyPediatric": "Estrictamente bajo titulación médica en UCI pediátrica / oncología.",
    "contraindications": [
      "Depresión respiratoria grave, asma bronquial agudo severo",
      "Íleo paralítico u obstrucción intestinal",
      "Traumatismo encéfalo craneano con hipertensión endocraneana"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Categoría D si se usa a término o por tiempo prolongado. Causa síndrome de abstinencia neonatal."
    },
    "criticalInteractions": [
      {
        "drug": "Benzodiazepinas / Depresores del SNC / Alcohol",
        "severity": "Alta",
        "clinicalEffect": "Potenciación extrema de la depresión del centro respiratorio bulbar, sedación profunda, coma y paro cardiorrespiratorio.",
        "recommendation": "Alerta máxima de caja negra FDA/ISP."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Constipación pertinaz (debe asociarse siempre a laxante profiláctico), náuseas, vómitos, sedación."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Depresión respiratoria letal. Antídoto de urgencia: Naloxona IV inmediata."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "D.S. 404: Custodia en caja de seguridad o mueble blindado con doble llave."
    },
    "tensDispensingRole": [
      "Verificar rigurosamente todos los datos de la Receta Cheque oficial foliada emitida por el médico.",
      "Efectuar el descargo inmediato del saldo en el Libro Oficial de Estupefacientes foliado.",
      "Tener disponible siempre el antídoto Naloxona en el botiquín de urgencia hospitalario."
    ],
    "summaryPearl": "El estándar de oro para el dolor oncológico; genera estreñimiento en el 100% de los pacientes y su antídoto de rescate es la Naloxona."
  },
  {
    "id": "amoxicilina",
    "dci": "Amoxicilina",
    "tradeNamesChile": [
      "Amoval",
      "Amoxal",
      "Grinsil",
      "Amoxicilina Bioequivalente"
    ],
    "atcCode": "J01CA04",
    "pharmacologicalClass": "Betalactámicos (Aminopenicilinas)",
    "ispRegistration": "F-12150/17",
    "saleCondition": "Receta Médica Retenida (RR)",
    "regulatoryLegalBasis": "D.S. N° 466 (Campaña Nacional contra la Resistencia Antimicrobiana). Toda dispensación de antibióticos sistémicos exige retención de receta médica.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Faringoamigdalitis estreptocócica aguda",
      "Otitis media aguda y sinusitis bacteriana",
      "Infecciones respiratorias bajas no complicadas",
      "Erradicación de Helicobacter pylori en terapia triple"
    ],
    "posologyAdult": "Variable según indicación clínica, gravedad, foco infeccioso, función renal y presentación (adultos y niños ≥ 40 kg: revisar pauta autorizada en folleto ISP del producto específico, p. ej., Amoval F-5517/20). Duración dependiente del tipo de infección y respuesta clínica (Por verificar según prescripción y folleto del producto).",
    "posologyPediatric": "En menores de 40 kg, la dosis en mg/kg/día y su fraccionamiento dependen de la indicación, gravedad, edad, función renal y presentación (p. ej., folleto ISP de referencia Amoval F-5517/20 contempla esquemas iniciales desde 20–40 mg/kg/día ajustables según cuadro y criterio médico). Pauta y duración exactas: Por verificar según prescripción médica y folleto ISP del producto específico.",
    "contraindications": [
      "Hipersensibilidad confirmada a penicilinas o betalactámicos (riesgo de anafilaxia)",
      "Mononucleosis infecciosa (riesgo muy elevado de exantema maculopapular difuso)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Segura y de primera línea durante el embarazo y la lactancia materna."
    },
    "criticalInteractions": [
      {
        "drug": "Metotrexato",
        "severity": "Alta",
        "clinicalEffect": "Disminución de la secreción tubular renal de metotrexato con aumento tóxico de sus niveles séricos.",
        "recommendation": "Monitorear hemograma y función renal."
      },
      {
        "drug": "Alopurinol",
        "severity": "Moderada",
        "clinicalEffect": "Aumento significativo de la incidencia de erupciones cutáneas eritematosas.",
        "recommendation": "Informar al paciente sobre posibles sarpullidos."
      },
      {
        "drug": "Anticonceptivos orales",
        "severity": "Leve",
        "clinicalEffect": "Según orientación oficial del NHS, la amoxicilina no reduce por sí sola la eficacia de los anticonceptivos orales; sin embargo, los vómitos o la diarrea intensa pueden afectar su absorción.",
        "recommendation": "No se requiere método de barrera rutinario por el uso de amoxicilina. Si ocurren vómitos o diarrea intensa, seguir las instrucciones del envase del anticonceptivo o consultar a un médico o Químico Farmacéutico."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Diarrea transitoria, náuseas, molestias gastrointestinales por alteración de microbiota."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Candidiasis mucocutánea (oral o vaginal)."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Reacción anafiláctica aguda con broncoespasmo y shock; colitis pseudomembranosa por Clostridioides difficile."
      }
    ],
    "storageConditions": {
      "temperature": "Polvo seco según rótulo del producto (habitualmente <25°C). Suspensión reconstituida: verificar temperatura (refrigeración 2°C a 8°C o ambiente controlado según formulación) y plazo de descarte en el folleto ISP del producto específico (Por verificar según presentación).",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147. La vigencia y conservación tras reconstitución varían según la especialidad farmacéutica (Por verificar en folleto ISP)."
    },
    "tensDispensingRole": [
      "Retener obligatoriamente la receta médica original y archivarla según el D.S. 466.",
      "Recomendar completar los días exactamente prescritos aunque el paciente se sienta bien antes, para evitar fracaso terapéutico y resistencia bacteriana.",
      "En suspensiones pediátricas, instruir a los padres sobre el volumen exacto de agua indicado para reconstituir hasta la marca de aforo, agitar antes de cada toma y conservar/desechar según el folleto ISP del producto específico (Por verificar en rótulo)."
    ],
    "summaryPearl": "Antibiótico de amplio uso bajo Receta Retenida (RR); posología, duración y conservación/descarte de la suspensión reconstituida dependen de la prescripción y del folleto ISP del producto específico (Por verificar)."
  },
  {
    "id": "amoxicilina-clavulanico",
    "dci": "Amoxicilina + Ácido Clavulánico",
    "tradeNamesChile": [
      "Clavinex",
      "Augmentin",
      "Optamox",
      "Clavamox",
      "Amoxicilina Clavulánico Bioequivalente"
    ],
    "atcCode": "J01CR02",
    "pharmacologicalClass": "Aminopenicilina combinada con inhibidor de betalactamasas",
    "ispRegistration": "F-15320/19",
    "saleCondition": "Receta Médica Retenida (RR)",
    "regulatoryLegalBasis": "D.S. N° 466. Retención obligatoria de receta médica.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Otitis media aguda recurrente o refractaria",
      "Sinusitis bacteriana aguda y exacerbación de EPOC",
      "Infecciones de piel y partes blandas (mordeduras animales/humanas)",
      "Infecciones del tracto urinario complicadas"
    ],
    "posologyAdult": "500/125 mg cada 8 horas o formulaciones de 875/125 mg cada 12 horas vía oral con alimentos.",
    "posologyPediatric": "40 a 90 mg/kg/día (basado en amoxicilina) cada 8 o 12 horas según severidad.",
    "contraindications": [
      "Alergia a betalactámicos",
      "Antecedentes de ictericia colestásica o disfunción hepática asociada a amoxicilina/clavulánico"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Uso aceptado en embarazo; evitar en rotura prematura de membranas pretérmino por riesgo de enterocolitis necrotizante neonatal."
    },
    "criticalInteractions": [
      {
        "drug": "Anticoagulantes orales (Acenocumarol)",
        "severity": "Moderada",
        "clinicalEffect": "Prolongación del tiempo de protrombina e INR por reducción de la flora intestinal sintetizadora de vitamina K.",
        "recommendation": "Control de INR durante y al finalizar el tratamiento."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Diarrea de mayor intensidad que la amoxicilina sola (efecto procinético del ácido clavulánico)."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Náuseas, vómitos, candidiasis vaginal."
      },
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Ictericia colestásica aguda transitoria."
      }
    ],
    "storageConditions": {
      "temperature": "Comprimidos <25°C. Suspensión reconstituida en REFRIGERADOR (2°C a 8°C) por un máximo de 7 días.",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Aconsejar consumir al inicio de una comida principal para reducir la irritación gástrica y optimizar la absorción.",
      "Recordar que la suspensión líquida reconstituida dura estrictamente 7 días en refrigerador y debe desecharse el remanente."
    ],
    "summaryPearl": "El ácido clavulánico inhibe la enzima de las bacterias resistentes, pero causa más diarrea; se debe tomar con las comidas."
  },
  {
    "id": "azitromicina",
    "dci": "Azitromicina",
    "tradeNamesChile": [
      "Zithromax",
      "Trechop",
      "Azitrom",
      "Azitromicina Bioequivalente"
    ],
    "atcCode": "J01FA10",
    "pharmacologicalClass": "Macrólidos (Azálidos)",
    "ispRegistration": "F-14902/18",
    "saleCondition": "Receta Médica Retenida (RR)",
    "regulatoryLegalBasis": "D.S. N° 466. Retención obligatoria de receta médica.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Neumonía adquirida en la comunidad por gérmenes atípicos (Mycoplasma, Chlamydia)",
      "Faringitis estreptocócica en pacientes alérgicos a penicilina",
      "Uretritis y cervicitis por Chlamydia trachomatis (dosis única 1 g)"
    ],
    "posologyAdult": "500 mg una vez al día durante 3 días consecutivos (dosis total 1.5 g) o 500 mg el día 1 seguido de 250 mg/día del día 2 al 5.",
    "posologyPediatric": "10 mg/kg una vez al día por 3 días (o 10 mg/kg día 1 y 5 mg/kg días 2 a 5).",
    "contraindications": [
      "Hipersensibilidad a macrólidos",
      "Antecedentes de ictericia colestásica por azitromicina",
      "Prolongación congénita del intervalo QT"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Segura en embarazo cuando no hay alternativas betalactámicas; compatible con lactancia."
    },
    "criticalInteractions": [
      {
        "drug": "Fármacos que prolongan el intervalo QT (Amiodarona, Haloperidol, Ondansetrón, Citalopram)",
        "severity": "Alta",
        "clinicalEffect": "Efecto proarrítmico aditivo con riesgo de Torsades de Pointes y fibrilación ventricular.",
        "recommendation": "Evitar en pacientes con síndrome de QT largo o cardiopatías arrítmicas."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Diarrea, dolor cólico abdominal, náuseas, cefalea."
      },
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Prolongación del intervalo QT y arritmias ventriculares."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Enfatizar que se toma una sola vez al día gracias a su extensa vida media tisular (68 horas).",
      "Puede tomarse con o sin alimentos, pero si causa malestar estomacal se recomienda acompañar de una colación liviana."
    ],
    "summaryPearl": "Pauta de tratamiento ultra-corta de 3 días que sigue actuando en los tejidos durante varios días posteriores al terminar la última dosis."
  },
  {
    "id": "claritromicina",
    "dci": "Claritromicina",
    "tradeNamesChile": [
      "Klaricid",
      "Claritromicina Bioequivalente",
      "Heliclar"
    ],
    "atcCode": "J01FA09",
    "pharmacologicalClass": "Macrólidos",
    "ispRegistration": "F-13220/17",
    "saleCondition": "Receta Médica Retenida (RR)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Erradicación de Helicobacter pylori en úlcera péptica (canasta GES)",
      "Infecciones respiratorias agudas en alérgicos a penicilinas"
    ],
    "posologyAdult": "500 mg cada 12 horas por 10 a 14 días (esquema GES H. pylori).",
    "posologyPediatric": "7.5 mg/kg cada 12 horas en suspensión oral.",
    "contraindications": [
      "Hipersensibilidad a macrólidos",
      "Uso concomitante con estatinas potentes (simvastatina/atorvastatina) o colchicina"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Evitar en el primer trimestre; preferir azitromicina si es necesario."
    },
    "criticalInteractions": [
      {
        "drug": "Atorvastatina / Simvastatina",
        "severity": "Alta",
        "clinicalEffect": "Inhibición potente del CYP3A4 elevando los niveles de la estatina hasta 10 veces; riesgo severo de rabdomiólisis e insuficiencia renal.",
        "recommendation": "Suspender temporalmente la estatina durante los días de tratamiento con claritromicina."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Disgeusia (sabor metálico o amargo muy marcado en la boca), náuseas."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Diarrea, dolor epigástrico."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C. La suspensión reconstituida NO DEBE REFRIGERARSE (cristaliza y pierde sabor agradable).",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Alerta TENS clave: A diferencia de la amoxicilina, la suspensión de claritromicina NO se refrigera (se guarda a temperatura ambiente).",
      "Advertir al usuario sobre el sabor metálico habitual para que no abandone la terapia de Helicobacter pylori."
    ],
    "summaryPearl": "¡Ojo de farmacia! La suspensión pediátrica de claritromicina NUNCA se mete al refrigerador porque adquiere un sabor amargo intolerable y cristaliza."
  },
  {
    "id": "ciprofloxacino",
    "dci": "Ciprofloxacino Clorhidrato",
    "tradeNamesChile": [
      "Ciproxina",
      "Ciriax",
      "Sophixin (Oftálmico)",
      "Ciprofloxacino Bioequivalente"
    ],
    "atcCode": "J01MA02",
    "pharmacologicalClass": "Fluoroquinolonas (Inhibidor de la ADN girasa bacteriana)",
    "ispRegistration": "F-11920/17",
    "saleCondition": "Receta Médica Retenida (RR)",
    "regulatoryLegalBasis": "D.S. N° 466. Alerta de Seguridad de Farmacovigilancia ISP por riesgo osteotendinoso.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Pielonefritis aguda e infecciones urinarias complicadas",
      "Prostatitis bacteriana aguda y crónica",
      "Gastroenteritis bacteriana grave por Salmonella o Shigella"
    ],
    "posologyAdult": "500 mg cada 12 horas vía oral por 7 a 14 días (o 250 mg c/12h en ITU no complicada).",
    "posologyPediatric": "No es primera línea en menores de 18 años por riesgo de artropatía y lesión del cartílago articular; su uso sistémico requiere evaluación estricta riesgo-beneficio por especialista. Folletos ISP de presentaciones específicas (p. ej., solución inyectable) contemplan indicaciones pediátricas restringidas (ITU complicada/pielonefritis por E. coli, exacerbaciones pulmonares por P. aeruginosa en fibrosis quística y ántrax por inhalación), mientras que las formas oftálmicas tienen indicaciones propias; no extrapolar entre vías ni presentaciones (pauta oral/específica para el producto del catálogo: Por verificar en folleto ISP vigente).",
    "contraindications": [
      "Antecedente de tendinitis o rotura tendinosa por fluoroquinolonas",
      "Miastenia gravis",
      "Embarazo y lactancia; en menores de 18 años evitar uso sistémico rutinario por riesgo articular (restringido a indicaciones específicas autorizadas tras evaluación especialista riesgo-beneficio según presentación y folleto ISP)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Contraindicado en el embarazo y lactancia (riesgo de artropatía y lesión en cartílago de crecimiento)."
    },
    "criticalInteractions": [
      {
        "drug": "Antiácidos con Calcio/Magnesio/Aluminio / Fierro / Lácteos",
        "severity": "Alta",
        "clinicalEffect": "Formación de quelatos insolubles en el tubo digestivo que reducen la absorción del ciprofloxacino hasta en un 90%.",
        "recommendation": "Separar la toma de ciprofloxacino al menos 2 horas antes o 4 horas después de antiácidos, lácteos o sulfato ferroso."
      },
      {
        "drug": "Teofilina",
        "severity": "Alta",
        "clinicalEffect": "Inhibición del CYP1A2 elevando niveles de teofilina con riesgo de arritmias y convulsiones.",
        "recommendation": "Monitorear niveles o reducir dosis."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Náuseas, diarrea, mareos, insomnio."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Tendinitis y rotura del tendón de Aquiles (especialmente en ancianos y usuarios de corticoides); neuropatía periférica irreversible y disección aórtica."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Retener receta médica y alertar al paciente que si presenta dolor o inflamación en el talón de Aquiles suspenda el fármaco y consulte al médico.",
      "Recomendar abundante hidratación para evitar cristaluria.",
      "Instruir que no lo tome junto con leche, yogurt ni antiácidos."
    ],
    "summaryPearl": "Los lácteos y el hierro anulan su absorción por quelación; además presenta alerta de caja negra por rotura del tendón de Aquiles."
  },
  {
    "id": "levofloxacino",
    "dci": "Levofloxacino",
    "tradeNamesChile": [
      "Tavanic",
      "Levofloxacino Bioequivalente",
      "Recamicina"
    ],
    "atcCode": "J01MA12",
    "pharmacologicalClass": "Fluoroquinolonas respiratorias",
    "ispRegistration": "F-16540/20",
    "saleCondition": "Receta Médica Retenida (RR)",
    "regulatoryLegalBasis": "D.S. N° 466. Retención obligatoria de receta médica.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Neumonía adquirida en la comunidad con comorbilidades",
      "Exacerbación aguda de bronquitis crónica",
      "Pielonefritis aguda grave"
    ],
    "posologyAdult": "500 mg una vez al día o 750 mg una vez al día por 5 a 14 días vía oral.",
    "posologyPediatric": "Contraindicado en menores de 18 años.",
    "contraindications": [
      "Epilepsia",
      "Antecedente de trastornos tendinosos ligados a quinolonas",
      "Prolongación del intervalo QT"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Contraindicado en embarazo y lactancia."
    },
    "criticalInteractions": [
      {
        "drug": "Antiarrítmicos clase IA (Quinidina) o clase III (Amiodarona) / Antipsicóticos",
        "severity": "Alta",
        "clinicalEffect": "Prolongación severa del intervalo QT con riesgo de arritmias ventriculares graves.",
        "recommendation": "Evitar la coadministración."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Cefalea, mareo, náuseas, diarrea."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Rotura de tendón de Aquiles, alteraciones del SNC (psicosis tóxica, delirio en ancianos) y aneurisma aórtico."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la luz",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Verificar hidratación adecuada y advertir sobre el dolor en articulaciones o talones.",
      "Tomar una vez al día a la misma hora."
    ],
    "summaryPearl": "Quinolona respiratoria de toma única diaria; excelente penetración pulmonar pero con idénticas alertas tendinosas y quelación con cationes."
  },
  {
    "id": "nitrofurantoina",
    "dci": "Nitrofurantoína",
    "tradeNamesChile": [
      "Macrodantina",
      "Urovit",
      "Nitrofurantoína Bioequivalente",
      "Furantoid"
    ],
    "atcCode": "J01XE01",
    "pharmacologicalClass": "Nitrofuranos (Antiséptico de vías urinarias)",
    "ispRegistration": "F-11440/17",
    "saleCondition": "Receta Médica Retenida (RR)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Tratamiento y profilaxis de infecciones urinarias bajas no complicadas (cistitis aguda) en mujeres"
    ],
    "posologyAdult": "100 mg cada 6 a 8 horas con las comidas por 5 a 7 días. Macro-cristales: 100 mg cada 12 horas.",
    "posologyPediatric": "5 a 7 mg/kg/día fraccionado cada 6 horas. Contraindicado en menores de 1 mes.",
    "contraindications": [
      "Insuficiencia renal moderada a severa (aclaramiento creatinina <30-45 ml/min, el fármaco no alcanza concentraciones terapéuticas en orina y se acumula en sangre)",
      "Embarazo a término (semanas 38-42) por riesgo de anemia hemolítica neonatal",
      "Déficit de G6PD"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Segura en 1° y 2° trimestre de gestación; CONTRAINDICADA en las últimas semanas de embarazo y durante el parto por riesgo de hemólisis en el recién nacido."
    },
    "criticalInteractions": [
      {
        "drug": "Antiácidos con Trisilicato de Magnesio",
        "severity": "Moderada",
        "clinicalEffect": "Reduce la absorción intestinal de nitrofurantoína.",
        "recommendation": "Separar las tomas por al menos 2 horas."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Coloración pardo-oscura o amarilla intensa de la orina (efecto fisiológico inocuo del fármaco)."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Náuseas, anorexia, vómitos."
      },
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Fibrosis pulmonar crónica en tratamientos profilácticos prolongados de meses y neuropatía periférica."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la luz",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Tranquilizar a la paciente explicándole que la orina se teñirá de color amarillo oscuro o marrón rojizo, lo cual es normal e inofensivo.",
      "Recomendar tomar siempre junto con alimentos para favorecer su absorción y evitar náuseas.",
      "No usar si la paciente padece insuficiencia renal avanzada."
    ],
    "summaryPearl": "Fármaco de elección en cistitis no complicada; tiñe la orina de marrón oscuro e inofensivo y requiere función renal conservada para funcionar."
  },
  {
    "id": "cefalexina",
    "dci": "Cefalexina",
    "tradeNamesChile": [
      "Keflex",
      "Cefalexina Bioequivalente",
      "Cefabiot"
    ],
    "atcCode": "J01DB01",
    "pharmacologicalClass": "Cefalosporinas de 1ª generación",
    "ispRegistration": "F-12890/18",
    "saleCondition": "Receta Médica Retenida (RR)",
    "regulatoryLegalBasis": "D.S. N° 466. Retención obligatoria de receta médica.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Infecciones de piel y tejidos blandos (celulitis, forúnculos, impétigo)",
      "Infecciones respiratorias y faringitis",
      "Profilaxis de infecciones postquirúrgicas menores"
    ],
    "posologyAdult": "500 mg cada 6 horas o 1000 mg cada 12 horas vía oral (máximo 4 g/día).",
    "posologyPediatric": "25 a 50 mg/kg/día fraccionado cada 6 a 8 horas.",
    "contraindications": [
      "Alergia grave o anafilaxia previa a cefalosporinas o penicilinas (reactividad cruzada del 5-10%)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Segura y de amplio uso en embarazadas con infecciones urinarias o cutáneas."
    },
    "criticalInteractions": [
      {
        "drug": "Aminoglucósidos (Gentamicina)",
        "severity": "Moderada",
        "clinicalEffect": "Potenciación de la nefrotoxicidad.",
        "recommendation": "Monitorear función renal."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Diarrea, náuseas, dispepsia, erupción cutánea morbiliforme."
      }
    ],
    "storageConditions": {
      "temperature": "Comprimidos <25°C. Suspensión reconstituida en REFRIGERADOR (2°C a 8°C) por hasta 14 días.",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Verificar si el paciente ha tenido anafilaxia a la penicilina antes de dispensar.",
      "Recordar que la suspensión líquida para niños requiere refrigeración una vez preparada."
    ],
    "summaryPearl": "Cefalosporina clásica para infecciones cutáneas por estafilococos sensibles; muy segura en el embarazo."
  },
  {
    "id": "ceftriaxona",
    "dci": "Ceftriaxona Sódica",
    "tradeNamesChile": [
      "Rocephin",
      "Ceftriaxona Inyectable Bioequivalente",
      "Ceftrian"
    ],
    "atcCode": "J01DD04",
    "pharmacologicalClass": "Cefalosporinas de 3ª generación parenterales",
    "ispRegistration": "F-10870/16",
    "saleCondition": "Receta Médica Retenida (RR)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Meningitis bacteriana aguda y sepsis",
      "Gonorrea no complicada (dosis única 500 mg IM)",
      "Neumonía intrahospitalaria y pielonefritis aguda grave"
    ],
    "posologyAdult": "1 g a 2 g cada 24 horas IV o IM profunda (máximo 4 g/día en meningitis).",
    "posologyPediatric": "50 a 100 mg/kg/día en una sola dosis diaria.",
    "contraindications": [
      "Hipersensibilidad a cefalosporinas",
      "Neonatos con hiperbilirrubinemia (desplaza la bilirrubina de la albúmina causando kernicterus)",
      "Coadministración con soluciones intravenosas que contengan calcio (precipitación mortal)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Segura en el embarazo; compatible con lactancia."
    },
    "criticalInteractions": [
      {
        "drug": "Soluciones que contienen Calcio (Ringer Lactato, Gluconato de Calcio)",
        "severity": "Alta",
        "clinicalEffect": "Precipitación masiva de sales insolubles de ceftriaxona-calcio en pulmones y riñones, con desenlace fatal reportado en recién nacidos y adultos.",
        "recommendation": "CONTRAINDICACIÓN ABSOLUTA: No mezclar ni administrar simultáneamente por la misma vía venosa soluciones con calcio."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Dolor en el sitio de inyección IM, diarrea, flebitis."
      },
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Barro biliar reversible (pseudolitiasis biliar) y anemia hemolítica inmune."
      }
    ],
    "storageConditions": {
      "temperature": "Polvo seco <25°C. Tras reconstituir usar inmediatamente o refrigerar a 2°C-8°C por máx 24 horas.",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Alerta crítica hospitalaria: Jamás reconstituir ni pasar ceftriaxona en el mismo suero con Ringer Lactato u otras soluciones que contengan calcio.",
      "Para inyección intramuscular, suele reconstituirse con Lidocaína al 1% sin vasoconstrictor para atenuar el dolor agudo de la punción."
    ],
    "summaryPearl": "Antibiótico inyectable hospitalario de toma única diaria; jamás debe entrar en contacto con soluciones que contengan calcio por precipitación mortal."
  },
  {
    "id": "cotrimoxazol",
    "dci": "Cotrimoxazol (Sulfametoxazol + Trimetoprima)",
    "tradeNamesChile": [
      "Bactrim",
      "Bactrimel",
      "Cotrimoxazol Forte Bioequivalente"
    ],
    "atcCode": "J01EE01",
    "pharmacologicalClass": "Sulfamidas y trimetoprima (Bloqueo secuencial del ácido fólico)",
    "ispRegistration": "F-12090/17",
    "saleCondition": "Receta Médica Retenida (RR)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Tratamiento y profilaxis de neumonía por Pneumocystis jirovecii en VIH/SIDA",
      "Infecciones urinarias por enterobacterias resistentes",
      "Infecciones de piel por SAMU (Staphylococcus aureus meticilino-resistente comunitario)"
    ],
    "posologyAdult": "Formulación Forte (800 mg SMX / 160 mg TMP) cada 12 horas vía oral con abundante líquido.",
    "posologyPediatric": "8 mg/kg/día de TMP fraccionado cada 12 horas. Contraindicado en menores de 6 semanas.",
    "contraindications": [
      "Alergia a sulfamidas",
      "Insuficiencia hepática o renal severa",
      "Embarazo a término (riesgo de kernicterus en el neonato)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Categoría D en 1° trimestre (antagonista del folato) y al término del embarazo. Suspender en lactancia en menores de 2 meses."
    },
    "criticalInteractions": [
      {
        "drug": "Acenocumarol / Warfarina",
        "severity": "Alta",
        "clinicalEffect": "Puede potenciar significativamente el efecto anticoagulante y elevar el INR con riesgo de sangrado.",
        "recommendation": "Informar al equipo tratante al iniciar o finalizar cotrimoxazol para que defina el control de INR y eventual ajuste médico."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Náuseas, vómitos, anorexia, erupciones cutáneas."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Síndrome de Stevens-Johnson / Necrólisis Epidérmica Tóxica (alerta cutánea severa por sulfas); hiperkalemia grave y mielosupresión."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Explicar al usuario que debe tomar cada dosis con un vaso lleno de agua y mantener una abundante ingesta de líquidos al día para evitar cristaluria.",
      "Preguntar antecedentes de erupciones o alergias a sulfas."
    ],
    "summaryPearl": "Combinación sinérgica que cubre SAMU y Pneumocystis; el paciente debe beber abundante agua para evitar que la sulfa cristalice en los riñones."
  },
  {
    "id": "metronidazol",
    "dci": "Metronidazol",
    "tradeNamesChile": [
      "Flagyl",
      "Metronidazol Bioequivalente",
      "Bexon"
    ],
    "atcCode": "J01XD01",
    "pharmacologicalClass": "Nitroimidazoles (Antibacteriano anaeróbico y antiprotozoario)",
    "ispRegistration": "F-11750/17",
    "saleCondition": "Receta Médica Retenida (RR)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Vaginosis bacteriana y tricomoniasis urogenital",
      "Infecciones intraabdominales y dentales por anaerobios",
      "Amebiasis y giardiasis intestinal"
    ],
    "posologyAdult": "500 mg cada 8 horas o 2 g en dosis única (tricomoniasis). Ovulos: 500 mg intravaginal nocturno por 7 a 10 días.",
    "posologyPediatric": "20 a 40 mg/kg/día fraccionado cada 8 horas en giardiasis/amebiasis.",
    "contraindications": [
      "Hipersensibilidad a nitroimidazoles",
      "Consumo de alcohol durante el tratamiento y hasta 48 horas post-término (efecto Antabus)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Evitar en primer trimestre; se excreta en leche confiriendo sabor amargo."
    },
    "criticalInteractions": [
      {
        "drug": "Alcohol etílico (bebidas, licores, enjuagues con alcohol)",
        "severity": "Alta",
        "clinicalEffect": "Efecto disulfiram / Antabus: Inhibición de la aldehído deshidrogenasa con acumulación de acetaldehído; causa rubor facial intenso, taquicardia, náuseas violently, vómitos, hipotensión y disnea.",
        "recommendation": "PROHIBICIÓN ABSOLUTA de alcohol durante el tratamiento y hasta 48 horas después de la última dosis."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Sabor metálico desagradable, náuseas, dolor epigástrico."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Orina de coloración oscura (rojiza-marrón inocua)."
      },
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Neuropatía periférica y convulsiones en tratamientos prolongados."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Advertencia prioritaria de mostrador: Prohibir taxativamente el consumo de alcohol hasta 2 días después de terminar el frasco por riesgo de efecto Antabus severo.",
      "En tricomoniasis, recordar que la pareja sexual debe tratarse simultáneamente para evitar reinfección."
    ],
    "summaryPearl": "¡Regla de oro de farmacia! Nunca beber ni una gota de alcohol mientras se toma metronidazol (efecto Antabus con taquicardia y vómitos violentos)."
  },
  {
    "id": "doxiciclina",
    "dci": "Doxiciclina Hiclato",
    "tradeNamesChile": [
      "Vibramicina",
      "Doxiclat",
      "Doxicilina Bioequivalente"
    ],
    "atcCode": "J01AA02",
    "pharmacologicalClass": "Tetraciclinas",
    "ispRegistration": "F-13901/18",
    "saleCondition": "Receta Médica Retenida (RR)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Acné vulgar inflamatorio moderado a severo",
      "Infecciones por Chlamydia, rickettsiosis y enfermedad de Lyme",
      "Profilaxis de malaria e infecciones respiratorias atípicas"
    ],
    "posologyAdult": "100 mg cada 12 o 24 horas vía oral con un vaso lleno de agua.",
    "posologyPediatric": "Contraindicado en menores de 8 años.",
    "contraindications": [
      "Niños menores de 8 años (depósito en huesos y tinción dental parda irreversible con hipoplasia del esmalte)",
      "Embarazo y lactancia"
    ],
    "pregnancyLactation": {
      "fdaCategory": "D",
      "summary": "Contraindicada en el 2° y 3° trimestre del embarazo y durante la lactancia (coloración dental permanente y retraso del crecimiento óseo fetal)."
    },
    "criticalInteractions": [
      {
        "drug": "Antiácidos, Fierro, Calcio, Bismuto",
        "severity": "Alta",
        "clinicalEffect": "Quelación con iones polivalentes disminuyendo marcadamente la biodisponibilidad de la doxiciclina.",
        "recommendation": "Separar la administración al menos 2 a 3 horas."
      },
      {
        "drug": "Isotretinoína",
        "severity": "Alta",
        "clinicalEffect": "Aumento del riesgo de hipertensión intracraneal benigna (pseudotumor cerebri).",
        "recommendation": "Asociación formalmente contraindicada."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Fotosensibilidad cutánea (quemaduras solares exageradas tras mínima exposición)."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Esofagitis y úlceras esofágicas si la cápsula se toma al acostarse con poca agua."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Indicar que debe tomarse de pie con un vaso entero de agua (200 ml) y no acostarse durante al menos 30 minutos (evita úlceras esofágicas por retención de la cápsula).",
      "Recomendar uso estricto de protector solar FPS 50+ durante todo el tratamiento."
    ],
    "summaryPearl": "Tomar siempre de pie con un vaso grande de agua y no acostarse por 30 minutos para evitar que la cápsula queme el esófago."
  },
  {
    "id": "enalapril",
    "dci": "Enalapril Maleato",
    "tradeNamesChile": [
      "Lotrial",
      "Glioten",
      "Enalapril Bioequivalente",
      "Renitec"
    ],
    "atcCode": "C09AA02",
    "pharmacologicalClass": "Inhibidores de la Enzima Convertidora de Angiotensina (IECAs)",
    "ispRegistration": "F-12091/17",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Pilar farmacológico de la Canasta GES de Hipertensión Arterial Primaria y FOFAR.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Hipertensión arterial esencial",
      "Insuficiencia cardíaca congestiva con fracción de eyección reducida",
      "Nefroprotección en nefropatía diabética incipiente"
    ],
    "posologyAdult": "10 mg a 20 mg cada 12 o 24 horas vía oral (dosis inicial 5 mg en ancianos; dosis máxima 40 mg/día).",
    "posologyPediatric": "0.1 a 0.5 mg/kg/día bajo indicación cardiológica.",
    "contraindications": [
      "Antecedentes de angioedema previo por IECAs",
      "Estenosis bilateral de la arteria renal",
      "Segundo y tercer trimestre del embarazo (fetotoxicidad)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "D",
      "summary": "Contraindicado en el embarazo: Causa oligohidramnios, hipoplasia pulmonar fetal, deformidades craneales y fallo renal neonatal."
    },
    "criticalInteractions": [
      {
        "drug": "Espironolactona / Suplementos de Potasio",
        "severity": "Alta",
        "clinicalEffect": "Inhibición de la secreción de aldosterona generando hiperkalemia severa con riesgo de paro cardíaco en diástole.",
        "recommendation": "Monitorear niveles séricos de electrolitos plasmáticos."
      },
      {
        "drug": "Ibuprofeno / AINEs",
        "severity": "Alta",
        "clinicalEffect": "Los AINEs contraen la arteriola aferente y el enalapril dilata la eferente; colapso de la presión de filtración glomerular con fracaso renal agudo.",
        "recommendation": "Evitar AINEs; usar paracetamol para el dolor."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Tos seca persistente, irritativa y no productiva (mediada por acumulación de bradicinina en vías aéreas)."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Hipotensión ortostática tras la primera dosis, mareos."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Angioedema de lengua, labios y glotis con asfixia potencialmente mortal."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Preguntar si el paciente ha experimentado tos seca persistente; educar que no se quita con jarabes para la tos y requiere cambio a Losartán por indicación médica.",
      "Recomendar incorporarse lentamente de la cama para evitar mareos por hipotensión ortostática."
    ],
    "summaryPearl": "El pilar antihipertensivo del FOFAR en Chile; causa tos seca rebelde por bradicinina en el 15% de los pacientes, motivo principal de cambio a Losartán."
  },
  {
    "id": "losartan",
    "dci": "Losartán Potásico",
    "tradeNamesChile": [
      "Cozaar",
      "Losacor",
      "Cardioplus",
      "Losartán Bioequivalente"
    ],
    "atcCode": "C09CA01",
    "pharmacologicalClass": "Antagonistas de los Receptores de Angiotensina II (ARA-II)",
    "ispRegistration": "F-13990/18",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Pilar central de la Canasta GES de HTA y FOFAR en Chile.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Hipertensión arterial esencial",
      "Protección renal en pacientes diabéticos tipo 2 con proteinuria",
      "Alternativa de primera línea en intolerancia a IECAs por tos"
    ],
    "posologyAdult": "50 mg a 100 mg una vez al día o fraccionado cada 12 horas vía oral (dosis máxima 100 mg/día).",
    "posologyPediatric": "0.7 mg/kg una vez al día en mayores de 6 años.",
    "contraindications": [
      "Hipersensibilidad al losartán",
      "Embarazo",
      "Insuficiencia hepática grave"
    ],
    "pregnancyLactation": {
      "fdaCategory": "D",
      "summary": "Contraindicado en 2° y 3° trimestre por grave toxicidad fetal y neonatal."
    },
    "criticalInteractions": [
      {
        "drug": "Espironolactona / Diuréticos ahorradores de potasio",
        "severity": "Alta",
        "clinicalEffect": "Riesgo de hiperkalemia grave con arritmias cardíacas.",
        "recommendation": "Control periódico de potasio sérico."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Mareos, cefalea, hipotensión ortostática, fatiga."
      },
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Incidencia de tos seca diez veces menor que con enalapril."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Reforzar que el losartán es el tratamiento de mantención crónica para la presión arterial y no debe suspenderse aunque la presión esté normalizada.",
      "Excelente tolerancia; no genera la tos seca propia del enalapril."
    ],
    "summaryPearl": "El antihipertensivo más dispensado en los CESFAM de Chile; no provoca la molesta tos del enalapril y protege los riñones en diabéticos."
  },
  {
    "id": "amlodipino",
    "dci": "Amlodipino Besilato",
    "tradeNamesChile": [
      "Norvasc",
      "Amloc",
      "Amlodipino Bioequivalente"
    ],
    "atcCode": "C08CA01",
    "pharmacologicalClass": "Bloqueadores de los canales de calcio (Dihidropiridinas)",
    "ispRegistration": "F-14110/18",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Canasta GES HTA.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Hipertensión arterial esencial en monoterapia o combinada",
      "Angina de pecho estable y angina vasoespástica (Prinzmetal)"
    ],
    "posologyAdult": "5 mg a 10 mg una vez al día vía oral (iniciar con 2.5 a 5 mg en ancianos).",
    "posologyPediatric": "2.5 a 5 mg una vez al día en mayores de 6 años.",
    "contraindications": [
      "Hipotensión arterial severa",
      "Shock cardiogénico",
      "Estenosis aórtica severa"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Uso solo si el beneficio supera el riesgo; preferir nifedipino o metildopa en preeclampsia."
    },
    "criticalInteractions": [
      {
        "drug": "Simvastatina",
        "severity": "Alta",
        "clinicalEffect": "Amlodipino inhibe el CYP3A4 aumentando los niveles plasmáticos de simvastatina con riesgo de miopatía.",
        "recommendation": "No superar 20 mg/día de simvastatina si se coadministra con amlodipino."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Edema maleolar bilateral (hinchazón de tobillos por vasodilatación precapilar, no responde a diuréticos)."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Rubor facial (flushing), palpitaciones reflejas, cefalea."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Explicar al paciente que la hinchazón en los tobillos es un efecto adverso vasodilatador muy común y que debe consultar a su médico antes de alarmarse.",
      "Recomendar elevar las piernas en reposo."
    ],
    "summaryPearl": "Muy eficaz para bajar la presión, pero causa hinchazón de tobillos (edema maleolar) en 1 de cada 10 pacientes por vasodilatación."
  },
  {
    "id": "hidroclorotiazida",
    "dci": "Hidroclorotiazida",
    "tradeNamesChile": [
      "Hidroron",
      "Hidroclorotiazida Bioequivalente",
      "Drenural"
    ],
    "atcCode": "C03AA03",
    "pharmacologicalClass": "Diuréticos tiazídicos",
    "ispRegistration": "F-11220/16",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Canasta GES HTA.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Hipertensión arterial esencial (frecuentemente combinada con Enalapril o Losartán)",
      "Edema asociado a insuficiencia cardíaca leve"
    ],
    "posologyAdult": "12.5 mg a 25 mg una vez al día por la mañana (máximo 50 mg/día).",
    "posologyPediatric": "1 a 2 mg/kg/día en 1 o 2 tomas.",
    "contraindications": [
      "Anuria y fallo renal severo",
      "Hipopotasemia o hiponatremia refractaria",
      "Gota activa (hiperuricemia)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "No es de primera línea en hipertensión gestacional."
    },
    "criticalInteractions": [
      {
        "drug": "Digoxina",
        "severity": "Alta",
        "clinicalEffect": "La hipopotasemia inducida por tiazidas potencia dramáticamente la toxicidad digitálica arriesgando arritmias ventriculares letales.",
        "recommendation": "Monitorear potasio sérico y electrocardiograma."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Aumento de la diuresis las primeras semanas, hipopotasemia, hiponatremia."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Hiperuricemia (puede gatillar crisis de gota), hiperglicemia leve."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Recomendar tomar la dosis en la mañana junto con el desayuno para evitar que el aumento de micción interrumpa el sueño nocturno.",
      "Recordar mantener una adecuada hidratación con agua."
    ],
    "summaryPearl": "Diurético de base en hipertensión; tómelo siempre por la mañana para no levantarse al baño durante la noche."
  },
  {
    "id": "furosemida",
    "dci": "Furosemida",
    "tradeNamesChile": [
      "Lasix",
      "Furosemida Bioequivalente"
    ],
    "atcCode": "C03CA01",
    "pharmacologicalClass": "Diuréticos de asa de alto techo",
    "ispRegistration": "F-10990/16",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Fármaco de urgencia y canasta GES Insuficiencia Cardíaca.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Edema pulmonar agudo y descompensación de insuficiencia cardíaca congestiva",
      "Edema por síndrome nefrótico o cirrosis hepática",
      "Crisis hipertensiva con retención hidrosalina"
    ],
    "posologyAdult": "20 mg a 40 mg una o dos veces al día vía oral (dosis hospitalaria hasta 80-160 mg IV según balance hídrico).",
    "posologyPediatric": "1 a 2 mg/kg/dosis.",
    "contraindications": [
      "Hipovolemia con deshidratación severa",
      "Anuria que no responde a dosis de prueba",
      "Hipopotasemia e hiponatremia severas"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Usar con extrema cautela; puede disminuir la perfusión placentaria."
    },
    "criticalInteractions": [
      {
        "drug": "Gentamicina / Aminoglucósidos",
        "severity": "Alta",
        "clinicalEffect": "Ototoxicidad y nefrotoxicidad sinérgicas; riesgo de sordera permanente.",
        "recommendation": "Evitar la asociación o monitorear función auditiva y renal."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Poliuria masiva inmediata, depleción de volumen, hipotensión ortostática."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Hipokalemia, hipomagnesemia, calambres musculares nocturnos."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la luz",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Advertir al paciente sobre el efecto diurético potente que comienza a los 30-60 minutos de la toma.",
      "Si el médico prescribió sales de potasio (Slow-K) acompañantes, recordar que no deben suspenderse para evitar calambres y arritmias."
    ],
    "summaryPearl": "Diurético de asa de máxima potencia; actúa rápido y obliga a vigilar el potasio para evitar arritmias y calambres."
  },
  {
    "id": "atenolol",
    "dci": "Atenolol",
    "tradeNamesChile": [
      "Atenolol Bioequivalente",
      "Tenormin",
      "Plenacor"
    ],
    "atcCode": "C07AB03",
    "pharmacologicalClass": "Betabloqueadores cardioselectivos (Beta-1)",
    "ispRegistration": "F-11490/17",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Canasta GES HTA.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Hipertensión arterial",
      "Angina de pecho crónica estable",
      "Arritmias cardíacas supraventriculares"
    ],
    "posologyAdult": "50 mg a 100 mg una vez al día vía oral.",
    "posologyPediatric": "0.5 a 1 mg/kg/día.",
    "contraindications": [
      "Bradicardia severa (<50 lpm)",
      "Bloqueo AV de 2° o 3° grado",
      "Shock cardiogénico y asma severo"
    ],
    "pregnancyLactation": {
      "fdaCategory": "D",
      "summary": "Asociado a retraso del crecimiento intrauterino y bradicardia neonatal."
    },
    "criticalInteractions": [
      {
        "drug": "Verapamilo / Diltiazem",
        "severity": "Alta",
        "clinicalEffect": "Efecto inotrópico y dromotrópico negativo aditivo; colapso hemodinámico, bradicardia extrema y paro sinusal.",
        "recommendation": "Combinación contraindicada sin monitoreo en UCI."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Bradicardia, extremidades frías, fatiga muscular, disfunción eréctil."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Instruir al paciente que NUNCA debe suspender bruscamente el betabloqueador (riesgo de efecto rebote con taquicardia severa o infarto).",
      "Controlar la frecuencia cardíaca antes de dispensar."
    ],
    "summaryPearl": "Baja la frecuencia cardíaca y la presión; jamás debe suspenderse de golpe para no provocar taquicardia refleja o angina de rebote."
  },
  {
    "id": "carvedilol",
    "dci": "Carvedilol",
    "tradeNamesChile": [
      "Dilatrend",
      "Carvedilol Bioequivalente",
      "Dualten"
    ],
    "atcCode": "C07AG02",
    "pharmacologicalClass": "Betabloqueadores vasodilatadores (Beta-1, Beta-2 y Alfa-1)",
    "ispRegistration": "F-13410/18",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Pilar GES Insuficiencia Cardíaca.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Insuficiencia cardíaca crónica estable con disfunción sistólica (disminuye mortalidad)",
      "Hipertensión arterial"
    ],
    "posologyAdult": "3.125 mg cada 12 horas con las comidas, titulando gradualmente cada 2 semanas a 6.25 mg, 12.5 mg hasta 25 mg c/12h según tolerancia.",
    "posologyPediatric": "Bajo protocolo estricto de cardiología infantil.",
    "contraindications": [
      "Insuficiencia cardíaca descompensada en fase aguda",
      "Asma bronquial o EPOC con broncoespasmo severo",
      "Bloqueo AV avanzado"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Uso reservado."
    },
    "criticalInteractions": [
      {
        "drug": "Insulina / Antidiabéticos orales",
        "severity": "Moderada",
        "clinicalEffect": "Enmascara los síntomas adrenérgicos de alarma de la hipoglicemia (taquicardia, temblores; la sudoración persiste).",
        "recommendation": "Educar al paciente diabético sobre la sudoración profusa como signo cardinal."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Mareos, astenia, bradicardia, hipotensión postural al inicio de la titulación."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la luz",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Tomar siempre junto con alimentos para enlentecer la absorción y disminuir el riesgo de mareos por baja súbita de presión.",
      "Explicar que la titulación es muy lenta por semanas para que el corazón se adapte favorablemente."
    ],
    "summaryPearl": "Medicamento estrella que reduce la mortalidad en insuficiencia cardíaca; se inicia con dosis mínimas y se toma con comida."
  },
  {
    "id": "atorvastatina",
    "dci": "Atorvastatina Cálcica",
    "tradeNamesChile": [
      "Lipitor",
      "Liponorm",
      "Atorvastatina Bioequivalente",
      "Torvalipin"
    ],
    "atcCode": "C10AA05",
    "pharmacologicalClass": "Inhibidores de la HMG-CoA Reductasa (Estatinas)",
    "ispRegistration": "F-13290/18",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Pilar fundamental de la canasta GES de Hipertensión, Diabetes y Prevención Secundaria Cardiovascular.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Hipercolesterolemia primaria y dislipidemia mixta",
      "Prevención primaria y secundaria de infarto agudo al miocardio y accidente cerebrovascular en pacientes de alto riesgo"
    ],
    "posologyAdult": "10 mg a 20 mg una vez al día; en pacientes de muy alto riesgo cardiovascular titular a 40 mg u 80 mg al día por la noche.",
    "posologyPediatric": "10 mg/día en mayores de 10 años con hipercolesterolemia familiar heterocigota.",
    "contraindications": [
      "Hepatopatía activa o elevación persistente e inexplicable de transaminasas >3 veces el valor normal",
      "Embarazo y lactancia"
    ],
    "pregnancyLactation": {
      "fdaCategory": "X",
      "summary": "CONTRAINDICACIÓN ABSOLUTA: El colesterol es indispensable para la embriogénesis y desarrollo del SNC fetal; se han reportado anomalías congénitas severas."
    },
    "criticalInteractions": [
      {
        "drug": "Gemfibrozilo / Fibratos",
        "severity": "Alta",
        "clinicalEffect": "Inhibición de la glucuronidación de la estatina provocando elevación masiva de sus niveles plasmáticos con riesgo extremo de rabdomiólisis e insuficiencia renal aguda.",
        "recommendation": "Evitar la asociación de atorvastatina con gemfibrozilo; si se requiere tratar triglicéridos usar fenofibrato con monitoreo estricto de CK."
      },
      {
        "drug": "Claritromicina / Azoles",
        "severity": "Alta",
        "clinicalEffect": "Aumento de 5 a 10 veces de las concentraciones de atorvastatina por inhibición del CYP3A4.",
        "recommendation": "Suspender temporalmente la estatina durante la terapia antibiótica."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Mialgias leves, artralgias, dolor en extremidades, dispepsia, elevación asintomática de transaminasas."
      },
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Miopatía con elevación de Creatina Kinasa (CK >10 veces)."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Rabdomiólisis aguda con mioglobinuria y daño tubular renal agudo."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Advertir al usuario que si presenta dolores musculares inexplicables, debilidad o nota su orina oscura (color té cargado), debe suspender el fármaco y consultar a su médico de inmediato.",
      "Recomendar tomar preferentemente por la noche, coincidiendo con el pico de síntesis hepática de colesterol."
    ],
    "summaryPearl": "El hipolipemiante más recetado en Chile; tómelo por la noche y consulte si siente dolores musculares o nota orina oscura."
  },
  {
    "id": "rosuvastatina",
    "dci": "Rosuvastatina Cálcica",
    "tradeNamesChile": [
      "Crestor",
      "Rosuvastatina Bioequivalente",
      "Rovartal"
    ],
    "atcCode": "C10AA07",
    "pharmacologicalClass": "Inhibidores de la HMG-CoA Reductasa (Estatinas de alta potencia)",
    "ispRegistration": "F-15890/20",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": false,
    "therapeuticIndications": [
      "Hipercolesterolemia severa refractaria",
      "Prevención de eventos aterotrombóticos en pacientes coronarios"
    ],
    "posologyAdult": "10 mg a 20 mg una vez al día (dosis máxima 40 mg/día reservada para hipercolesterolemia familiar severa bajo control de especialista).",
    "posologyPediatric": "5 a 10 mg/día en mayores de 10 años.",
    "contraindications": [
      "Hepatopatía activa",
      "Embarazo y lactancia (Categoría X)",
      "Miastenia gravis o miopatía activa"
    ],
    "pregnancyLactation": {
      "fdaCategory": "X",
      "summary": "Contraindicación absoluta."
    },
    "criticalInteractions": [
      {
        "drug": "Ciclosporina",
        "severity": "Alta",
        "clinicalEffect": "Aumento de 7 veces en la exposición a rosuvastatina.",
        "recommendation": "Dosis máxima de rosuvastatina: 5 mg/día en trasplantados con ciclosporina."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Mialgias, cefalea, astenia, proteinuria tubular transitoria a dosis de 40 mg."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Estatina hidrofílica más potente que atorvastatina con menor dependencia del CYP3A4.",
      "Tomar a cualquier hora del día pero con regularidad."
    ],
    "summaryPearl": "La estatina más potente para reducir el colesterol LDL; no se metaboliza mayormente por el CYP3A4, reduciendo ciertas interacciones."
  },
  {
    "id": "acido-acetilsalicilico",
    "dci": "Ácido Acetilsalicílico (Aspirina Cardio 100 mg)",
    "tradeNamesChile": [
      "Aspirina 100",
      "Cardioaspirina",
      "Ecotrin 81/100 mg",
      "Ácido Acetilsalicílico Bioequivalente"
    ],
    "atcCode": "B01AC06",
    "pharmacologicalClass": "Antiagregantes plaquetarios (Inhibidor irreversible de la COX-1 plaquetaria)",
    "ispRegistration": "F-10110/16",
    "saleCondition": "Venta Directa (VD)",
    "regulatoryLegalBasis": "D.S. N° 466. Dosis de 100 mg con recubrimiento entérico ampliamente dispensada en Canasta GES Cardiovascular.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Prevención secundaria tras infarto agudo al miocardio o ACV isquémico",
      "Pacientes con prótesis valvulares mecánicas o stent coronario",
      "Prevención de preeclampsia en embarazadas de alto riesgo"
    ],
    "posologyAdult": "100 mg una vez al día vía oral con abundante agua tras el almuerzo.",
    "posologyPediatric": "Contraindicado en niños y adolescentes con infecciones virales febriles (gripe o varicela) por riesgo de Síndrome de Reye.",
    "contraindications": [
      "Úlcera gastroduodenal activa o hemorragia digestiva reciente",
      "Diátesis hemorrágica",
      "Asma inducida por aspirina / Triada de Samter",
      "Tercer trimestre de embarazo a dosis plenas"
    ],
    "pregnancyLactation": {
      "fdaCategory": "D",
      "summary": "Dosis cardioprotectoras bajas (100 mg) se usan de forma protocolizada bajo indicación obstétrica para prevenir preeclampsia; dosis analgésicas plenas (>500 mg) están contraindicadas en el 3° trimestre."
    },
    "criticalInteractions": [
      {
        "drug": "Ibuprofeno",
        "severity": "Alta",
        "clinicalEffect": "Ibuprofeno bloquea el acceso de la aspirina al sitio activo de la COX-1 en las plaquetas, eliminando la cardioprotección antiagregante.",
        "recommendation": "Tomar la aspirina 2 horas antes de cualquier AINE o preferir paracetamol."
      },
      {
        "drug": "Anticoagulantes orales (Acenocumarol / Warfarina)",
        "severity": "Alta",
        "clinicalEffect": "Riesgo sinérgico extremo de hemorragia digestiva o intracraneana.",
        "recommendation": "Uso concomitante solo bajo indicación de cardiología."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Dispepsia, microhemorragias gástricas asintomáticas, hematomas ante golpes leves."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Hemorragia digestiva masiva y Síndrome de Reye en pediatría (esteatosis hepática aguda y encefalopatía)."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C en lugar seco (se hidroliza a ácido acético y salicílico con olor a vinagre si hay humedad)",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147. Si el frasco huele fuertemente a vinagre, los comprimidos se han degradado."
    },
    "tensDispensingRole": [
      "Verificar que los comprimidos tengan recubrimiento entérico y educar para que se traguen enteros sin masticar ni triturar.",
      "Recordar que no debe darse a niños con cuadros virales o peste cristal (varicela) por el grave Síndrome de Reye."
    ],
    "summaryPearl": "Dosis diaria de 100 mg para prevenir infartos; si los comprimidos huelen a vinagre están degradados y deben desecharse."
  },
  {
    "id": "metformina",
    "dci": "Metformina Clorhidrato",
    "tradeNamesChile": [
      "Glucophage",
      "Dimefor",
      "Hipoglucin",
      "Metformina Bioequivalente",
      "Glicenex"
    ],
    "atcCode": "A10BA02",
    "pharmacologicalClass": "Biguanidas (Antihiperglicemiante sensibilizador de insulina)",
    "ispRegistration": "F-11880/17",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Fármaco de primera línea de la Canasta GES de Diabetes Mellitus Tipo 2 y FOFAR.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Tratamiento de primera línea de la Diabetes Mellitus Tipo 2 en adultos y niños mayores de 10 años",
      "Resistencia a la insulina y Síndrome de Ovario Poliquístico (SOP)"
    ],
    "posologyAdult": "500 mg a 850 mg dos o tres veces al día con o después de las comidas principales (dosis máxima 2550 mg/día; formulaciones XR una vez al día con la cena).",
    "posologyPediatric": "500 mg una vez al día en mayores de 10 años, titulando hasta 2000 mg/día.",
    "contraindications": [
      "Insuficiencia renal moderada-severa (TFG <30 ml/min por riesgo de acidosis láctica)",
      "Insuficiencia cardíaca descompensada o shock séptico",
      "Uso de medios de contraste yodados radiológicos (suspender 48h antes)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Segura en el embarazo y ampliamente utilizada en diabetes gestacional y SOP bajo supervisión médica."
    },
    "criticalInteractions": [
      {
        "drug": "Medios de contraste yodados IV para TAC",
        "severity": "Alta",
        "clinicalEffect": "Nefropatía aguda por contraste que precipita la acumulación masiva de metformina y causa Acidosis Láctica con mortalidad del 50%.",
        "recommendation": "Suspender la metformina 48 horas antes y reanudar 48 horas después del examen tras confirmar función renal normal."
      },
      {
        "drug": "Alcohol etílico agudo o crónico",
        "severity": "Alta",
        "clinicalEffect": "Inhibición de la gluconeogénesis hepática con acidosis láctica e hipoglicemia severa.",
        "recommendation": "Prohibir consumo excesivo de alcohol."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Trastornos gastrointestinales iniciales: diarrea acuosa, náuseas, flatulencia, dolor cólico y sabor metálico (mejoran tras 2 semanas)."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Déficit de vitamina B12 en uso prolongado de más de 3 a 5 años."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Acidosis láctica: somnolencia, respiración de Kussmaul, dolor abdominal intenso, hipotermia y colapso."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Recomendar enfáticamente consumir siempre junto con la comida principal o inmediatamente después para atenuar la diarrea y gases iniciales.",
      "Si se dispensa formulación de liberación prolongada (XR o LP), instruir que debe tragarse entera y que es normal encontrar la matriz inerte del comprimido en las heces.",
      "Aclarar que no causa hipoglicemia cuando se usa en monoterapia."
    ],
    "summaryPearl": "El fármaco N° 1 para la diabetes; no causa hipoglicemia por sí solo, pero debe tomarse con las comidas para evitar la diarrea inicial."
  },
  {
    "id": "glibenclamida",
    "dci": "Glibenclamida",
    "tradeNamesChile": [
      "Euglucon",
      "Daonil",
      "Glibenclamida Bioequivalente"
    ],
    "atcCode": "A10BB01",
    "pharmacologicalClass": "Sulfonilureas de 2ª generación (Secretagogo de insulina)",
    "ispRegistration": "F-10340/16",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Canasta GES Diabetes Tipo 2.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Diabetes Mellitus Tipo 2 no controlada adecuadamente con dieta y metformina"
    ],
    "posologyAdult": "2.5 mg a 5 mg una vez al día 15 a 30 minutos antes del desayuno (dosis máxima 15 mg/día en 2 tomas).",
    "posologyPediatric": "Contraindicado en pediatría.",
    "contraindications": [
      "Diabetes Mellitus Tipo 1 y cetoacidosis diabética",
      "Insuficiencia renal o hepática severa",
      "Adultos mayores frágiles (alto riesgo de hipoglicemia prolongada y caídas)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Contraindicada en el embarazo (cruza la placenta causando hiperinsulinismo e hipoglicemia neonatal severa)."
    },
    "criticalInteractions": [
      {
        "drug": "Fluconazol / Miconazol / Cotrimoxazol",
        "severity": "Alta",
        "clinicalEffect": "Inhibición potente del metabolismo de glibenclamida provocando hipoglicemias profundas y coma hipoglicémico prolongado.",
        "recommendation": "Evitar la combinación o reducir drásticamente la dosis."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Hipoglicemia sintomática (sudoración fría, temblor, taquicardia, hambre voraz, confusión)."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Aumento progresivo de peso corporal."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Instruir que debe tomarse estrictamente 20 a 30 minutos antes de comer alimento; NUNCA tomarla si el paciente va a saltarse una comida.",
      "Educar al paciente y familiares para que lleven siempre 3 terrones de azúcar o caramelos ante síntomas de hipoglicemia."
    ],
    "summaryPearl": "Secretagogo potente: obliga al páncreas a liberar insulina; nunca debe tomarse si el paciente no va a comer de inmediato por riesgo de hipoglicemia severa."
  },
  {
    "id": "empagliflozina",
    "dci": "Empagliflozina",
    "tradeNamesChile": [
      "Jardiance",
      "Jardiance Duo (con Metformina)"
    ],
    "atcCode": "A10BK03",
    "pharmacologicalClass": "Inhibidores del cotransportador Sodio-Glucosa tipo 2 (iSGLT2)",
    "ispRegistration": "F-19010/22",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Guías Clínicas GES Diabetes / Insuficiencia Cardíaca.",
    "isBioequivalent": false,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Diabetes Mellitus Tipo 2 con enfermedad cardiovascular establecida",
      "Insuficiencia cardíaca con fracción de eyección reducida o preservada (reduce hospitalización y muerte)",
      "Enfermedad renal crónica con proteinuria"
    ],
    "posologyAdult": "10 mg a 25 mg una vez al día por la mañana con o sin alimentos.",
    "posologyPediatric": "No indicado en menores de 18 años.",
    "contraindications": [
      "Insuficiencia renal terminal en diálisis",
      "Cetoacidosis diabética"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Contraindicada en el 2° y 3° trimestre del embarazo."
    },
    "criticalInteractions": [
      {
        "drug": "Diuréticos de asa (Furosemida)",
        "severity": "Moderada",
        "clinicalEffect": "Efecto diurético y natriurético aditivo con riesgo de deshidratación e hipotensión ortostática.",
        "recommendation": "Ajustar la dosis del diurético si es necesario."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Micosis genitales (candidiasis vulvovaginal o balanitis) por presencia de glucosuria masiva."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Poliuria, aumento de la sed, infecciones urinarias leves."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Cetoacidosis diabética euglicémica (glucemia <250 mg/dl con cetosis severa) y fascitis necrotizante del periné (Gangrena de Fournier)."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Educar sobre la higiene íntima cuidadosa tras orinar para prevenir hongos genitales por el azúcar en la orina.",
      "Recomendar mantener una hidratación abundante durante el día."
    ],
    "summaryPearl": "Elimina el exceso de azúcar por la orina y protege el corazón y riñones; requiere extremar la higiene genital para prevenir micosis."
  },
  {
    "id": "sitagliptina",
    "dci": "Sitagliptina Fosfato",
    "tradeNamesChile": [
      "Januvia",
      "Janumet (con Metformina)",
      "Sitagliptina Bioequivalente"
    ],
    "atcCode": "A10BH01",
    "pharmacologicalClass": "Inhibidores de la Dipeptidil Peptidasa-4 (iDPP-4 / Gliptinas)",
    "ispRegistration": "F-17210/21",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Guías Clínicas Diabetes.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Tratamiento de la Diabetes Mellitus Tipo 2 combinada con metformina o en monoterapia cuando la metformina no se tolera"
    ],
    "posologyAdult": "100 mg una vez al día vía oral con o sin alimentos (ajustar a 50 mg o 25 mg en insuficiencia renal moderada o severa).",
    "posologyPediatric": "No recomendado en menores de 18 años.",
    "contraindications": [
      "Hipersensibilidad a gliptinas",
      "Antecedente de pancreatitis aguda por iDPP-4"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Preferir insulina durante la gestación."
    },
    "criticalInteractions": [
      {
        "drug": "Digoxina",
        "severity": "Leve",
        "clinicalEffect": "Ligero aumento del AUC de digoxina.",
        "recommendation": "Monitorear niveles en pacientes de riesgo."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Cefalea, nasofaringitis, artralgias leves."
      },
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Pancreatitis aguda dolorosa."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Destacar que tiene efecto neutro en el peso y mínimo riesgo de hipoglicemia.",
      "Tomar una vez al día con o sin comida."
    ],
    "summaryPearl": "Fármaco inteligente que estimula la insulina solo cuando la glucosa sube tras las comidas, sin provocar hipoglicemias ni aumento de peso."
  },
  {
    "id": "levotiroxina",
    "dci": "Levotiroxina Sódica (T4)",
    "tradeNamesChile": [
      "Eutirox",
      "Levotiroxina Bioequivalente",
      "Bagotirox"
    ],
    "atcCode": "H03AA01",
    "pharmacologicalClass": "Hormonas tiroideas",
    "ispRegistration": "F-11320/16",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Canasta GES Hipotiroidismo en personas de 15 años y más.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Hipotiroidismo primario y secundario (congénito o adquirido)",
      "Terapia supresora en bocio eutiroideo y carcinoma tiroideo"
    ],
    "posologyAdult": "Dosis individualizada según nivel de TSH (ej. 25 a 150 mcg una vez al día en ayunas estrictas).",
    "posologyPediatric": "10 a 15 mcg/kg/día en hipotiroidismo congénito bajo endocrinología.",
    "contraindications": [
      "Tirotoxicosis no tratada",
      "Infarto agudo al miocardio reciente",
      "Insuficiencia suprarrenal no corregida"
    ],
    "pregnancyLactation": {
      "fdaCategory": "A",
      "summary": "Fármaco de categoría A indispensable en el embarazo; los requerimientos aumentan habitualmente un 25-50% durante la gestación para asegurar el desarrollo neurocognitivo fetal."
    },
    "criticalInteractions": [
      {
        "drug": "Calcio / Sulfato Ferroso / Antiácidos con Aluminio / Café y Soya",
        "severity": "Alta",
        "clinicalEffect": "Fijación química en el tubo digestivo que bloquea drásticamente la absorción de levotiroxina provocando descompensación del hipotiroidismo.",
        "recommendation": "Separar la levotiroxina al menos 4 horas de suplementos de calcio o hierro."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Excelente tolerancia si la dosis de TSH está bien ajustada."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Signos de sobredosis / hipertiroidismo iatrogénico: palpitaciones, taquicardia, insomnio, temblor fino, sudoración y pérdida de masa ósea."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la luz y humedad",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147. Muy sensible a la humedad y el calor."
    },
    "tensDispensingRole": [
      "Regla de oro de dispensación: Debe tomarse en ayunas estricta con agua pura, al menos 30 a 60 minutos antes del desayuno o café.",
      "Jamás tomarla junto con el sulfato ferroso ni el calcio (separar por 4 horas).",
      "No cambiar de marca sin control médico por estrecho margen terapéutico."
    ],
    "summaryPearl": "Se toma en ayunas con agua sola 30 a 60 minutos antes del desayuno; el café, el calcio y el hierro anulan totalmente su absorción."
  },
  {
    "id": "insulina-nph",
    "dci": "Insulina Humana NPH (Isófana)",
    "tradeNamesChile": [
      "Humulin N",
      "Insulatard",
      "Bioin NPH"
    ],
    "atcCode": "A10AC01",
    "pharmacologicalClass": "Insulinas de acción intermedia (Suspensión turbia con protamina)",
    "ispRegistration": "F-10770/16",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Pilar GES Diabetes Tipo 1 y 2. Conservación de cadena de frío bajo Normas Técnicas N° 147 y N° 208 MINSAL/ISP (Por verificar condiciones particulares en folleto ISP vigente del producto).",
    "isBioequivalent": false,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Diabetes Mellitus Tipo 1 y Tipo 2 que requieren insulinoterapia según indicación médica y folleto ISP del producto",
      "Diabetes gestacional cuando está indicado tratamiento con insulina"
    ],
    "posologyAdult": "Dosis individualizada en Unidades Internacionales (UI) exclusivamente por vía SUBCUTÁNEA según esquema médico y presentación (vial o pluma; Por verificar según folleto ISP vigente del producto).",
    "posologyPediatric": "Ajustada por especialista según esquema clínico y folleto ISP del producto.",
    "contraindications": [
      "Episodio agudo de hipoglicemia en curso",
      "Hipersensibilidad al principio activo, protamina o excipientes del producto",
      "Vía intravenosa: las suspensiones NPH son de uso exclusivamente subcutáneo y NO deben administrarse por vía intravenosa"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Insulina humana ampliamente utilizada durante el embarazo bajo indicación y control médico (Por verificar folleto ISP del producto específico)."
    },
    "criticalInteractions": [
      {
        "drug": "Betabloqueadores no selectivos (Propranolol, Carvedilol)",
        "severity": "Alta",
        "clinicalEffect": "Pueden enmascarar los signos autonómicos de la hipoglicemia (taquicardia, temblores) y dificultar su reconocimiento oportuno.",
        "recommendation": "Instruir al paciente sobre signos de hipoglicemia no adrenérgicos (como sudoración) y monitoreo glicémico."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Hipoglicemia sintomática si no se coordinan dosis, comidas y actividad física."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Lipodistrofia en el sitio de punción por no rotar los puntos de inyección."
      }
    ],
    "storageConditions": {
      "temperature": "Envase sin abrir: 2°C a 8°C (NO congelar; si se congela, no usar). Envase en uso (vial o pluma): duración tras apertura, temperatura máxima y si debe o no refrigerarse dependen del producto y presentación: Por verificar según folleto ISP vigente.",
      "isColdChain": true,
      "lightProtection": true,
      "ispStandardNote": "Normas Técnicas N° 147 y N° 208 MINSAL/ISP. En traslado, mantener la temperatura especificada por el producto y evitar la congelación; no recomendar métodos ni acumuladores congelados sin acondicionar que puedan congelar la insulina."
    },
    "tensDispensingRole": [
      "Orientar a mantener durante el traslado el rango térmico especificado por el producto evitando estrictamente la congelación (<0°C); no recomendar hielo ni geles congelados en contacto directo o sin acondicionar que puedan congelar la insulina.",
      "Instruir al paciente que nunca debe guardar la insulina en el congelador ni en la puerta del refrigerador; si se congela o expone a calor extremo, no utilizar.",
      "Verificar en el folleto ISP vigente del producto y presentación (vial o pluma) el plazo y temperatura máxima tras abrir (Por verificar según especialidad), y explicar que la suspensión NPH debe homogeneizarse suavemente según instructivo del dispositivo/vial."
    ],
    "summaryPearl": "Cadena de frío sin abrir (2°C a 8°C; NO congelar). Uso exclusivamente subcutáneo; NO administrar IV. Aspecto lechoso que debe homogeneizarse suavemente; vigencia y conservación tras abrir dependen del producto y presentación (Por verificar según folleto ISP).",
    "clinicalReferenceSources": [
      {
        "name": "ISP Chile — Portal oficial y recomendaciones sobre conservación de insulina (no congelar)",
        "url": "https://www.ispch.gob.cl/",
        "consultedAt": "2026-12-07"
      },
      {
        "name": "MINSAL / BCN — Norma Técnica N° 208 (Almacenamiento y Transporte de Productos Refrigerados y Congelados)",
        "url": "https://www.bcn.cl/leychile/navegar?idNorma=1137021",
        "consultedAt": "2026-12-07"
      },
      {
        "name": "EMA — EPAR referencial Insulatard (insulina humana isófana NPH)",
        "url": "https://www.ema.europa.eu/en/medicines/human/EPAR/insulatard",
        "consultedAt": "2026-12-07"
      }
    ]
  },
  {
    "id": "insulina-cristalina",
    "dci": "Insulina Humana Cristalina (Regular / Rápida)",
    "tradeNamesChile": [
      "Humulin R",
      "Actrapid",
      "Bioin R"
    ],
    "atcCode": "A10AB01",
    "pharmacologicalClass": "Insulinas de acción rápida (Solución transparente)",
    "ispRegistration": "F-10771/16",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. GES Diabetes / Urgencias y Normas Técnicas N° 147 y N° 208 MINSAL/ISP (Por verificar condiciones particulares en folleto ISP vigente).",
    "isBioequivalent": false,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Tratamiento de la cetoacidosis diabética y estado hiperosmolar según protocolo clínico y folleto autorizado de la especialidad",
      "Control glucémico en Diabetes Mellitus (incluyendo uso prandial según indicación médica)"
    ],
    "posologyAdult": "Dosis individualizada por vía subcutánea (confirmar horario respecto de las comidas en prescripción y folleto ISP: Por verificar) o vía intravenosa administrada exclusivamente por profesionales de la salud en contexto clínico cuando la presentación autorizada lo contemple (Por verificar según especialidad).",
    "posologyPediatric": "Individualizada según indicación médica y folleto ISP del producto.",
    "contraindications": [
      "Hipoglicemia activa",
      "Hipersensibilidad al principio activo o excipientes"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Insulina humana utilizable en el embarazo bajo indicación y supervisión médica (Por verificar folleto ISP del producto específico)."
    },
    "criticalInteractions": [
      {
        "drug": "Alcohol",
        "severity": "Alta",
        "clinicalEffect": "Puede potenciar el efecto hipoglucemiante y dificultar la detección o recuperación de hipoglicemia.",
        "recommendation": "Advertir sobre el riesgo de hipoglicemia y orientar a evitar el consumo de alcohol o consultar con el equipo tratante."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Hipoglicemia (el inicio y duración dependen de la vía y presentación)."
      }
    ],
    "storageConditions": {
      "temperature": "Envase sin abrir: 2°C a 8°C (NO congelar; si se congela, no usar). Envase en uso (vial, cartucho o pluma): plazo máximo y temperatura permitida tras abrir dependen del producto y presentación: Por verificar según folleto ISP vigente.",
      "isColdChain": true,
      "lightProtection": true,
      "ispStandardNote": "Normas Técnicas N° 147 y N° 208 MINSAL/ISP. En traslado, mantener la temperatura indicada por el producto evitando congelación; no recomendar métodos que puedan congelar la insulina."
    },
    "tensDispensingRole": [
      "Diferenciar visualmente: La insulina humana regular es una solución transparente; si se observa turbia, con partículas o se sospecha congelación, no utilizar y consultar en farmacia.",
      "Diferenciar envase y rotulado respecto de la NPH (suspensión turbia) y confirmar en el folleto ISP vigente del producto la vía autorizada, horario respecto de las comidas y conservación tras apertura (Por verificar según especialidad; recordar que la vía IV en clínica corresponde a presentaciones autorizadas y profesionales de la salud, sin ser la única insulina usada IV en protocolos hospitalarios)."
    ],
    "summaryPearl": "Insulina humana regular transparente de acción rápida. Vía SC y, en presentaciones/entornos clínicos autorizados, vía IV por profesionales de la salud. Conservación tras abrir y horario exacto: Por verificar según folleto ISP.",
    "clinicalReferenceSources": [
      {
        "name": "ISP Chile — Portal oficial y recomendaciones sobre conservación de insulina (no congelar)",
        "url": "https://www.ispch.gob.cl/",
        "consultedAt": "2026-12-07"
      },
      {
        "name": "MINSAL / BCN — Norma Técnica N° 208 (Almacenamiento y Transporte de Productos Refrigerados y Congelados)",
        "url": "https://www.bcn.cl/leychile/navegar?idNorma=1137021",
        "consultedAt": "2026-12-07"
      },
      {
        "name": "EMA — EPAR referencial Actrapid (insulina humana soluble / regular)",
        "url": "https://www.ema.europa.eu/en/medicines/human/EPAR/actrapid",
        "consultedAt": "2026-12-07"
      }
    ]
  },
  {
    "id": "insulina-glargina",
    "dci": "Insulina Glargina",
    "tradeNamesChile": [
      "Lantus",
      "Basaglar",
      "Toujeo"
    ],
    "atcCode": "A10AE04",
    "pharmacologicalClass": "Análogo de insulina humana de acción prolongada (basal)",
    "ispRegistration": "F-15220/19",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. GES Diabetes y Normas Técnicas N° 147 y N° 208 MINSAL/ISP (Por verificar condiciones particulares en folleto ISP vigente del producto).",
    "isBioequivalent": false,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Tratamiento basal de la Diabetes Mellitus en adultos y población pediátrica autorizada según edad mínima, concentración (ej. 100 UI/mL vs 300 UI/mL) y folleto ISP del producto específico (Por verificar)"
    ],
    "posologyAdult": "Una inyección subcutánea diaria a la misma hora del día según prescripción médica y concentración/dispositivo específico (no extrapolar dosis entre presentaciones como 100 UI/mL y 300 UI/mL; Por verificar según folleto ISP).",
    "posologyPediatric": "En población pediátrica autorizada según folleto ISP del producto específico (Por verificar).",
    "contraindications": [
      "Hipoglicemia activa",
      "Hipersensibilidad a la insulina glargina o sus excipientes",
      "NO administrar por vía intravenosa (riesgo de hipoglicemia grave)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Uso en el embarazo bajo indicación y supervisión médica especializada según folleto ISP del producto."
    },
    "criticalInteractions": [
      {
        "drug": "Otras insulinas o diluyentes en la misma jeringa",
        "severity": "Alta",
        "clinicalEffect": "Mezclar o diluir insulina glargina con otras insulinas o soluciones puede alterar su perfil de acción y provocar precipitación o variabilidad impredecible de respuesta.",
        "recommendation": "NO mezclar ni diluir en la misma jeringa con ninguna otra insulina ni solución."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Hipoglicemia y reacciones en el sitio de inyección (dolor, enrojecimiento o lipodistrofia si no se rotan los sitios)."
      }
    ],
    "storageConditions": {
      "temperature": "Envase sin abrir: 2°C a 8°C (NO congelar; si se congela, no usar). Envase en uso (vial o pluma, diferenciando concentraciones como 100 UI/mL y 300 UI/mL): plazo máximo, temperatura límite y si se conserva fuera del refrigerador dependen del producto y presentación: Por verificar según folleto ISP vigente.",
      "isColdChain": true,
      "lightProtection": true,
      "ispStandardNote": "Normas Técnicas N° 147 y N° 208 MINSAL/ISP. En traslado, resguardar la temperatura indicada por el producto y evitar la congelación; no recomendar métodos que puedan congelar la insulina."
    },
    "tensDispensingRole": [
      "Alerta técnica: Glargina es una solución transparente de acción prolongada de uso exclusivamente subcutáneo (nunca IV); no confundir con insulina rápida.",
      "No mezclar ni diluir con otras insulinas en la misma jeringa, y no extrapolar plazo tras apertura ni manejo entre marcas o concentraciones distintas (Por verificar en folleto ISP vigente del producto dispensado)."
    ],
    "summaryPearl": "Insulina basal de acción prolongada en solución transparente. Uso exclusivamente subcutáneo (nunca IV) y no mezclar ni diluir con otras insulinas. Conservación tras abrir depende de la marca y presentación (Por verificar según folleto ISP).",
    "clinicalReferenceSources": [
      {
        "name": "ISP Chile — Portal oficial y recomendaciones sobre conservación de insulina (no congelar)",
        "url": "https://www.ispch.gob.cl/",
        "consultedAt": "2026-12-07"
      },
      {
        "name": "MINSAL / BCN — Norma Técnica N° 208 (Almacenamiento y Transporte de Productos Refrigerados y Congelados)",
        "url": "https://www.bcn.cl/leychile/navegar?idNorma=1137021",
        "consultedAt": "2026-12-07"
      },
      {
        "name": "EMA — EPAR referencial Lantus (insulina glargina)",
        "url": "https://www.ema.europa.eu/en/medicines/human/EPAR/lantus",
        "consultedAt": "2026-12-07"
      }
    ]
  },
  {
    "id": "omeprazol",
    "dci": "Omeprazol",
    "tradeNamesChile": [
      "Losec",
      "Zomepral",
      "Gasec",
      "Omeprazol Bioequivalente"
    ],
    "atcCode": "A02BC01",
    "pharmacologicalClass": "Inhibidores de la Bomba de Protones (IBP)",
    "ispRegistration": "F-12770/17",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Presentaciones de 20 mg hasta 14 cápsulas autorizadas en Venta Directa.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Úlcera gástrica y duodenal activa",
      "Enfermedad por reflujo gastroesofágico (ERGE)",
      "Erradicación de Helicobacter pylori (terapia triple GES)",
      "Gastroprotección en usuarios crónicos de AINEs de alto riesgo"
    ],
    "posologyAdult": "20 mg a 40 mg una vez al día por la mañana en ayunas (30 a 60 minutos antes del desayuno).",
    "posologyPediatric": "0.7 a 1.4 mg/kg/día en niños con ERGE severo.",
    "contraindications": [
      "Hipersensibilidad a benzimidazoles sustituidos",
      "Coadministración con nelfinavir o atazanavir"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Seguro en el embarazo; amplia experiencia clínica sin evidencia de teratogenia."
    },
    "criticalInteractions": [
      {
        "drug": "Clopidogrel",
        "severity": "Alta",
        "clinicalEffect": "Omeprazol inhibe fuertemente el CYP2C19 impidiendo la bioactivación de clopidogrel a su metabolito antiagregante activo; riesgo elevado de trombosis del stent e infarto.",
        "recommendation": "Si se requiere gastroprotección con clopidogrel preferir Pantoprazol."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Cefalea, diarrea o constipación leve, dolor abdominal."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Uso crónico (>1 año): Déficit de vitamina B12, hipomagnesemia, mayor riesgo de fracturas osteoporóticas y diarrea por Clostridioides difficile."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la humedad",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Instruir al paciente que debe tomarse en ayunas 30 a 60 minutos antes del desayuno para que bloquee las bombas activas.",
      "Las cápsulas contienen microgránulos con recubrimiento entérico; deben tragarse enteras sin masticar ni abrir."
    ],
    "summaryPearl": "Debe tomarse en ayunas 30 minutos antes del desayuno; no masticar los gránulos para que el ácido gástrico no destruya el fármaco."
  },
  {
    "id": "esomeprazol",
    "dci": "Esomeprazol Magnésico",
    "tradeNamesChile": [
      "Nexium",
      "Esomex",
      "Esomeprazol Bioequivalente"
    ],
    "atcCode": "A02BC05",
    "pharmacologicalClass": "Inhibidores de la Bomba de Protones (S-enantiómero de omeprazol)",
    "ispRegistration": "F-14810/18",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Esofagitis erosiva por reflujo severa",
      "Síndrome de Zollinger-Ellison"
    ],
    "posologyAdult": "20 mg a 40 mg una vez al día 30 minutos antes del desayuno.",
    "posologyPediatric": "10 a 20 mg/día en mayores de 1 año.",
    "contraindications": [
      "Hipersensibilidad a IBPs"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Aceptado en embarazo."
    },
    "criticalInteractions": [
      {
        "drug": "Clopidogrel",
        "severity": "Alta",
        "clinicalEffect": "Inhibición de la activación antiagregante de clopidogrel.",
        "recommendation": "Preferir pantoprazol."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Cefalea, diarrea, meteorismo."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Mayor biodisponibilidad y control ácido más prolongado que el omeprazol clásico.",
      "Tomar en ayunas."
    ],
    "summaryPearl": "Enantiómero puro del omeprazol con mayor potencia y control del reflujo gastroesofágico severo."
  },
  {
    "id": "famotidina",
    "dci": "Famotidina",
    "tradeNamesChile": [
      "Pepcid",
      "Famotidina Bioequivalente",
      "Famopsin"
    ],
    "atcCode": "A02BA03",
    "pharmacologicalClass": "Antagonistas de los receptores H2 de histamina",
    "ispRegistration": "F-11340/16",
    "saleCondition": "Venta Directa (VD)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Acidez estomacal ocasional, gastritis aguda y úlcera péptica"
    ],
    "posologyAdult": "20 mg a 40 mg una vez al día al acostarse o cada 12 horas.",
    "posologyPediatric": "0.5 mg/kg/día.",
    "contraindications": [
      "Hipersensibilidad a antagonistas H2"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Segura en embarazo."
    },
    "criticalInteractions": [
      {
        "drug": "Azoles antifúngicos (Ketoconazol / Itraconazol)",
        "severity": "Moderada",
        "clinicalEffect": "Disminuye la absorción de fármacos dependientes de acidez gástrica.",
        "recommendation": "Separar tomas."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Cefalea, mareos, diarrea o constipación."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Alternativa rápida y segura para la acidez nocturna sin las interacciones del omeprazol con clopidogrel."
    ],
    "summaryPearl": "Excelente opción para el ardor nocturno; no interfiere con clopidogrel y actúa más rápido que el omeprazol."
  },
  {
    "id": "domperidona",
    "dci": "Domperidona",
    "tradeNamesChile": [
      "Idon",
      "Motilium",
      "Domperidona Bioequivalente"
    ],
    "atcCode": "A03FA03",
    "pharmacologicalClass": "Antieméticos y procinéticos (Antagonista periférico de la dopamina D2)",
    "ispRegistration": "F-12340/17",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Alerta de Seguridad ISP por riesgo cardiovascular en ancianos y dosis altas.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Alivio sintomático de náuseas y vómitos",
      "Reflujo gastroesofágico y gastroparesia diabética"
    ],
    "posologyAdult": "10 mg hasta 3 veces al día antes de las comidas (dosis máxima 30 mg/día por máximo 7 días).",
    "posologyPediatric": "0.25 mg/kg por toma hasta 3 veces al día bajo indicación médica.",
    "contraindications": [
      "Hemorragia gastrointestinal, obstrucción mecánica o perforación",
      "Prolongación del intervalo QT o arritmias cardíacas",
      "Insuficiencia hepática moderada o severa"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Usar con cautela. Pasa a leche materna en cantidades pequeñas (a veces usada off-label como galactagogo bajo supervisión)."
    },
    "criticalInteractions": [
      {
        "drug": "Claritromicina / Fluconazol / Amiodarona",
        "severity": "Alta",
        "clinicalEffect": "Inhibición del CYP3A4 y prolongación aditiva del intervalo QT; arritmias ventriculares letales.",
        "recommendation": "Combinación formalmente contraindicada."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Sequedad bucal, cólicos intestinales leves."
      },
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Hiperprolactinemia (galactorrea, ginecomastia, amenorrea)."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Arritmias ventriculares graves y muerte súbita cardíaca en mayores de 60 años o dosis >30 mg/día."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Al no cruzar la barrera hematoencefálica, produce muchísimos menos efectos extrapiramidales que la metoclopramida.",
      "Tomar 15 a 30 minutos antes de las comidas."
    ],
    "summaryPearl": "Antiemético que no da sueño ni temblores porque no pasa al cerebro, pero en mayores de 60 años exige vigilar arritmias cardíacas."
  },
  {
    "id": "metoclopramida",
    "dci": "Metoclopramida Clorhidrato",
    "tradeNamesChile": [
      "Pimperan",
      "Metoclopramida Bioequivalente",
      "Plasil"
    ],
    "atcCode": "A03FA01",
    "pharmacologicalClass": "Antieméticos y procinéticos (Benzamidas)",
    "ispRegistration": "F-10650/16",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Alerta ISP contraindicando su uso en menores de 1 año por discinesia tardía.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Prevención y tratamiento de náuseas y vómitos inducidos por quimioterapia, cirugía o migraña"
    ],
    "posologyAdult": "10 mg cada 8 horas vía oral o parenteral 30 minutos antes de las comidas (máximo 30 mg/día por máximo 5 días).",
    "posologyPediatric": "0.1 a 0.15 mg/kg cada 8 horas. CONTRAINDICADA en menores de 1 año.",
    "contraindications": [
      "Menores de 1 año",
      "Hemorragia u obstrucción intestinal mecánica",
      "Feocromocitoma",
      "Epilepsia"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "De amplio uso en hiperémesis gravídica bajo prescripción médica."
    },
    "criticalInteractions": [
      {
        "drug": "Levodopa / Agonistas dopaminérgicos",
        "severity": "Alta",
        "clinicalEffect": "Antagonismo mutuo.",
        "recommendation": "Contraindicado en pacientes con Enfermedad de Parkinson."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Somnolencia, sedación, cansancio, diarrea."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Reacciones extrapiramidales agudas (distonía muscular cervical, crisis oculogiras, temblor) especialmente en niños y jóvenes; discinesia tardía irreversible en tratamientos de más de 3 meses."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la luz",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Alerta TENS pediátrica: Está prohibida en menores de 1 año por riesgo de crisis extrapiramidales (tortícolis espasmódica aguda).",
      "No sobrepasar los 5 días de tratamiento."
    ],
    "summaryPearl": "Potente antiemético que cruza al cerebro; en jóvenes y niños puede causar distonías musculares agudas (antídoto: clorfenamina o biperideno)."
  },
  {
    "id": "ondansetron",
    "dci": "Ondansetrón Clorhidrato",
    "tradeNamesChile": [
      "Zofran",
      "Modifical",
      "Ondansetrón Bioequivalente"
    ],
    "atcCode": "A04AA01",
    "pharmacologicalClass": "Antieméticos antagonistas de los receptores 5-HT3 de serotonina",
    "ispRegistration": "F-14560/19",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Pilar hospitalario y GES Oncológico.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Prevención y tratamiento de náuseas y vómitos inducidos por quimioterapia citotóxica y radioterapia",
      "Prevención de náuseas y vómitos postoperatorios (NVPO)"
    ],
    "posologyAdult": "8 mg vía oral o IV lenta cada 8 a 12 horas.",
    "posologyPediatric": "0.15 mg/kg por dosis en niños mayores de 6 meses.",
    "contraindications": [
      "Hipersensibilidad a antagonistas 5-HT3",
      "Uso concomitante con apomorfina (hipotensión severa)",
      "Síndrome de QT largo congénito"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Uso en hiperémesis gravídica refractaria bajo prescripción de especialista."
    },
    "criticalInteractions": [
      {
        "drug": "Fármacos proarrítmicos (Amiodarona, Haloperidol)",
        "severity": "Alta",
        "clinicalEffect": "Prolongación aditiva del intervalo QT.",
        "recommendation": "Monitorear electrocardiograma."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Cefalea frontal transitoria, constipación marcada."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "El antiemético más potente y eficaz para pacientes en quimioterapia oncológica.",
      "Causa constipación frecuente; sugerir hidratación adecuada."
    ],
    "summaryPearl": "El rey de los antieméticos oncológicos; no causa sedación ni temblores, pero genera dolor de cabeza y estreñimiento."
  },
  {
    "id": "loperamida",
    "dci": "Loperamida Clorhidrato",
    "tradeNamesChile": [
      "Imodium",
      "Frenodiar",
      "Loperamida Bioequivalente"
    ],
    "atcCode": "A07DA03",
    "pharmacologicalClass": "Antidiarreicos opioides sintéticos periféricos",
    "ispRegistration": "F-11090/16",
    "saleCondition": "Venta Directa (VD)",
    "regulatoryLegalBasis": "D.S. N° 466. Prohibido en diarreas infecciosas bacterianas invasivas.",
    "isBioequivalent": true,
    "isGesAuge": false,
    "therapeuticIndications": [
      "Tratamiento sintomático de la diarrea aguda no infecciosa y diarrea crónica del colon irritable"
    ],
    "posologyAdult": "Dosis inicial de 4 mg (2 comprimidos), seguida de 2 mg tras cada deposición diarreica (dosis máxima 16 mg/día por máx 2 días).",
    "posologyPediatric": "CONTRAINDICADA en menores de 2 a 6 años.",
    "contraindications": [
      "Diarrea disentérica con fiebre alta o sangre/mucosidad en las heces",
      "Colitis pseudomembranosa por antibióticos",
      "Megacolon tóxico y menores de 2 años"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Evitar en el embarazo."
    },
    "criticalInteractions": [
      {
        "drug": "Quinidina / Ritonavir",
        "severity": "Alta",
        "clinicalEffect": "Inhibición de la glicoproteína P permitiendo que la loperamida cruce la barrera hematoencefálica con depresión respiratoria y arritmias ventriculares letales.",
        "recommendation": "No sobrepasar nunca la dosis máxima."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Constipación, flatulencia, cólicos abdominales, mareos."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Megacolon tóxico si se administra en infecciones bacterianas invasivas; arritmias cardíacas en sobredosis."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Alerta de mostrador: Si la diarrea se acompaña de fiebre alta o sangre en las heces, JAMÁS dispensar loperamida (retiene las toxinas bacterianas).",
      "El tratamiento principal de toda diarrea es la rehidratación oral (Sales de Rehidratación Oral), no los antidiarreicos."
    ],
    "summaryPearl": "Paraliza el intestino para frenar la diarrea; prohibida si hay fiebre o sangre en las deposiciones porque retiene las bacterias invasoras."
  },
  {
    "id": "viadil-compuesto",
    "dci": "Pargeverina + Metamizol (Viadil Compuesto)",
    "tradeNamesChile": [
      "Viadil Compuesto",
      "Plidex Compuesto"
    ],
    "atcCode": "A03DA02",
    "pharmacologicalClass": "Antiespasmódicos combinados con analgésicos pirazolónicos",
    "ispRegistration": "F-12880/17",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Clásico de botiquines chilenos.",
    "isBioequivalent": false,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Dolor cólico gastrointestinal, biliar y genitourinario espasmódico intenso",
      "Dismenorrea"
    ],
    "posologyAdult": "1 comprimido o 20 a 40 gotas cada 8 horas (máximo 3 tomas al día). Ampollas IV/IM lenta.",
    "posologyPediatric": "Pargeverina simple en gotas infantiles; evitar formulaciones con metamizol en lactantes pequeños.",
    "contraindications": [
      "Glaucoma de ángulo estrecho",
      "Hipertrofia prostática con retención urinaria",
      "Megacolon y estenosis pilórica"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Precaución."
    },
    "criticalInteractions": [
      {
        "drug": "Antidepresivos tricíclicos / Antihistamínicos",
        "severity": "Moderada",
        "clinicalEffect": "Efectos anticolinérgicos aditivos (sequedad bucal extrema, visión borrosa, constipación).",
        "recommendation": "Precaución en adultos mayores."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Sequedad de boca, visión borrosa transitoria, taquicardia leve, somnolencia."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Alivio integral: La pargeverina relaja el músculo liso espasmódico y el metamizol calma el dolor intenso.",
      "Contraindicado en pacientes con glaucoma o retención de orina."
    ],
    "summaryPearl": "El antiespasmódico más popular de Chile para dolores de guata y cólicos vesiculares; causa boca seca y midriasis."
  },
  {
    "id": "lactulosa",
    "dci": "Lactulosa",
    "tradeNamesChile": [
      "Duphalac",
      "Lactulon",
      "Lactulosa Bioequivalente"
    ],
    "atcCode": "A06AD11",
    "pharmacologicalClass": "Laxantes osmóticos (Disacárido sintético prebiótico)",
    "ispRegistration": "F-11650/17",
    "saleCondition": "Venta Directa (VD)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Constipación crónica en adultos, niños y embarazadas",
      "Prevención y tratamiento de la Encefalopatía Hepática en cirróticos (atrapa el amoníaco intestinal)"
    ],
    "posologyAdult": "15 ml a 30 ml al día vía oral en una sola toma matinal con el desayuno.",
    "posologyPediatric": "5 a 10 ml/día.",
    "contraindications": [
      "Galactosemia",
      "Obstrucción intestinal mecánica o sospecha de abdomen agudo quirúrgico"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "El laxante más seguro en el embarazo y lactancia al no absorberse sistémicamente."
    },
    "criticalInteractions": [
      {
        "drug": "Antiácidos no absorbibles",
        "severity": "Leve",
        "clinicalEffect": "Pueden neutralizar la acidificación del colon requerida en encefalopatía hepática.",
        "recommendation": "Evitar en cirrosis."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Meteorismo, flatulencia y ruidos hidroaéreos los primeros días."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C (no congelar, cristaliza)",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Explicar que no irrita el colon ni crea acostumbramiento y puede tardar de 24 a 48 horas en producir su efecto.",
      "Excelente seguridad en embarazadas y ancianos con constipación."
    ],
    "summaryPearl": "Laxante osmótico de máxima seguridad para embarazadas y niños; ablanda las heces con agua sin irritar el colon."
  },
  {
    "id": "salbutamol",
    "dci": "Salbutamol Sulfato (Albuterol)",
    "tradeNamesChile": [
      "Ventolin",
      "Aerolin",
      "Salbutral",
      "Salbutamol Bioequivalente Inhalador"
    ],
    "atcCode": "R03AC02",
    "pharmacologicalClass": "Broncodilatadores agonistas beta-2 adrenérgicos de acción corta (SABA)",
    "ispRegistration": "F-12650/17",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Pilar farmacológico de la Canasta GES de Asma Bronquial y Enfermedad Pulmonar Obstructiva Crónica (EPOC).",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Alivio rápido del broncoespasmo agudo en asma y EPOC (medicamento de rescate)",
      "Prevención del broncoespasmo inducido por ejercicio físico"
    ],
    "posologyAdult": "100 a 200 mcg (1 a 2 inhalaciones) cada 4 a 6 horas según necesidad en crisis bronquial.",
    "posologyPediatric": "1 a 2 puffs cada 4 a 6 horas, SIEMPRE utilizando aerocámara espaciadora.",
    "contraindications": [
      "Hipersensibilidad al salbutamol",
      "Amenaza de aborto en los primeros dos trimestres"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Seguro y de rescate obligado en asma durante la gestación y lactancia."
    },
    "criticalInteractions": [
      {
        "drug": "Propranolol / Betabloqueadores no selectivos",
        "severity": "Alta",
        "clinicalEffect": "Antagonismo competitivo directo con riesgo de broncoespasmo severo refractario al rescate.",
        "recommendation": "Contraindicado en pacientes asmáticos."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Temblor fino distal en manos, taquicardia refleja, palpitaciones transitorias."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Cefalea, nerviosismo en niños."
      },
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Hipopotasemia por entrada de potasio a la célula con dosis repetidas en urgencias."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 30°C. Proteger del congelamiento y de la luz solar directa.",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147. Envase presurizado."
    },
    "tensDispensingRole": [
      "Demostrar la técnica inhalatoria correcta: agitar el inhalador, colocar vertical en la aerocámara, disparar 1 puff a la vez, inhalar lento y profundo aguantando el aire 10 segundos.",
      "Explicar que el temblor de manos y la taquicardia leve son normales y ceden a los pocos minutos.",
      "Recordar que es un fármaco de rescate para la crisis, no un corticoide preventivo."
    ],
    "summaryPearl": "El rescatador bronquial por excelencia; en niños y adultos debe usarse con aerocámara para que el 80% del aerosol llegue a los pulmones y no a la garganta."
  },
  {
    "id": "budesonida",
    "dci": "Budesonida Inhalador / Suspensión",
    "tradeNamesChile": [
      "Pulmicort",
      "Inflammide",
      "Budesonida Bioequivalente Inhalador",
      "Budecort"
    ],
    "atcCode": "R03BA02",
    "pharmacologicalClass": "Corticosteroides inhalados tópicos (Tratamiento controlador)",
    "ispRegistration": "F-13420/18",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Pilar preventivo GES Asma y EPOC.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Tratamiento de mantención antiinflamatoria diaria del Asma persistente y EPOC",
      "Crup laringotraqueal en pediatría (nebulización)"
    ],
    "posologyAdult": "200 mcg a 400 mcg cada 12 horas vía inhalatoria con aerocámara (dosis máxima 1600 mcg/día).",
    "posologyPediatric": "100 a 200 mcg cada 12 horas.",
    "contraindications": [
      "Hipersensibilidad a budesonida",
      "Tuberculosis pulmonar activa no tratada"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "El corticoide inhalado con mayor respaldo de seguridad durante el embarazo."
    },
    "criticalInteractions": [
      {
        "drug": "Ketoconazol / Itraconazol",
        "severity": "Moderada",
        "clinicalEffect": "Inhibición del CYP3A4 aumentando los niveles plasmáticos de budesonida.",
        "recommendation": "Vigilar efectos sistémicos."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Candidiasis orofaríngea (muguet / placas blancas en lengua) y disfonía/ronquera por depósito en laringe."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Irritación faríngea, tos refleja."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Consejo TENS crucial: Enjuagar siempre la boca con agua y botar el buche tras cada inhalación para evitar hongos en la boca (candidiasis oral) y ronquera.",
      "Explicar que este inhalador NO sirve para la crisis aguda; se usa todos los días para desinflamar los bronquios a largo plazo."
    ],
    "summaryPearl": "Tratamiento antiinflamatorio preventivo diario; enjuagar la boca con agua tras usarlo para evitar que salgan hongos blancos en la lengua."
  },
  {
    "id": "fluticasona-salmeterol",
    "dci": "Fluticasona + Salmeterol",
    "tradeNamesChile": [
      "Seretide",
      "Brexovent",
      "Fluticasona Salmeterol Bioequivalente"
    ],
    "atcCode": "R03AK06",
    "pharmacologicalClass": "Corticoide inhalado + Broncodilatador agonista beta-2 de acción prolongada (LABA)",
    "ispRegistration": "F-15490/19",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Canasta GES Asma Severo y EPOC.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Tratamiento regular del asma moderada a severa no controlada con corticoide solo",
      "Manejo de EPOC moderado a severo"
    ],
    "posologyAdult": "1 o 2 inhalaciones cada 12 horas según concentración prescrita (125/25 mcg o 250/25 mcg).",
    "posologyPediatric": "Dosis pediátricas de 50/25 mcg en mayores de 4 años.",
    "contraindications": [
      "Status asmático agudo (no es medicamento de rescate)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Usar si el beneficio justifica el riesgo."
    },
    "criticalInteractions": [
      {
        "drug": "Ritonavir / Ketoconazol",
        "severity": "Alta",
        "clinicalEffect": "Inhibición del CYP3A4 aumentando la exposición a fluticasona con supresión suprarrenal y síndrome de Cushing iatrogénico.",
        "recommendation": "Evitar la asociación."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Candidiasis oral, ronquera, cefalea, palpitaciones leves."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Enjuague bucal obligatorio tras cada aplicación.",
      "Recordar que se aplica fijo cada 12 horas y tener siempre a mano el salbutamol para rescate si sobreviene una crisis."
    ],
    "summaryPearl": "Terapia combinada de máxima eficacia para asma y EPOC; relaja el bronquio por 12 horas y desinflama simultáneamente."
  },
  {
    "id": "bromuro-ipratropio",
    "dci": "Bromuro de Ipratropio",
    "tradeNamesChile": [
      "Atrovent",
      "Berodual (con Fenoterol)",
      "Ipratropio Bioequivalente"
    ],
    "atcCode": "R03BB01",
    "pharmacologicalClass": "Anticolinérgicos broncodilatadores (Antagonista muscarínico de acción corta SAMA)",
    "ispRegistration": "F-12009/17",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. GES EPOC y Asma.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Broncoespasmo en Enfermedad Pulmonar Obstructiva Crónica (EPOC)",
      "Crisis asmática severa en combinación con salbutamol en urgencias"
    ],
    "posologyAdult": "20 a 40 mcg (1 a 2 puffs) 3 a 4 veces al día con aerocámara.",
    "posologyPediatric": "20 mcg cada 8 horas.",
    "contraindications": [
      "Hipersensibilidad a derivados de la atropina"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Seguro en el embarazo."
    },
    "criticalInteractions": [
      {
        "drug": "Otros fármacos anticolinérgicos",
        "severity": "Leve",
        "clinicalEffect": "Efectos anticolinérgicos aditivos.",
        "recommendation": "Monitorear."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Sequedad de garganta y boca, sabor amargo, tos irritativa."
      },
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Midriasis y glaucoma de ángulo agudo si el aerosol entra accidentalmente a los ojos."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Advertir al paciente que mantenga los ojos cerrados al inhalar y ajuste bien la mascarilla de la aerocámara para evitar que el medicamento caiga en los ojos."
    ],
    "summaryPearl": "El broncodilatador de elección en adultos mayores con EPOC; evitar que el spray toque los ojos para no desencadenar glaucoma."
  },
  {
    "id": "clorfenamina",
    "dci": "Clorfenamina Maleato (Clorfeniramina)",
    "tradeNamesChile": [
      "Clorotrimeton",
      "Nastizol (en combinación)",
      "Clorfenamina Bioequivalente"
    ],
    "atcCode": "R06AB04",
    "pharmacologicalClass": "Antihistamínicos H1 de primera generación (Sedantes)",
    "ispRegistration": "F-10190/16",
    "saleCondition": "Venta Directa (VD)",
    "regulatoryLegalBasis": "D.S. N° 466. Presente en numerosos antigripales y petitorio mínimo.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Rinitis alérgica estacional y perenne",
      "Urticaria aguda, picaduras de insectos y prurito alérgico",
      "Reacciones alérgicas leves a moderadas"
    ],
    "posologyAdult": "4 mg cada 6 a 8 horas vía oral (dosis máxima 24 mg/día).",
    "posologyPediatric": "0.35 mg/kg/día fraccionado cada 6 u 8 horas.",
    "contraindications": [
      "Glaucoma de ángulo cerrado",
      "Hipertrofia prostática sintomática con retención urinaria",
      "Uso concomitante con depresores del SNC"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Segura en el embarazo; puede inhibir la lactancia por efecto anticolinérgico."
    },
    "criticalInteractions": [
      {
        "drug": "Alcohol / Benzodiazepinas / Hipnóticos",
        "severity": "Alta",
        "clinicalEffect": "Depresión sinérgica profunda del sistema nervioso central, alteración psicomotriz severa y somnolencia invalidante.",
        "recommendation": "Prohibir alcohol y advertir contra el manejo de vehículos."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Marcada somnolencia diurna, sedación, disminución de reflejos."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Sequedad de boca, visión borrosa, espesamiento de secreciones bronquiales."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Advertencia clave de seguridad: Provoca sueño intenso; no conducir automóviles ni operar maquinaria pesada.",
      "En ancianos puede causar confusión mental, mareos y caídas."
    ],
    "summaryPearl": "Antialérgico clásico muy sedante; causa somnolencia intensa y está prohibido conducir tras tomarlo."
  },
  {
    "id": "loratadina",
    "dci": "Loratadina",
    "tradeNamesChile": [
      "Claritin",
      "Alergical",
      "Loratadina Bioequivalente",
      "Histaclar"
    ],
    "atcCode": "R06AX13",
    "pharmacologicalClass": "Antihistamínicos H1 de 2ª generación (No sedantes)",
    "ispRegistration": "F-12490/17",
    "saleCondition": "Venta Directa (VD)",
    "regulatoryLegalBasis": "D.S. N° 466. Petitorio Mínimo obligatorio en farmacias.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Rinitis alérgica estacional y estornudos",
      "Urticaria crónica idiopática"
    ],
    "posologyAdult": "10 mg una sola vez al día vía oral.",
    "posologyPediatric": "5 mg/día en niños de 2 a 12 años (<30 kg); 10 mg/día si pesan >30 kg.",
    "contraindications": [
      "Hipersensibilidad a loratadina",
      "Insuficiencia hepática grave (iniciar con días alternos)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Segura en el embarazo y compatible con la lactancia materna."
    },
    "criticalInteractions": [
      {
        "drug": "Ketoconazol / Eritromicina",
        "severity": "Leve",
        "clinicalEffect": "Aumento de niveles plasmáticos de loratadina sin cambios en el intervalo QT.",
        "recommendation": "Seguro."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Cefalea leve, boca seca, somnolencia mínima."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Gran ventaja de mostrador: No da el sueño pesado de la clorfenamina y se toma una sola vez al día.",
      "Apto para personas que necesitan trabajar, estudiar o conducir."
    ],
    "summaryPearl": "Antialérgico de una sola toma al día que no provoca sueño; ideal para rinitis alérgica en personas activas."
  },
  {
    "id": "desloratadina",
    "dci": "Desloratadina",
    "tradeNamesChile": [
      "Aerius",
      "Deslorat",
      "Desloratadina Bioequivalente",
      "Mailen"
    ],
    "atcCode": "R06AX27",
    "pharmacologicalClass": "Antihistamínicos H1 de 3ª generación (Metabolito activo de loratadina)",
    "ispRegistration": "F-14330/19",
    "saleCondition": "Venta Directa (VD)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Rinitis alérgica y congestión nasal asociada",
      "Urticaria aguda y crónica"
    ],
    "posologyAdult": "5 mg una vez al día vía oral con o sin alimentos.",
    "posologyPediatric": "1.25 mg/día en niños de 1 a 5 años; 2.5 mg/día de 6 a 11 años.",
    "contraindications": [
      "Hipersensibilidad"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Uso aceptado."
    },
    "criticalInteractions": [
      {
        "drug": "Alcohol",
        "severity": "Leve",
        "clinicalEffect": "No potencia los efectos psicomotores del alcohol.",
        "recommendation": "Seguro."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Fatiga leve, boca seca, cefalea."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Alivia la congestión nasal alérgica mejor que los antihistamínicos de 2ª generación.",
      "Excelente perfil de seguridad sin sedación."
    ],
    "summaryPearl": "Metabolito activo purificado; alivia mejor el goteo y la congestión nasal alérgica sin provocar somnolencia."
  },
  {
    "id": "levocetirizina",
    "dci": "Levocetirizina Diclorhidrato",
    "tradeNamesChile": [
      "Xuzal",
      "Zival",
      "Levocetirizina Bioequivalente",
      "Degraler"
    ],
    "atcCode": "R06AE09",
    "pharmacologicalClass": "Antihistamínicos H1 de 3ª generación (R-enantiómero de cetirizina)",
    "ispRegistration": "F-15120/19",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Rinitis alérgica persistente y estacional",
      "Urticaria crónica"
    ],
    "posologyAdult": "5 mg una vez al día por la noche vía oral.",
    "posologyPediatric": "1.25 mg a 2.5 mg/día en mayores de 2 años.",
    "contraindications": [
      "Insuficiencia renal terminal (aclaramiento creatinina <10 ml/min)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Segura en embarazo."
    },
    "criticalInteractions": [
      {
        "drug": "Alcohol / Depresores del SNC",
        "severity": "Moderada",
        "clinicalEffect": "Ligero aumento de somnolencia en pacientes susceptibles.",
        "recommendation": "Precaución."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Somnolencia leve en 5% de usuarios, boca seca, cefalea."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Inicio de acción muy rápido (menos de 1 hora) y gran afinidad por el receptor H1.",
      "Tomar preferentemente por la noche."
    ],
    "summaryPearl": "Antihistamínico de máxima potencia para alergias primaverales rebeldes; actúa en menos de 1 hora."
  },
  {
    "id": "montelukast",
    "dci": "Montelukast Sódico",
    "tradeNamesChile": [
      "Singulair",
      "Inaspir",
      "Montelukast Bioequivalente"
    ],
    "atcCode": "R03DC03",
    "pharmacologicalClass": "Antagonistas de los receptores de leucotrienos (CysLT1)",
    "ispRegistration": "F-14780/19",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Alerta de Seguridad de Farmacovigilancia ISP y FDA por eventos neuropsiquiátricos.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Tratamiento profiláctico del asma persistente leve a moderada",
      "Alivio de la rinitis alérgica diurna y nocturna",
      "Prevención del broncoespasmo inducido por ejercicio"
    ],
    "posologyAdult": "10 mg una vez al día por la noche antes de acostarse vía oral.",
    "posologyPediatric": "4 mg masticable/granulado en niños de 6 meses a 5 años; 5 mg masticable de 6 a 14 años por la noche.",
    "contraindications": [
      "Hipersensibilidad"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Seguro en el embarazo bajo indicación médica."
    },
    "criticalInteractions": [
      {
        "drug": "Fenobarbital / Rifampicina",
        "severity": "Moderada",
        "clinicalEffect": "Inducción del metabolismo de montelukast con reducción del 40% en sus niveles.",
        "recommendation": "Monitorear control del asma."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Cefalea, dolor abdominal, sed."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Alerta de caja negra: Alteraciones neuropsiquiátricas (pesadillas vívidas, insomnio, agresividad, depresión y pensamientos suicidas)."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Tomar siempre por la noche antes de dormir (los leucotrienos tienen pico nocturno).",
      "Alertar a los padres: Si el niño presenta pesadillas frecuentes, terrores nocturnos o cambios inexplicables de conducta, consultar al médico."
    ],
    "summaryPearl": "Comprimido masticable nocturno para el asma alérgica; vigilar cambios de humor o pesadillas vívidas en niños."
  },
  {
    "id": "clonazepam",
    "dci": "Clonazepam",
    "tradeNamesChile": [
      "Rivotril",
      "Ravotril",
      "Clonazepam Bioequivalente",
      "Acepran"
    ],
    "atcCode": "N03AE01",
    "pharmacologicalClass": "Psicotrópicos (Benzodiazepinas Lista IV D.S. 405)",
    "ispRegistration": "F-12050/17",
    "saleCondition": "Receta Médica Retenida con Control de Saldo (RR-CS)",
    "regulatoryLegalBasis": "D.S. N° 405 (Reglamento de Productos Psicotrópicos). Exige Receta Retenida con RUT del adquirente, balance en Libro Foliado de Psicotrópicos y custodia bajo llave.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Trastornos de pánico con o sin agorafobia",
      "Trastorno de ansiedad generalizada y crisis de angustia aguda",
      "Epilepsia mioclónica y crisis de ausencia refractarias"
    ],
    "posologyAdult": "0.5 mg a 2 mg al día vía oral, ajustado lentamente por médico (dosis máxima habitual 4 mg/día). Gotas: 1 gota = 0.1 mg.",
    "posologyPediatric": "0.01 a 0.03 mg/kg/día en epilepsia infantil.",
    "contraindications": [
      "Miastenia gravis",
      "Insuficiencia respiratoria severa",
      "Glaucoma de ángulo cerrado",
      "Apnea del sueño severa"
    ],
    "pregnancyLactation": {
      "fdaCategory": "D",
      "summary": "Riesgo de malformaciones congénitas y síndrome de abstinencia neonatal; contraindicado en lactancia materna por causar sedación e hipotermia en el lactante."
    },
    "criticalInteractions": [
      {
        "drug": "Alcohol etílico / Opioides (Morfina, Tramadol, Fentanilo)",
        "severity": "Alta",
        "clinicalEffect": "Sinergia depresora extrema sobre el tronco encefálico; coma profundo, paro respiratorio irreversible y muerte.",
        "recommendation": "Alerta máxima de caja negra ISP/FDA: Prohibición absoluta de alcohol y analgésicos opioides no controlados."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Somnolencia diurna residual, ataxia, lentitud psicomotora, mareos."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Amnesia anterógrada, debilidad muscular, caídas en adultos mayores."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Dependencia física y psicológica grave; tolerancia y síndrome de abstinencia severo con convulsiones tras suspensión brusca."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la luz y CUSTODIA BAJO LLAVE",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "D.S. 405: Almacenar en estante exclusivo de psicotrópicos cerrado con llave."
    },
    "tensDispensingRole": [
      "Exigir cédula de identidad obligatoria a la persona que retira el fármaco y verificar validez de la receta médica (máximo 30 días desde su emisión conforme al Art. 23 del D.S. 405).",
      "Comprobar concordancia de RUT, nombre del médico, dosis y cantidad total autorizada en número y palabras.",
      "Efectuar el descargo inmediato del stock en el Libro Foliado de Psicotrópicos.",
      "Advertir al paciente que JAMÁS debe suspender el fármaco de golpe para evitar convulsiones de rebote."
    ],
    "summaryPearl": "Fármaco controlado bajo llave en Libro de Psicotrópicos; prohibido suspenderlo bruscamente por riesgo de convulsiones de abstinencia."
  },
  {
    "id": "alprazolam",
    "dci": "Alprazolam",
    "tradeNamesChile": [
      "Xanax",
      "Alplax",
      "Tranquinal",
      "Alprazolam Bioequivalente"
    ],
    "atcCode": "N05BA12",
    "pharmacologicalClass": "Psicotrópicos (Benzodiazepinas de alta potencia Lista IV D.S. 405)",
    "ispRegistration": "F-12110/17",
    "saleCondition": "Receta Médica Retenida con Control de Saldo (RR-CS)",
    "regulatoryLegalBasis": "D.S. N° 405. Control de Saldo en Libro Foliado de Psicotrópicos.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Tratamiento a corto plazo de crisis de angustia y trastorno de pánico agudo",
      "Ansiedad asociada a depresión"
    ],
    "posologyAdult": "0.25 mg a 0.5 mg tres veces al día vía oral (máximo 4 mg/día por máximo 4 a 8 semanas continuas).",
    "posologyPediatric": "Contraindicado en menores de 18 años.",
    "contraindications": [
      "Glaucoma de ángulo cerrado",
      "Miastenia gravis",
      "Insuficiencia respiratoria"
    ],
    "pregnancyLactation": {
      "fdaCategory": "D",
      "summary": "Contraindicado en el embarazo."
    },
    "criticalInteractions": [
      {
        "drug": "Ketoconazol / Itraconazol",
        "severity": "Alta",
        "clinicalEffect": "Inhibición potente del CYP3A4 aumentando drásticamente los niveles de alprazolam con sedación profunda.",
        "recommendation": "Combinación formalmente contraindicada."
      },
      {
        "drug": "Alcohol",
        "severity": "Alta",
        "clinicalEffect": "Riesgo de paro respiratorio y amnesia.",
        "recommendation": "Prohibir alcohol."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Sedación, somnolencia, desorientación, boca seca."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Muy alto potencial de adicción y dependencia física; tolerancia rápida y ansiedad de rebote intensa."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C bajo llave",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "D.S. 405."
    },
    "tensDispensingRole": [
      "Custodia bajo llave y registro riguroso de RUT en el Libro de Psicotrópicos.",
      "Alertar sobre el altísimo riesgo de adicción si se prolonga su uso sin indicación médica."
    ],
    "summaryPearl": "Actúa rapidísimo para crisis de pánico, pero es la benzodiazepina con mayor poder de adicción y abstinencia de rebote."
  },
  {
    "id": "diazepam",
    "dci": "Diazepam",
    "tradeNamesChile": [
      "Valium",
      "Pacium",
      "Diazepam Bioequivalente"
    ],
    "atcCode": "N05BA01",
    "pharmacologicalClass": "Psicotrópicos (Benzodiazepinas de acción prolongada Lista IV)",
    "ispRegistration": "F-10020/16",
    "saleCondition": "Receta Médica Retenida con Control de Saldo (RR-CS)",
    "regulatoryLegalBasis": "D.S. N° 405. Libro Foliado de Psicotrópicos.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Crisis convulsivas agudas y status epilepticus (IV/Rectal)",
      "Espasmos musculares severos (miorrelajante)",
      "Desintoxicación alcohólica aguda (síndrome de abstinencia y delirium tremens)"
    ],
    "posologyAdult": "5 mg a 10 mg cada 8 a 12 horas vía oral (hasta 20 mg/día). Urgencias: 10 mg IV lento en convulsiones.",
    "posologyPediatric": "0.2 a 0.5 mg/kg vía rectal en convulsión febril.",
    "contraindications": [
      "Insuficiencia respiratoria grave",
      "Miastenia gravis",
      "Apnea del sueño"
    ],
    "pregnancyLactation": {
      "fdaCategory": "D",
      "summary": "Contraindicado en embarazo (síndrome del lactante hipotónico \"floppy infant\")."
    },
    "criticalInteractions": [
      {
        "drug": "Alcohol / Opioides",
        "severity": "Alta",
        "clinicalEffect": "Depresión respiratoria letal.",
        "recommendation": "Evitar."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Somnolencia prolongada (vida media hasta 48 horas más metabolitos activos), hipotonía muscular, mareos."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C bajo llave",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "D.S. 405."
    },
    "tensDispensingRole": [
      "En ampollas inyectables, no diluir en sueros acuosos porque precipita; pasar directo IV lento.",
      "Control de libro foliado de psicotrópicos con RUT del adquirente."
    ],
    "summaryPearl": "La benzodiazepina clásica miorrelajante y anticonvulsivante de urgencia; su efecto sedante dura días por sus metabolitos activos."
  },
  {
    "id": "lorazepam",
    "dci": "Lorazepam",
    "tradeNamesChile": [
      "Ativan",
      "Amparax",
      "Lorazepam Bioequivalente"
    ],
    "atcCode": "N05BA06",
    "pharmacologicalClass": "Psicotrópicos (Benzodiazepinas de acción intermedia Lista IV)",
    "ispRegistration": "F-11990/17",
    "saleCondition": "Receta Médica Retenida con Control de Saldo (RR-CS)",
    "regulatoryLegalBasis": "D.S. N° 405.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Ansiedad en pacientes ancianos o con hepatopatía",
      "Premedicación anestésica",
      "Insomnio severo"
    ],
    "posologyAdult": "1 mg a 2 mg al día vía oral o sublingual.",
    "posologyPediatric": "Bajo control neurológico.",
    "contraindications": [
      "Miastenia gravis",
      "Insuficiencia respiratoria severa"
    ],
    "pregnancyLactation": {
      "fdaCategory": "D",
      "summary": "Contraindicado."
    },
    "criticalInteractions": [
      {
        "drug": "Alcohol",
        "severity": "Alta",
        "clinicalEffect": "Potenciación sedante profunda.",
        "recommendation": "Prohibir alcohol."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Sedación, mareo, astenia, amnesia."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C bajo llave",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "D.S. 405."
    },
    "tensDispensingRole": [
      "Se metaboliza por glucuronidación directa sin pasar por el citocromo P450, siendo la benzodiazepina más segura en cirróticos y ancianos.",
      "Control de saldo en libro de psicotrópicos."
    ],
    "summaryPearl": "La benzodiazepina más noble para pacientes de edad avanzada o con daño en el hígado porque no sobrecarga el citocromo P450."
  },
  {
    "id": "zolpidem",
    "dci": "Zolpidem Hemitartrato",
    "tradeNamesChile": [
      "Somno",
      "Ambien",
      "Zolpidem Bioequivalente"
    ],
    "atcCode": "N05CF01",
    "pharmacologicalClass": "Hipnóticos no benzodiazepínicos (Compuestos Z - Agonista selectivo omega-1)",
    "ispRegistration": "F-13550/18",
    "saleCondition": "Receta Médica Retenida con Control de Saldo (RR-CS)",
    "regulatoryLegalBasis": "D.S. N° 405 (Lista IV). Exige Receta Retenida con Control de Stock.",
    "isBioequivalent": true,
    "isGesAuge": false,
    "therapeuticIndications": [
      "Tratamiento a corto plazo del insomnio de conciliación severo"
    ],
    "posologyAdult": "10 mg una sola vez al día inmediatamente antes de acostarse en la cama (5 mg en ancianos y mujeres).",
    "posologyPediatric": "Contraindicado en menores de 18 años.",
    "contraindications": [
      "Insuficiencia respiratoria o hepática severa",
      "Apnea del sueño",
      "Miastenia gravis"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Evitar en embarazo."
    },
    "criticalInteractions": [
      {
        "drug": "Alcohol / Depresores del SNC",
        "severity": "Alta",
        "clinicalEffect": "Amnesia anterógrada profunda y conductas complejas del sueño (sonambulismo, conducir dormido).",
        "recommendation": "Prohibición estricta de alcohol."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Mareos, cefalea, somnolencia matinal, sabor amargo."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Conductas automáticas del sueño con amnesia total: cocinar, comer o conducir dormido (sonambulismo farmacológico)."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C bajo llave",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "D.S. 405."
    },
    "tensDispensingRole": [
      "Advertir que debe tomarse ya acostado en la cama con disposición a dormir al menos 7-8 horas seguidas.",
      "Explicar que es para uso corto (2 a 4 semanas) y registrar RUT en libro foliado."
    ],
    "summaryPearl": "Inductor del sueño ultrarrápido; debe tomarse ya acostado en la cama para evitar caídas o episodios de sonambulismo con amnesia."
  },
  {
    "id": "fluoxetina",
    "dci": "Fluoxetina Clorhidrato",
    "tradeNamesChile": [
      "Prozac",
      "Fluoxetina Bioequivalente",
      "Molipax"
    ],
    "atcCode": "N06AB03",
    "pharmacologicalClass": "Antidepresivos ISRS (Inhibidor Selectivo de la Recaptación de Serotonina)",
    "ispRegistration": "F-11890/17",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Pilar Canasta GES Depresión en personas de 15 años y más.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Trastorno depresivo mayor (episodio agudo y mantención)",
      "Trastorno obsesivo compulsivo (TOC)",
      "Bulimia nerviosa"
    ],
    "posologyAdult": "20 mg una vez al día por la mañana con el desayuno (titulable hasta 40-60 mg/día).",
    "posologyPediatric": "10 mg/día en mayores de 8 años bajo psiquiatría infantil.",
    "contraindications": [
      "Uso concomitante con IMAOs (esperar al menos 5 semanas tras suspender fluoxetina para iniciar un IMAO)",
      "Uso con pimozida"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Uso evaluado en depresión materna severa."
    },
    "criticalInteractions": [
      {
        "drug": "Tramadol / Triptanes / Hierba de San Juan",
        "severity": "Alta",
        "clinicalEffect": "Riesgo crítico de Síndrome Serotoninérgico potencialmente letal.",
        "recommendation": "Evitar la asociación."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Insomnio, náuseas, anorexia, diarrea, temblor fino las primeras semanas."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Disfunción sexual (anorgasmia, disminución de la libido)."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Aumento paradójico transitorio de ideación suicida las primeras 2 semanas de tratamiento en adolescentes y adultos jóvenes."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Educar al usuario: El efecto antidepresivo pleno tarda entre 2 a 4 semanas en manifestarse; no suspender por no notar mejoría los primeros días.",
      "Tomar por la mañana con el desayuno (suele ser estimulante y causar insomnio si se toma de noche)."
    ],
    "summaryPearl": "El antidepresivo pionero de la canasta GES; tómelo por la mañana porque es activador y recuerde que demora 3 semanas en hacer efecto."
  },
  {
    "id": "sertralina",
    "dci": "Sertralina Clorhidrato",
    "tradeNamesChile": [
      "Zoloft",
      "Sertralina Bioequivalente",
      "Seronex",
      "Dominium"
    ],
    "atcCode": "N06AB06",
    "pharmacologicalClass": "Antidepresivos ISRS",
    "ispRegistration": "F-12790/17",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Canasta GES Depresión.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Trastorno depresivo mayor",
      "Trastorno de angustia, fobia social y trastorno por estrés postraumático (TEPT)",
      "Trastorno obsesivo compulsivo en adultos y niños"
    ],
    "posologyAdult": "50 mg una vez al día por la mañana o por la noche (dosis máxima 200 mg/día).",
    "posologyPediatric": "25 a 50 mg/día en mayores de 6 años con TOC.",
    "contraindications": [
      "Uso concomitante con IMAOs o pimozida"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "El ISRS con menor paso a la leche materna, considerado de primera elección en lactancia materna."
    },
    "criticalInteractions": [
      {
        "drug": "AINEs / Aspirina",
        "severity": "Moderada",
        "clinicalEffect": "Los ISRS depletan la serotonina plaquetaria; al combinarse con AINEs se triplica el riesgo de sangrado digestivo alto.",
        "recommendation": "Recomendar paracetamol para el dolor."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Náuseas, diarrea acuosa los primeros días, insomnio o somnolencia."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Retraso eyaculatorio, anorgasmia."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "El antidepresivo más seguro durante la lactancia materna.",
      "Tomar siempre con alimentos para atenuar las molestias digestivas iniciales."
    ],
    "summaryPearl": "El antidepresivo de primera línea en madres que amamantan; puede dar diarrea transitoria la primera semana que luego desaparece."
  },
  {
    "id": "escitalopram",
    "dci": "Escitalopram Oxalato",
    "tradeNamesChile": [
      "Lexapro",
      "Ipran",
      "Escitalopram Bioequivalente",
      "Neopres"
    ],
    "atcCode": "N06AB10",
    "pharmacologicalClass": "Antidepresivos ISRS (S-enantiómero puro de citalopram)",
    "ispRegistration": "F-14440/19",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Trastorno depresivo mayor y Trastorno de ansiedad generalizada (TAG)"
    ],
    "posologyAdult": "10 mg a 20 mg una vez al día vía oral con o sin alimentos.",
    "posologyPediatric": "No indicado formalmente en menores de 18 años.",
    "contraindications": [
      "Prolongación del intervalo QT conocida",
      "Uso concomitante con IMAOs"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Evaluar riesgo/beneficio."
    },
    "criticalInteractions": [
      {
        "drug": "Fármacos que prolongan el QT (Amiodarona, Azitromicina)",
        "severity": "Alta",
        "clinicalEffect": "Riesgo de arritmias ventriculares graves.",
        "recommendation": "Dosis máxima 10 mg/día en ancianos para no prolongar el QT."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Náuseas, cefalea, somnolencia, disfunción sexual."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "El ISRS más selectivo por el transportador de serotonina, con muy bajas interacciones a nivel del citocromo P450."
    ],
    "summaryPearl": "El ISRS más limpio y selectivo; actúa con mínimas interacciones hepáticas y es muy eficaz para crisis de ansiedad."
  },
  {
    "id": "venlafaxina",
    "dci": "Venlafaxina Clorhidrato",
    "tradeNamesChile": [
      "Efexor XR",
      "Sesaren XR",
      "Venlafaxina Bioequivalente"
    ],
    "atcCode": "N06AX16",
    "pharmacologicalClass": "Antidepresivos de acción dual (IRSN: Serotonina y Noradrenalina)",
    "ispRegistration": "F-13890/18",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Depresión refractaria a ISRS",
      "Trastorno de ansiedad generalizada y fobia social"
    ],
    "posologyAdult": "75 mg a 150 mg una vez al día en formulación de liberación prolongada (XR) con alimentos (máximo 225 mg/día).",
    "posologyPediatric": "Contraindicado en menores de 18 años.",
    "contraindications": [
      "Hipertensión arterial no controlada",
      "Uso con IMAOs"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Riesgo de síndrome de mala adaptación neonatal."
    },
    "criticalInteractions": [
      {
        "drug": "Tramadol",
        "severity": "Alta",
        "clinicalEffect": "Síndrome serotoninérgico severo.",
        "recommendation": "Evitar."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Náuseas intensas al inicio, sudoración excesiva nocturna, insomnio."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Elevación de la presión arterial sistólica y diastólica por efecto noradrenérgico."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Síndrome de discontinuación muy severo con síntomas tipo descarga eléctrica en la cabeza (\"brain zaps\") si se olvida una sola toma."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Monitorear la presión arterial de los pacientes que consumen venlafaxina.",
      "Alertar enfáticamente que jamás deben olvidar una toma porque los síntomas de abstinencia (\"corrientazos\" en la cabeza y mareos) aparecen en menos de 24 horas."
    ],
    "summaryPearl": "Antidepresivo dual de gran potencia; puede subir la presión arterial y si se olvida una sola pastilla provoca mareos y sensación de descargas eléctricas."
  },
  {
    "id": "haloperidol",
    "dci": "Haloperidol",
    "tradeNamesChile": [
      "Haldol",
      "Haloperidol Bioequivalente"
    ],
    "atcCode": "N05AD01",
    "pharmacologicalClass": "Antipsicóticos típicos de alta potencia (Butirofenonas)",
    "ispRegistration": "F-10150/16",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. GES Esquizofrenia y Urgencias.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Control agudo de psicosis, agitación psicomotriz severa y delirium hiperactivo en ancianos",
      "Esquizofrenia y Síndrome de Gilles de la Tourette"
    ],
    "posologyAdult": "1 mg a 5 mg cada 8 a 12 horas vía oral o 2.5 a 5 mg IM en agitación aguda de urgencia.",
    "posologyPediatric": "Bajo protocolo estricto.",
    "contraindications": [
      "Enfermedad de Parkinson",
      "Depresión severa del SNC o coma"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Uso hospitalario monitorizado."
    },
    "criticalInteractions": [
      {
        "drug": "Fármacos que prolongan el QT",
        "severity": "Alta",
        "clinicalEffect": "Arritmias ventriculares graves.",
        "recommendation": "Monitorear ECG."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Síntomas extrapiramidales intensos: parkinsonismo farmacológico, rigidez en rueda dentada, acatisia (inquietud motriz extrema) y distonías."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Síndrome Neuroléptico Maligno (hipertermia extrema, rigidez muscular severa, inestabilidad autonómica y elevación de CK)."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la luz",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "En urgencias, suele indicarse junto a un anticolinérgico (Biperideno o Akineton) para prevenir las crisis distónicas dolorosas.",
      "Vigilar rigidez y fiebre inexplicable (sospecha de Síndrome Neuroléptico Maligno)."
    ],
    "summaryPearl": "El antipsicótico clásico de rescate para agitación psicomotora en urgencias; causa rigidez muscular y temblores que se tratan con Biperideno."
  },
  {
    "id": "quetiapina",
    "dci": "Quetiapina Fumarato",
    "tradeNamesChile": [
      "Seroquel",
      "Quetiazic",
      "Quetiapina Bioequivalente"
    ],
    "atcCode": "N05AH04",
    "pharmacologicalClass": "Antipsicóticos atípicos (Segunda generación)",
    "ispRegistration": "F-14210/18",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. GES Esquizofrenia y Trastorno Bipolar.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Trastorno bipolar (episodios maníacos y depresivos)",
      "Esquizofrenia",
      "Coadyuvante en insomnio refractario y agitación en demencias"
    ],
    "posologyAdult": "Dosis sedante nocturna 25 a 100 mg; dosis antipsicótica/estabilizadora 300 a 800 mg/día.",
    "posologyPediatric": "En mayores de 13 años bajo psiquiatría.",
    "contraindications": [
      "Coma o intoxicación por depresores del SNC"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Evaluar riesgo/beneficio."
    },
    "criticalInteractions": [
      {
        "drug": "Ketoconazol / Eritromicina",
        "severity": "Alta",
        "clinicalEffect": "Inhibición del CYP3A4 aumentando los niveles de quetiapina.",
        "recommendation": "Ajustar dosis."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Somnolencia marcada, boca seca, aumento de apetito y aumento de peso."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Hipotensión ortostática al ponerse de pie, mareos."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Provoca marcada somnolencia; debe tomarse en la noche justo antes de dormir.",
      "Controlar periódicamente peso, glicemia y perfil lipídico por riesgo de síndrome metabólico."
    ],
    "summaryPearl": "Antipsicótico sedante muy usado de noche; induce sueño y apetito, por lo que requiere vigilar el peso y la glicemia."
  },
  {
    "id": "risperidona",
    "dci": "Risperidona",
    "tradeNamesChile": [
      "Risperdal",
      "Sizodon",
      "Risperidona Bioequivalente"
    ],
    "atcCode": "N05AX08",
    "pharmacologicalClass": "Antipsicóticos atípicos (Antagonista dual D2 / 5-HT2A)",
    "ispRegistration": "F-13110/18",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Canasta GES Esquizofrenia.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Tratamiento de la Esquizofrenia",
      "Trastornos de la conducta y agresividad en autismo y demencias"
    ],
    "posologyAdult": "1 mg a 6 mg al día en una o dos tomas (dosis bajas de 0.5 a 1 mg en ancianos).",
    "posologyPediatric": "0.25 a 1 mg/día en niños con autismo.",
    "contraindications": [
      "Hipersensibilidad"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Precaución."
    },
    "criticalInteractions": [
      {
        "drug": "Levodopa",
        "severity": "Alta",
        "clinicalEffect": "Antagonismo del efecto antiparkinsoniano.",
        "recommendation": "Evitar."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Hiperprolactinemia marcada (amenorrea en mujeres, ginecomastia y galactorrea en hombres)."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Aumento de peso, somnolencia, síntomas extrapiramidales si se superan los 6 mg/día."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "La formulación en solución oral puede mezclarse con agua pura, jugo de naranja o leche (no mezclar con té ni bebidas cola).",
      "Alertar sobre la posibilidad de secreción de leche por los pezones (galactorrea por prolactina alta)."
    ],
    "summaryPearl": "Antipsicótico atípico muy utilizado en demencias y autismo; eleva la prolactina pudiendo provocar secreción láctea por el pezón."
  },
  {
    "id": "metilfenidato",
    "dci": "Metilfenidato Clorhidrato",
    "tradeNamesChile": [
      "Ritalin",
      "Concerta",
      "Aradix",
      "Metilfenidato Bioequivalente"
    ],
    "atcCode": "N06BA04",
    "pharmacologicalClass": "Psicoestimulantes del SNC (Inhibidor de recaptación de dopamina y noradrenalina)",
    "ispRegistration": "F-11110/16",
    "saleCondition": "Receta Cheque (RCh)",
    "regulatoryLegalBasis": "D.S. N° 404 (Lista II de Estupefacientes y Psicotrópicos Sujetos a Control Especial). Exige Receta Cheque oficial del talonario MINSAL y balance mensual a la SEREMI.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Trastorno por Déficit de Atención con Hiperactividad (TDAH) en niños mayores de 6 años y adultos",
      "Narcolepsia"
    ],
    "posologyAdult": "10 mg a 60 mg al día fraccionado en 2 tomas (mañana y mediodía) o formulación OROS (Concerta) una vez al día por la mañana.",
    "posologyPediatric": "0.3 a 1 mg/kg/día bajo neuropediatría.",
    "contraindications": [
      "Glaucoma",
      "Tirotoxicosis",
      "Hipertensión severa o arritmias cardíacas",
      "Antecedentes de abuso de drogas o alcohol"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Contraindicado en embarazo."
    },
    "criticalInteractions": [
      {
        "drug": "IMAOs",
        "severity": "Alta",
        "clinicalEffect": "Crisis hipertensiva hiperadrenérgica mortal.",
        "recommendation": "Separar al menos 14 días."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Insomnio (si se toma en la tarde), pérdida de apetito, pérdida de peso, nerviosismo."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Taquicardia, elevación de la presión arterial, tics motores."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "D.S. 404: Custodia en caja fuerte o mueble con doble llave de estupefacientes."
    },
    "tensDispensingRole": [
      "Exigir obligatoriamente el talonario oficial de Receta Cheque foliado del MINSAL.",
      "Comprobar que esté firmada y timbrada por neurólogo, psiquiatra o pediatra acreditado.",
      "Descargo inmediato e indeleble en el Libro Oficial de Control de Psicotrópicos y Estupefacientes.",
      "Recomendar a los padres dar la dosis después del desayuno para que el niño coma bien antes de que aparezca la falta de apetito."
    ],
    "summaryPearl": "Fármaco para el déficit atencional sujeto a Receta Cheque estricta; quita el apetito en niños, por lo que debe darse después de comer."
  },
  {
    "id": "prednisona",
    "dci": "Prednisona",
    "tradeNamesChile": [
      "Meticorten",
      "Cortiprex",
      "Prednisona Bioequivalente"
    ],
    "atcCode": "H02AB07",
    "pharmacologicalClass": "Glucocorticoides sistémicos",
    "ispRegistration": "F-10250/16",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Petitorio Mínimo obligatorio.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Exacerbación aguda de asma y EPOC",
      "Enfermedades autoinmunes (Lupus, Artritis Reumatoide)",
      "Reacciones alérgicas severas y dermatitis inflamatorias"
    ],
    "posologyAdult": "20 mg a 60 mg al día en una sola toma matinal (8:00 AM) por 5 a 10 días; en tratamientos largos reducir gradualmente.",
    "posologyPediatric": "1 a 2 mg/kg/día en crisis asmática.",
    "contraindications": [
      "Infecciones fúngicas o bacterianas sistémicas no controladas",
      "Vacunación reciente con virus vivos atenuados"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "La enzima placentaria 11-beta-HSD2 inactiva el 90% de la prednisona antes de llegar al feto, siendo el corticoide sistémico más seguro para la madre en el embarazo."
    },
    "criticalInteractions": [
      {
        "drug": "AINEs (Ibuprofeno, Diclofenaco)",
        "severity": "Alta",
        "clinicalEffect": "Sinergia ulcerogénica destructiva en la mucosa gástrica; riesgo extremo de hemorragia digestiva perforada.",
        "recommendation": "Evitar combinar o agregar obligatoriamente un IBP."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Aumento del apetito, insomnio, irritabilidad, hiperglicemia aguda en diabéticos."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Tratamientos prolongados (>2 semanas): Síndrome de Cushing iatrogénico (cara de luna llena, estrías, joroba), osteoporosis, cataratas y supresión del eje hipotálamo-hipófisis-suprarrenal con riesgo de crisis addisoniana mortal si se suspende bruscamente."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Alerta de oro: NUNCA suspender bruscamente tras más de 2 semanas de uso (las glándulas suprarrenales están dormidas; requiere pauta de retiro gradual).",
      "Tomar siempre a las 8:00 de la mañana junto al desayuno para coincidir con el ritmo circadiano natural del cortisol."
    ],
    "summaryPearl": "Tomar siempre a las 8:00 AM con comida; tras más de 14 días de uso continuo JAMÁS debe suspenderse de golpe por riesgo de paro suprarrenal."
  },
  {
    "id": "hidrocortisona",
    "dci": "Hidrocortisona Succinato Sódico",
    "tradeNamesChile": [
      "Solu-Cortef",
      "Hidrocortisona Inyectable Bioequivalente"
    ],
    "atcCode": "H02AB09",
    "pharmacologicalClass": "Glucocorticoides de acción corta y mineralocorticoide",
    "ispRegistration": "F-10550/16",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Medicamento esencial de urgencias y choque.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Crisis suprarrenal aguda (insuficiencia corticosuprarrenal)",
      "Shock anafiláctico grave (tras la adrenalina)",
      "Status asmático refractario"
    ],
    "posologyAdult": "100 mg a 500 mg IV lenta o infusión continua cada 6 a 8 horas.",
    "posologyPediatric": "4 a 8 mg/kg IV en urgencias.",
    "contraindications": [
      "Infecciones micóticas sistémicas"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Indispensable en crisis suprarrenal materna."
    },
    "criticalInteractions": [
      {
        "drug": "Insulina / Hipoglicemiantes",
        "severity": "Moderada",
        "clinicalEffect": "Aumento marcado de la glucemia.",
        "recommendation": "Aumentar dosis de insulina."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Retención de sodio y agua, hipokalemia, hipertensión transitoria."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la luz",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Fármaco vital en el carro de paro de todo centro asistencial y botiquín de urgencia.",
      "Reconstituir con suero fisiológico o agua para inyección y administrar inmediatamente."
    ],
    "summaryPearl": "El corticoide inyectable de urgencia para shock anafiláctico y crisis addisoniana; repone inmediatamente la función suprarrenal."
  },
  {
    "id": "dexametasona",
    "dci": "Dexametasona Fosfato",
    "tradeNamesChile": [
      "Decadron",
      "Dexametasona Bioequivalente",
      "Fortecortin"
    ],
    "atcCode": "H02AB02",
    "pharmacologicalClass": "Glucocorticoides de acción prolongada y alta potencia (Sin efecto mineralocorticoide)",
    "ispRegistration": "F-11040/16",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Petitorio mínimo y carro de paro.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Edema cerebral secundario a tumores o traumatismos",
      "Crup laríngeo en niños (dosis única 0.6 mg/kg)",
      "Maduración pulmonar fetal en amenaza de parto prematuro",
      "Antiinflamatorio de alta potencia"
    ],
    "posologyAdult": "4 mg a 8 mg cada 8 a 12 horas IV, IM u oral (en maduración pulmonar fetal: 6 mg IM cada 12h por 4 dosis).",
    "posologyPediatric": "0.15 a 0.6 mg/kg en dosis única para laringitis obstructiva.",
    "contraindications": [
      "Infección sistémica activa"
    ],
    "pregnancyLactation": {
      "fdaCategory": "C",
      "summary": "Cruza la barrera placentaria activamente; indicada deliberadamente en amenaza de parto pretérmino (semanas 24 a 34) para acelerar la maduración pulmonar fetal."
    },
    "criticalInteractions": [
      {
        "drug": "Fenitoína / Rifampicina",
        "severity": "Moderada",
        "clinicalEffect": "Inducción del metabolismo de dexametasona requiriendo mayor dosis.",
        "recommendation": "Ajustar pauta."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Insomnio, hiperglicemia aguda marcada, sensación de calor o quemazón perineal tras inyección IV rápida."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la luz",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Al inyectar por vía IV, pasar en forma lenta diluida para evitar el desagradable prurito o escozor genital/perineal que reportan los pacientes.",
      "Dosis única oral o IM sumamente eficaz en laringitis infantil (crup)."
    ],
    "summaryPearl": "Glucocorticoide 25 veces más potente que la hidrocortisona sin retención de líquido; madura los pulmones del feto prematuro."
  },
  {
    "id": "aciclovir",
    "dci": "Aciclovir",
    "tradeNamesChile": [
      "Zovirax",
      "Poviral",
      "Aciclovir Bioequivalente"
    ],
    "atcCode": "J05AB01",
    "pharmacologicalClass": "Antivirales análogos de nucleósidos (Antiherpéticos)",
    "ispRegistration": "F-12002/17",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Herpes zóster agudo (dentro de las primeras 72 horas)",
      "Herpes simple mucocutáneo y genital",
      "Varicela en pacientes de riesgo"
    ],
    "posologyAdult": "Herpes zóster: 800 mg 5 veces al día (cada 4 horas omitiendo la toma nocturna) por 7 días. Herpes simple: 200 mg a 400 mg 5 veces al día.",
    "posologyPediatric": "20 mg/kg cada 6 horas en varicela de alto riesgo.",
    "contraindications": [
      "Hipersensibilidad al aciclovir o valaciclovir"
    ],
    "pregnancyLactation": {
      "fdaCategory": "B",
      "summary": "Seguro en el embarazo; amplia experiencia clínica en herpes genital materno."
    },
    "criticalInteractions": [
      {
        "drug": "Fármacos nefrotóxicos (Ciclosporina, Aminoglucósidos)",
        "severity": "Alta",
        "clinicalEffect": "Aumento del riesgo de precipitación tubular renal y fallo renal agudo.",
        "recommendation": "Asegurar abundante hidratación del paciente."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Cefalea, mareos, náuseas, diarrea."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Cristaluria e insuficiencia renal aguda por precipitación de cristales de aciclovir en los túbulos renales si no hay buena hidratación."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Explicar la posología estricta de 5 tomas al día (ejemplo: 7:00, 11:00, 15:00, 19:00 y 23:00 hrs).",
      "Indicar que beba al menos 2 litros de agua diarios para evitar que el fármaco cristalice en los riñones."
    ],
    "summaryPearl": "Debe tomarse 5 veces al día con abundante agua para que no forme cristales en el riñón; debe iniciarse antes de 72 horas del brote."
  },
  {
    "id": "fluconazol",
    "dci": "Fluconazol",
    "tradeNamesChile": [
      "Diflucan",
      "Mutum",
      "Fluconazol Bioequivalente"
    ],
    "atcCode": "J02AC01",
    "pharmacologicalClass": "Antifúngicos triazólicos sistémicos (Inhibidor de la síntesis de ergosterol)",
    "ispRegistration": "F-13440/18",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Candidiasis vulvovaginal aguda (dosis única 150 mg)",
      "Candidiasis orofaríngea y esofágica",
      "Criptococosis meníngea y profilaxis en inmunodeprimidos"
    ],
    "posologyAdult": "Candidiasis vaginal: 150 mg dosis única vía oral. Infecciones sistémicas: 150 a 400 mg/día.",
    "posologyPediatric": "3 a 6 mg/kg/día.",
    "contraindications": [
      "Hipersensibilidad a triazoles",
      "Coadministración con fármacos que prolongan el QT metabolizados por CYP3A4"
    ],
    "pregnancyLactation": {
      "fdaCategory": "D",
      "summary": "Dosis única de 150 mg: Categoría C. Dosis altas prolongadas: Categoría D (se han descrito malformaciones craneofaciales y cardíacas en el feto)."
    },
    "criticalInteractions": [
      {
        "drug": "Acenocumarol / Warfarina",
        "severity": "Alta",
        "clinicalEffect": "Puede elevar de forma relevante el efecto anticoagulante y el INR con riesgo hemorrágico.",
        "recommendation": "Informar al equipo tratante al iniciar fluconazol para que defina el monitoreo de INR y eventual ajuste según protocolo."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Cefalea, náuseas, dolor abdominal, diarrea, elevación transitoria de transaminasas."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Para candidiasis vaginal en cápsula única de 150 mg, explicar que el alivio de la picazón comienza a las 24 horas y puede tardar 2-3 días en curar por completo."
    ],
    "summaryPearl": "La cápsula única de 150 mg cura la candidiasis vaginal típica; cuidado en anticoagulados porque dispara el INR."
  },
  {
    "id": "acido-folico",
    "dci": "Ácido Fólico (Vitamina B9)",
    "tradeNamesChile": [
      "Folacid",
      "Ácido Fólico Bioequivalente",
      "Folidex"
    ],
    "atcCode": "B03BB01",
    "pharmacologicalClass": "Vitaminas del complejo B (Factor hematopoyético)",
    "ispRegistration": "F-10090/16",
    "saleCondition": "Venta Directa (VD)",
    "regulatoryLegalBasis": "D.S. N° 466. Pilar obligatorio de la Canasta GES y Programa de la Mujer en Atención Primaria de Salud (APS).",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Prevención primaria de defectos del tubo neural (espina bífida, anencefalia) en mujeres en edad fértil que planean embarazo",
      "Tratamiento de anemias megaloblásticas por deficiencia de folatos",
      "Suplementación en pacientes en tratamiento con metotrexato"
    ],
    "posologyAdult": "Prevención preconcepcional: 0.4 mg a 1 mg al día (5 mg/día si hay antecedente de defecto de tubo neural o diabetes materna) desde al menos 3 meses antes de la concepción y durante el primer trimestre.",
    "posologyPediatric": "0.1 a 0.4 mg/día.",
    "contraindications": [
      "Hipersensibilidad al ácido fólico",
      "Anemia perniciosa no tratada (puede corregir la anemia pero enmascara y agrava la degeneración neurológica subaguda por falta de vitamina B12)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "A",
      "summary": "Categoría A de máxima seguridad; suplemento esencial y obligatorio en salud pública chilena."
    },
    "criticalInteractions": [
      {
        "drug": "Fenitoína / Fenobarbital / Anticonvulsivantes",
        "severity": "Moderada",
        "clinicalEffect": "El ácido fólico puede aumentar el metabolismo de la fenitoína reduciendo su nivel sérico y arriesgando crisis convulsivas.",
        "recommendation": "Monitorear niveles de fenitoína."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Excelente tolerancia sin efectos adversos a dosis nutricionales."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C protegido de la luz y humedad",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Consejo de salud pública clave: Educar a toda mujer en edad fértil que planee quedar embarazada para que comience a tomarlo idealmente 3 meses antes de la concepción.",
      "Recordar que previene el cierre defectuoso de la columna vertebral del bebé (espina bífida)."
    ],
    "summaryPearl": "El protector del tubo neural del feto; debe tomarse desde 3 meses antes de concebir para prevenir la espina bífida."
  },
  {
    "id": "sulfato-ferroso",
    "dci": "Sulfato Ferroso",
    "tradeNamesChile": [
      "Iberet",
      "Ferinsol",
      "Sulfato Ferroso Bioequivalente"
    ],
    "atcCode": "B03AA07",
    "pharmacologicalClass": "Suplementos minerales de hierro antianémicos",
    "ispRegistration": "F-10080/16",
    "saleCondition": "Venta Directa (VD)",
    "regulatoryLegalBasis": "D.S. N° 466. Canasta GES Control Prenatal y Anemia infantil.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Tratamiento y prevención de la anemia ferropénica en embarazo, lactancia, niños y adultos con sangrados crónicos"
    ],
    "posologyAdult": "200 mg (equivalente a 40-60 mg de hierro elemental) 1 a 3 veces al día en ayunas o entre comidas.",
    "posologyPediatric": "3 a 6 mg/kg/día de hierro elemental fraccionado en 2 tomas.",
    "contraindications": [
      "Hemocromatosis, hemosiderosis o sobrecarga férrica",
      "Anemias no ferropénicas (talasemia, anemia hemolítica)",
      "Úlcera péptica activa"
    ],
    "pregnancyLactation": {
      "fdaCategory": "A",
      "summary": "Seguro y recomendado sistemáticamente en el control prenatal en Chile."
    },
    "criticalInteractions": [
      {
        "drug": "Levotiroxina / Ciprofloxacino / Tetraciclinas",
        "severity": "Alta",
        "clinicalEffect": "Quelación mutua en el tracto digestivo que anula la absorción de ambos fármacos.",
        "recommendation": "Separar la toma al menos 2 a 4 horas."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Deposiciones oscuras o de color negro intenso (efecto completamente normal e inocuo por el hierro no absorbido), constipación o diarrea."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Dolor epigástrico, náuseas, pirosis, sabor metálico."
      }
    ],
    "storageConditions": {
      "temperature": "Menos de 25°C",
      "isColdChain": false,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147. Mantener estrictamente fuera del alcance de los niños (la sobredosis aguda de hierro en pediatría es letal)."
    },
    "tensDispensingRole": [
      "Tranquilizar al paciente advirtiendo que sus heces saldrán de color negro alquitrán o verdoso oscuro, lo cual es normal y no significa hemorragia.",
      "Recomendar tomar con un vaso de jugo de naranja (la vitamina C ácida potencia la absorción de hierro).",
      "No tomar con té, café ni leche (los taninos y el calcio bloquean el hierro)."
    ],
    "summaryPearl": "Tiñe las deposiciones de color negro inocuo; tómelo con jugo de naranja para duplicar su absorción y sepárelo de la leche y el té."
  },
  {
    "id": "sales-rehidratacion",
    "dci": "Sales de Rehidratación Oral (SRO - Fórmula OMS)",
    "tradeNamesChile": [
      "Rehidraval",
      "Pedialyte",
      "Electrolit",
      "SRO Cenabast"
    ],
    "atcCode": "A07CA",
    "pharmacologicalClass": "Electrolitos con carbohidratos para rehidratación oral",
    "ispRegistration": "F-10001/16",
    "saleCondition": "Venta Directa (VD)",
    "regulatoryLegalBasis": "D.S. N° 466. Petitorio Mínimo obligatorio y botiquín salvavidas de la OMS.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Prevención y tratamiento de la deshidratación leve a moderada por diarrea aguda, vómitos, insolación o sudoración profusa en todas las edades"
    ],
    "posologyAdult": "Ofrecer a libre demanda o reponer volumen equivalente a las pérdidas (200 a 400 ml tras cada deposición líquida o vómito).",
    "posologyPediatric": "Ofrecer a cucharaditas o jeringa de a 5 ml cada 2 a 3 minutos para no gatillar el reflejo nauseoso.",
    "contraindications": [
      "Deshidratación severa con shock hipovolémico (requiere hidratación parenteral IV de urgencia)",
      "Íleo paralítico, vómitos incoercibles persistentes"
    ],
    "pregnancyLactation": {
      "fdaCategory": "A",
      "summary": "Segura y de elección."
    },
    "criticalInteractions": [],
    "adverseReactionsRAM": [
      {
        "frequency": "Poco frecuente / Rara (<1%)",
        "description": "Vómitos si se administra demasiado rápido en gran volumen."
      }
    ],
    "storageConditions": {
      "temperature": "Polvo seco <25°C. Tras disolver en agua hervida fría: refrigerar y descartar a las 24 horas.",
      "isColdChain": false,
      "lightProtection": false,
      "ispStandardNote": "Norma Técnica N° 147."
    },
    "tensDispensingRole": [
      "Instruir sobre la disolución exacta: Disolver el sobre completo en exactamente 1 litro de agua hervida fría (no agregar azúcar ni jugos).",
      "Enseñar a los padres a dar a cucharadas despacio tras cada diarrea.",
      "Desechar la solución preparada sobrante a las 24 horas."
    ],
    "summaryPearl": "El medicamento que más vidas ha salvado en el mundo; disolver el sobre en 1 litro exacto de agua hervida fría y dar a cucharaditas."
  },
  {
    "id": "ergometrina",
    "dci": "Ergometrina / Metilergonovina Maleato",
    "tradeNamesChile": [
      "Methergin",
      "Ergotrate"
    ],
    "atcCode": "G02AB03",
    "pharmacologicalClass": "Alcaloides del cornezuelo de centeno (Uterotónicos)",
    "ispRegistration": "F-10440/16",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466. Carro de paro obstétrico hospitalario.",
    "isBioequivalent": true,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Prevención y tratamiento de la hemorragia postparto y postaborto por atonía uterina"
    ],
    "posologyAdult": "0.2 mg IM o IV lenta tras la salida del feto o alumbramiento placentario.",
    "posologyPediatric": "No aplica.",
    "contraindications": [
      "Hipertensión arterial severa, preeclampsia y eclampsia (riesgo de crisis hipertensiva y ACV)",
      "Enfermedad vascular oclusiva periférica"
    ],
    "pregnancyLactation": {
      "fdaCategory": "X",
      "summary": "Contraindicada durante el embarazo antes del nacimiento del bebé por causar contracciones tetánicas asfixiantes."
    },
    "criticalInteractions": [
      {
        "drug": "Inhibidores potentes del CYP3A4 (Claritromicina, Azoles)",
        "severity": "Alta",
        "clinicalEffect": "Ergotismo severo con isquemia vasospástica periférica de extremidades.",
        "recommendation": "Evitar."
      }
    ],
    "adverseReactionsRAM": [
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Náuseas, vómitos, dolor uterino tipo cólico intenso."
      },
      {
        "frequency": "Alerta Grave RED-RAM",
        "description": "Crisis hipertensiva aguda severa y vasoespasmo coronario."
      }
    ],
    "storageConditions": {
      "temperature": "Cadena de Frío: 2°C a 8°C protegido de la luz (fármaco fotosensible y termolábil de alto riesgo)",
      "isColdChain": true,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147 del ISP."
    },
    "tensDispensingRole": [
      "Alerta crítica de farmacia hospitalaria: Ampollas estrictamente refrigeradas entre 2°C y 8°C y protegidas de la luz.",
      "Contraindicada en mujeres con preeclampsia (presión alta en el parto)."
    ],
    "summaryPearl": "Medicamento uterotónico que salva vidas en hemorragia postparto; exige cadena de frío estricta (2°C a 8°C) y está prohibido en preeclampsia."
  },
  {
    "id": "vacuna-antigripal",
    "dci": "Vacuna Antigripal Trivalente / Tetravalente (Virus Fraccionados Inactivados)",
    "tradeNamesChile": [
      "Influvac",
      "Vaxigrip Tetra",
      "Fluarix Tetra",
      "Vacuna Campaña Nacional Influenza MINSAL"
    ],
    "atcCode": "J07CA01",
    "pharmacologicalClass": "Biológicos e Inmunizaciones (Programa Nacional de Inmunizaciones PNI)",
    "ispRegistration": "B-2450/24",
    "saleCondition": "Receta Médica Simple (R)",
    "regulatoryLegalBasis": "D.S. N° 466 y Decreto de Campaña Sanitaria Anual Influenza del Ministerio de Salud (MINSAL). Sujeta a cadena de frío obligatoria.",
    "isBioequivalent": false,
    "isGesAuge": true,
    "therapeuticIndications": [
      "Inmunización activa anual contra las cepas de virus Influenza A (H1N1, H3N2) e Influenza B recomendadas por la OMS para el Hemisferio Sur en grupos prioritarios (lactantes, crónicos, gestantes y adultos mayores)"
    ],
    "posologyAdult": "Dosis única de 0.5 ml vía intramuscular profunda en el músculo deltoides.",
    "posologyPediatric": "0.5 ml IM a partir de los 6 meses de edad (2 dosis separadas por 4 semanas en niños que se vacunan por primera vez).",
    "contraindications": [
      "Antecedente de reacción anafiláctica severa a dosis previa o alergia grave al huevo/proteínas aviares",
      "Enfermedad febril aguda severa (postergar vacunación)"
    ],
    "pregnancyLactation": {
      "fdaCategory": "A",
      "summary": "Indicación prioritaria del MINSAL en cualquier trimestre del embarazo para proteger a la madre y transferir anticuerpos pasivos al recién nacido."
    },
    "criticalInteractions": [],
    "adverseReactionsRAM": [
      {
        "frequency": "Muy frecuente (>10%)",
        "description": "Dolor local, eritema e induración en el sitio de punción del brazo."
      },
      {
        "frequency": "Frecuente (1-10%)",
        "description": "Malestar general, febrícula, mialgias leves transitorias durante 24 a 48 horas."
      }
    ],
    "storageConditions": {
      "temperature": "Cadena de Frío Estricta: 2°C a 8°C ininterrumpida. NUNCA congelar (si se congela precipita el adyuvante de aluminio y se inactiva; prueba del test de agitación obligatoria)",
      "isColdChain": true,
      "lightProtection": true,
      "ispStandardNote": "Norma Técnica N° 147 del ISP y Manual PNI MINSAL."
    },
    "tensDispensingRole": [
      "Almacenar en el estante intermedio del refrigerador; nunca en la puerta ni pegado a las paredes del congelador.",
      "Control y registro bidiario de temperatura (mañana y tarde) en la planilla oficial de cadena de frío.",
      "Transportar siempre en caja térmica con termómetro y paquetes de hielo atemperados según protocolo PNI."
    ],
    "summaryPearl": "Cadena de frío ininterrumpida entre 2°C y 8°C; si se congela accidentalmente se inutiliza de por vida."
  }
];

// Unificación integral de fichas educativas referenciales (material educativo independiente, no oficial)
const drugSheetsMap = new Map<string, ISPDrugSheet>();
BASE_ISP_ESSENTIAL_DRUGS.forEach((drug) =>
  drugSheetsMap.set(drug.id, normalizeDrugSheetRegulatoryTraceability(drug))
);
ALL_MODULAR_DRUG_SHEETS.forEach((drug) => {
  if (!drugSheetsMap.has(drug.id)) {
    drugSheetsMap.set(drug.id, normalizeDrugSheetRegulatoryTraceability(drug));
  }
});

export const ISP_ESSENTIAL_DRUGS: ISPDrugSheet[] = Array.from(drugSheetsMap.values());

/**
 * Busca únicamente en el catálogo educativo existente.
 * La generación automática de fichas nuevas está pausada hasta contar con fuentes oficiales verificables por producto;
 * nunca inventa ni devuelve fichas sintéticas con datos supuestos.
 */
export function createClientISPDrugSheet(drugName: string): ISPDrugSheet | null {
  const cleanName = drugName.trim();
  if (!cleanName) return null;
  const lower = cleanName.toLowerCase();

  const existing = ISP_ESSENTIAL_DRUGS.find(
    (d) =>
      d.dci.toLowerCase().includes(lower) ||
      (isProductRegulatoryVerified(d) && d.tradeNamesChile.some((t) => t.toLowerCase().includes(lower)))
  );

  return existing ?? null;
}
