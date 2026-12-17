# Cierre Técnico — Zona Estudiantes / Academia (2026-12-17)

## 1. Alcance de la intervención

Este cierre técnico abarca exclusivamente el módulo **Zona Estudiantes / Academia** (`studentAcademyData.ts`, `StudentAcademy.tsx`, anuncios de cobertura en `MainWebCover.tsx` y `SectionHeroCover.tsx`, y pruebas unitarias en `src/data/studentAcademyData.test.ts`).

No se modificaron los módulos de **Insignias**, **Calculadora farmacéutica**, **Firebase**, **Vademécum** ni otras áreas ajenas a la Academia.

### Estructura conservada e inspeccionada
- **8 asignaturas (`STUDENT_LESSONS`)**:
  - `FAR-101` (`st-lesson-1-ladme`) — *Farmacocinética Básica: Procesos LADME y Efecto de Primer Paso* (6 diapositivas)
  - `FTE-202` (`st-lesson-2-farmacotecnia`) — *Farmacotecnia Básica: Balanzas, Morteros y Fórmulas Magistrales* (6 diapositivas)
  - `GES-303` (`st-lesson-3-fefo-inventario`) — *Gestión de Inventario Asistencial y Principio FEFO / FIFO* (7 diapositivas)
  - `POS-204` (`st-lesson-4-abreviaturas`) — *Abreviaturas Médicas y Cálculos Farmacéuticos Complejos* (6 diapositivas)
  - `LEG-405` (`st-lesson-5-legislacion`) — *Legislación Sanitaria Farmacéutica: D.S. 466, D.S. 404/405 y Ley de Fármacos* (8 diapositivas)
  - `SEG-305` (`st-lesson-6-seguridad-lasa`) — *Seguridad del Paciente, Errores de Medicación y Fármacos LASA* (6 diapositivas)
  - `APS-406` (`st-lesson-7-aps-ges`) — *Farmacia en Atención Primaria de Salud (APS) y Red Asistencial GES/AUGE* (6 diapositivas)
  - `TOX-308` (`st-lesson-8-toxicologia`) — *Reconocimiento de Intoxicaciones y Consulta Oportuna a CITUC* (6 diapositivas)
- **Total verificado de diapositivas**: **51 diapositivas**, cada una con contenido textual no vacío, `examPearl`, `pitfallAlert` y exactamente **1** opción correcta en `quickCheck`.
- **Simulacro (`STUDENT_EXAM_QUESTIONS`)**: **15 preguntas** con escala chilena vigente (`1.0` a `7.0`, umbral de aprobación `60%` = `4.0`, conservado en `StudentAcademy.tsx`).
- **Fichas de repaso generales (`FLASHCARDS_DATA`)**: **15 fichas** de memorización activa.
- **Mazo legal en UI (`StudentAcademy.tsx`)**: contador dinámico conectado a `DS466_FLASHCARDS_DATA.length` en lugar de un valor fijo en duro.
- **Alineación de portada y encabezado (`MainWebCover.tsx`, `SectionHeroCover.tsx`)**: actualización de las menciones heredadas de `"12 temas"` a `"8 asignaturas"` para reflejar el catálogo real de `STUDENT_LESSONS`.

## 2. Ajustes realizados en datos y evaluaciones

1. **Distribución de claves en el simulacro (`STUDENT_EXAM_QUESTIONS`)**:
   - Se verificó y distribuyó `correctAnswerIndex` entre las cuatro posiciones posibles (`0`, `1`, `2` y `3`) manteniendo cada índice estrictamente emparejado con su opción correcta y explicación correspondiente (4 preguntas en posición `0`, 4 en posición `1`, 4 en posición `2` y 3 en posición `3`).
