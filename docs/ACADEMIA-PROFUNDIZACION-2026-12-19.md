# Profundización de la Academia

Esta entrega amplía los capítulos existentes de los 16 ramos de los semestres 2 a 4. Cada uno de sus 94 capítulos recibe una explicación adicional, un caso comentado y una pregunta razonada. Los 18 capítulos de ONC-402, FTE-301 y HOS-403 también reciben un análisis y una práctica adicional. Se conservan los identificadores y el progreso local.

El primer semestre ya dispone de clases más extensas en la ruta de estudio. La estructura actual incluye planes orientativos de 16 semanas, talleres y evaluaciones formativas. La ampliación no acredita equivalencia con programas oficiales ni reemplaza prácticas supervisadas.

## Límites y revisión pendiente

Las clases ampliadas siguen requiriendo contraste con programas detallados y revisión docente y clínica independiente. Los tres módulos avanzados conservan seis clases cada uno. La carrera universitaria de Química y Farmacia requiere una ruta propia y permanece pendiente. Las evaluaciones formativas conservan sus bancos anteriores.

## Verificación técnica

La suite de cobertura comprueba correspondencia de capítulos, casos y preguntas. TypeScript y la compilación de producción se verifican por separado. La publicación en Google AI Studio requiere sincronizar el repositorio y verificar la versión visible.

## Actualización de ampliación académica profunda (esta sesión)

### Completado y conectado a la interfaz
- **Semestre 2 (7 ramos, 32 capítulos)**: ampliado de ~520 a **892–1.186 palabras/capítulo** (total **31.726 palabras**), añadiendo desarrollo conceptual, tabla comparativa, ejemplo resuelto, caso de aplicación, errores frecuentes y cómo detectarlos, ejercicios razonados, resumen de aprendizaje y fuentes HTTPS verificables (`ispch.cl`, `minsal.cl`, `bcn.cl`, `who.int`, `medlineplus.gov`, `ncbi.nlm.nih.gov`).
- **Semestre 3 (5 ramos, 37 capítulos)**: ampliado de ~452 a **791–935 palabras/capítulo** (total **31.269 palabras**), incluyendo los 17 capítulos de Farmacología complementaria.
- **Semestre 4 (4 ramos, 25 capítulos)**: ampliado de ~454 a **762–817 palabras/capítulo** (total **19.414 palabras**), incluyendo los 12 capítulos de Farmacoterapia aplicada.
- **Total 25 ramos TENS en Farmacia**: **134.614 palabras** (Semestre 1 conservado en **52.195 palabras**, 1.063–1.932 palabras/capítulo). Sin párrafos repetidos ni relleno artificial.
- **Tres módulos avanzados (`ONC-402`, `FTE-301`, `HOS-403`, 18 clases)**: ampliados a **7.467 palabras** con tablas, cálculos académicos (osmolaridad, autonomía teórica de cilindro), errores frecuentes, resúmenes y **evaluación formativa propia de 4 preguntas por módulo**.
- **Evaluaciones por unidad y por semestre**: se conservan intactas las evaluaciones de cada ramo y los registros de progreso (`pharmatech_curriculum_study_v1`). Se agregan evaluaciones de unidad (escritorio y móvil) y **4 evaluaciones integradoras de semestre (8 preguntas cada una)** en escala chilena referencial 1.0–7.0 (60 % = 4.0) con explicaciones.
- **Ruta universitaria independiente Química y Farmacia**: pestaña propia separada de TENS, basada en la estructura pública de 11 semestres de la Universidad de Chile (**41 asignaturas**). **4 asignaturas desarrolladas con clase profunda y evaluación** (`QF-101`, `QF-301`, `QF-302`, `QF-801`, 1.833 palabras) y **37 asignaturas etiquetadas honestamente como «Índice estructural»** (pendientes de redacción completa).

### Pendientes reales (la Academia NO se declara cerrada)
1. **Revisión docente y clínica independiente** de todo el contenido nuevo y de las claves de evaluación antes de uso formal.
2. **Profundización adicional de Semestres 3 y 4** (actualmente ~762–935 W/capítulo) y de **ONC-402 / FTE-301 / HOS-403** (~385–448 W/clase) si se busca paridad literal con Semestre 1 (1.063–1.932 W/capítulo) y extensión de 16 semanas completas por unidad.
3. **Semestre 1**: ya dispone de lecturas extensas, pero aún no incorpora los nuevos bloques separados `Caso de aplicación`, `Errores frecuentes` y `Resumen de aprendizaje` de `StudyLesson.tsx`.
4. **Química y Farmacia (ruta universitaria)**: 37 de 41 asignaturas siguen en estado de índice estructural (objetivos y ejes temáticos); falta redactar sus clases desarrolladas, laboratorios virtuales y bancos de evaluación.
5. **Bancos extendidos de evaluación**: las evaluaciones de semestre cuentan con 8 preguntas integradoras cada una; pueden ampliarse a bancos más extensos con rotación aleatoria.

### Evidencia técnica verificada
- Pruebas unitarias y de renderizado SSR: **99/99 aprobadas** (incluye `academyExpansion.test.tsx` con verificación de cero resúmenes o casos duplicados).
- Compilación (`compile_applet`) y TypeScript (`lint_applet` / `tsc --noEmit`): **sin errores**.
- Inspección Playwright en vivo (escritorio `1440×900` y móvil `360×780`): **0 px de desborde horizontal**, **0 errores de consola/página**, visualización confirmada de tabla, caso aplicado, errores frecuentes, resumen, evaluación de unidad, evaluación de semestre, evaluación `ONC-402` y pestaña `Química y Farmacia` (`QF-101` desarrollado y `QF-102` como índice estructural).