2. **Precisiones normativas y farmacológicas solicitadas**:
   - **Artículo 100 del Código Sanitario (`LEG-405` / `st-exam-8`)**: se explicita que los incentivos prohibidos en ese contexto son **económicos** (comprendiendo cualquier incentivo económico dirigido a privilegiar el uso, prescripción, dispensación, venta o administración de productos farmacéuticos).
   - **Combinación AINE + IECA + diurético (`st-exam-9`)**: se precisa que la combinación **puede aumentar el riesgo de lesión renal aguda**, dependiendo del paciente y el contexto clínico, evitando formulaciones absolutas o recomendaciones de suspensión autónoma.
   - **Norma Técnica N° 170 (`st-exam-13` y `fc-15`)**: se atribuye explícitamente la Norma Técnica N° 170 al **Ministerio de Salud de Chile (MINSAL)**.

## 3. Fuentes de contraste referenciadas en el corpus educativo

Los contenidos normativos y técnicos de la Zona Estudiantes se contrastan respecto a los siguientes cuerpos normativos e institucionales vigentes en Chile citados dentro del módulo:

- **Código Sanitario (DFL N° 725)**: artículos 94 (petitorio mínimo), 100 (prohibición de incentivos económicos), 101 (prescripción por denominación de fantasía, DCI informativa e intercambio por bioequivalencia) y 112 (atribuciones y ejercicio).
- **Ley N° 20.724** (Ley de Fármacos) y **Ley N° 21.198** (intermediación de Cenabast y Precio Máximo de Venta al Público).
- **Ley N° 19.966** (Régimen de Garantías Explícitas en Salud — GES/AUGE) y normativa vigente sobre Fondo de Farmacia (FOFAR) en APS.
- **Decretos Supremos del Ministerio de Salud**:
  - **D.S. N° 466/1984**: Reglamento de Farmacias, Droguerías, Almacenes Farmacéuticos, Botiquines y Depósitos Autorizados (incluyendo art. 18, art. 21, art. 23 y art. 38 sobre receta electrónica).
  - **D.S. N° 404/1983** (Reglamento de Estupefacientes) y **D.S. N° 405/1983** (Reglamento de Productos Psicotrópicos).
  - **D.S. N° 79/2010** (Reglamento aplicable a la elaboración de preparados farmacéuticos en recetarios de farmacia).
  - **D.S. N° 3/2010** (Reglamento del Sistema Nacional de Control de los Productos Farmacéuticos de Uso Humano, arts. 217 y 218).
  - **D.S. N° 6/2009** (Reglamento sobre Manejo de Residuos de Establecimientos de Atención de Salud — REAS) y **D.S. N° 148/2003** (Reglamento Sanitario sobre Manejo de Residuos Peligrosos).
- **Normas Técnicas y orientaciones MINSAL / ISP / CITUC**:
  - **Norma General Técnica N° 140** (Sistema Nacional de Farmacovigilancia) y **Resolución Exenta ISP N° 873/2024** (Sistema de Vigilancia Integrada — SVI).
  - **Norma Técnica N° 147** (Buenas Prácticas de Almacenamiento y Distribución) y guías del Programa Nacional de Inmunizaciones (PNI) para cadena de frío.
  - **Norma Técnica N° 170** del **Ministerio de Salud de Chile** (registro e intercambiabilidad de productos biotecnológicos y biosimilares).
  - **Normas Técnicas MINSAL N° 208 y N° 211** y orientaciones del **Instituto de Salud Pública (ISP)** sobre registros sanitarios, bioequivalencia, folletos profesionales de paracetamol y plaguicidas, y sistemas personalizados de dosificación (SPD).
  - **CITUC Toxicológico** (+56 2 2635 3800) y guías de derivación de urgencia ante exposiciones tóxicas.

## 4. Advertencia de revisión clínica independiente pendiente

> **ADVERTENCIA — REVISIÓN CLÍNICA INDEPENDIENTE PENDIENTE:**  
> El material de Zona Estudiantes / Academia es exclusivamente educativo y de práctica formativa referencial; **no constituye guía clínica asistencial, protocolo institucional ni acreditación habilitante para ejercer**. Aunque se realizó el cierre técnico de consistencia estructural, claves del simulacro y precisiones normativas puntuales, **el contenido permanece sujeto a revisión clínica, farmacéutica y docente independiente** frente a las versiones oficiales vigentes de cada reglamento, registro sanitario del ISP y norma técnica del Ministerio de Salud de Chile antes de su uso como referencia formativa avanzada o institucional.
