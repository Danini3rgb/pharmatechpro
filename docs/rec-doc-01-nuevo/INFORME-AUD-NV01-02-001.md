# INFORME-AUD-NV01-02-001 — AUDITORÍA DOCUMENTAL INDEPENDIENTE DE NV01-NUEVO-02

**Identificador de informe:** `INFORME-AUD-NV01-02-001`  
**Comando rector:** `CMD-AUD-NV01-02-001`  
**Proyecto:** `PHARMATECH PRO`  
**Expediente:** `REC-DOC-01`  
**Ola / Tarea:** `OLA 1 — MATRICES PRINCIPALES` / Auditoría independiente de `NV01-NUEVO-02`  
**Documento auditado:** `docs/rec-doc-01-nuevo/NV01-NUEVO-02.md` (Versión / Revisión `02`)  
**Documento antecedente base:** `docs/rec-doc-01-nuevo/NV01-NUEVO-01.md` (Versión / Revisión `01`)  
**Informe de referencia contrastado:** `INFORME-RECT-NV01-02` (no aceptado como evidencia primaria)  
**Régimen operativo:** `AUDITORÍA DOCUMENTAL READ-ONLY ABSOLUTA`  
**Fecha y hora local de auditoría (entorno de ejecución):** `2026-11-22T19:48:24 UTC` / `2026-11-22T11:47:46-08:00` (momento de ejecución de la auditoría; **no** fecha histórica de elaboración)  
**Dictamen independiente:** **`B. CONFORME CON OBSERVACIONES`**

---

## 1. IDENTIFICACIÓN Y ALCANCE

La presente auditoría independiente, ejecutada bajo el comando **`CMD-AUD-NV01-02-001`**, tiene por objeto verificar de forma exhaustiva, reproducible y estrictamente `READ-ONLY` si el documento rectificado `docs/rec-doc-01-nuevo/NV01-NUEVO-02.md` cumple las exigencias de la rectificación `RECT-10` respecto de su antecedente `docs/rec-doc-01-nuevo/NV01-NUEVO-01.md`, preserva la información original exigible, mantiene trazabilidad completa en su control de cambios y no introduce alteraciones injustificadas, contradicciones ni afirmaciones sin respaldo verificable.

El informe de referencia `INFORME-RECT-NV01-02` fue utilizado exclusivamente como antecedente sujeto a contraste; ninguna de sus afirmaciones fue aceptada como prueba sin comprobación directa sobre los archivos en disco.

Quedaron estrictamente excluidos de modificación todos los archivos existentes del proyecto, las configuraciones, reglas de Firebase/Firestore, código fuente, compilación, despliegue, el Plan Maestro y los demás documentos del expediente (`R1`, `R2`, `R3`, `CAND-04`, `CAND-05` y documentos `00` a `04`).

---

## 2. METODOLOGÍA

La auditoría se ejecutó mediante inspección directa y scripts reproducibles en modo exclusivamente de lectura sobre `/app/applet`:

1. **Control de identidad y preservación previa:** Verificación de existencia, ruta exacta, codificación UTF-8 estricta, tamaño en bytes, conteo de líneas, salto de línea final (`\n`), marcas `mtime` (UTC) y digest SHA-256 de `NV01-NUEVO-01.md`, `NV01-NUEVO-02.md` y de los otros `10` archivos de `docs/rec-doc-01-nuevo/`.
2. **Auditoría de correspondencia estructural (Sección 4 del comando):** Extracción completa de encabezados y de las `138` filas de matriz de ambos documentos; verificación de unicidad, orden y conteo de columnas; comparación celda por celda de las `10` columnas en las `138` filas.
3. **Auditoría criptográfica de los 136 archivos físicos (Sección 5 del comando):** Lectura directa en bytes de cada uno de los `136` archivos referenciados (`NREG-001` a `NREG-136`) en `/app/applet`, cálculo directo de su SHA-256 de 64 caracteres hexadecimales, comprobación de tamaños en bytes y líneas, contraste contra `NV01-NUEVO-02.md` y contraste de los primeros 16 caracteres contra `NV01-NUEVO-01.md`.
4. **Auditoría del corte documental (Sección 6 del comando):** Recorrido completo del sistema de archivos `/app/applet` excluyendo `node_modules`, `.git`, `dist` y `docs/rec-doc-01-nuevo/` para contrastar el universo de `136` archivos y evaluar el rigor de las exclusiones y fechas declaradas en las secciones `1.2`, `1.3`, `1.4` y `3`.
5. **Auditoría de `IT-06` e `IT-07` y del Control de Cambios (Secciones 7, 8 y 9 del comando):** Comparación literal de las filas `IT-06` e `IT-07`, evaluación de cada entrada `CHG-NV01-01` a `CHG-NV01-04` frente a las diferencias reales entre ambos archivos (incluidas secciones no matriciales), y verificación de metadatos y cierre.
6. **Control final de seguridad:** Recálculo posterior de SHA-256 para comprobar la inmutabilidad absoluta de todos los archivos preexistentes y verificar la creación única de `INFORME-AUD-NV01-02-001.md`.

---

## 3. ARCHIVOS EXAMINADOS

### 3.1 Documentos principales comparados

| Rol en auditoría | Ruta exacta | Nombre | Bytes | Líneas (`splitlines` / `\n`) | Codificación | Salto de línea final | `mtime` (UTC sistema de archivos) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Documento original | `/app/applet/docs/rec-doc-01-nuevo/NV01-NUEVO-01.md` | `NV01-NUEVO-01.md` | `84566` | `186` / `186` | `UTF-8` válida | `Sí` (`\n`) | `2026-11-22T14:09:27.265907+00:00` |
| Documento rectificado | `/app/applet/docs/rec-doc-01-nuevo/NV01-NUEVO-02.md` | `NV01-NUEVO-02.md` | `160903` | `220` / `220` | `UTF-8` válida | `Sí` (`\n`) | `2026-11-22T19:39:04.604428+00:00` |

*Nota sobre conteo de líneas:* Ambos archivos terminan en carácter `\n`, por lo que `splitlines()` devuelve `186` y `220` líneas de texto respectivamente (`187` y `221` índices en visores que cuentan la línea vacía terminal tras el último `\n`).

### 3.2 Otros artefactos inspeccionados para control de integridad y universo documental
- Los restantes `10` archivos existentes en `docs/rec-doc-01-nuevo/` (`00` a `04`, `CAND-04`, `CAND-05`, `R1`, `R2`, `R3`).
- Los `136` archivos físicos del árbol `/app/applet` correspondientes a `NREG-001` a `NREG-136`.

---

## 4. HUELLAS SHA-256 OBSERVADAS

| Archivo en `docs/rec-doc-01-nuevo/` | Bytes | SHA-256 (64 caracteres hexadecimales minúsculos) | Estado durante auditoría |
| :--- | :--- | :--- | :--- |
| `NV01-NUEVO-01.md` | `84566` | `fed60bac03ddbea291f551f75603ad554c0e8d5fc2d19f0334b387b228236fb7` | Preservado intacto (`READ-ONLY`) |
| `NV01-NUEVO-02.md` | `160903` | `d65dc9fb202d49ef93210e770767ddfed8d9c1b018889b4c63bef80cc1a1f08a` | Preservado intacto (`READ-ONLY`) |
| `00-INDICE-GENERAL-PAQUETE-DOCUMENTAL.md` | `3449` | `f3c0c1d9c593bfd94da900e5eba10f0cef67e013de50bf096495cbde431ae135` | Preservado intacto (`READ-ONLY`) |
| `01-MATRIZ-CORRESPONDENCIA-HISTORICA.md` | `2385` | `826632028458d9845946ad2185d5af3d04b3a29c52523f469b94bf517867615b` | Preservado intacto (`READ-ONLY`) |
| `02-BITACORA-GENERAL-ELABORACION.md` | `2826` | `f854aafd43748fe159ac6e549d44e05d343c133f06f06b2488a8a0201bafa2ca` | Preservado intacto (`READ-ONLY`) |
| `03-INFORME-CONTROL-CALIDAD.md` | `2934` | `c5d6de7699cf16c08913b0490f97bdb4a06cd59fb0f5c10c3366f711f0c73ad3` | Preservado intacto (`READ-ONLY`) |
| `04-LISTADO-CAMPOS-NO-DETERMINADOS.md` | `3421` | `e0bb853d5f8adbcf1cc6032e3218eb6ece5847f6365551585d646d60d9c528ca` | Preservado intacto (`READ-ONLY`) |
| `CAND-04-NUEVO-01.md` | `5039` | `a19cf29170cedec81cd4934fe1fd7c7ac7e6d7710d8a18e84772adfa56fb1993` | Preservado intacto (`READ-ONLY`) |
| `CAND-05-NUEVO-01.md` | `5014` | `a85be84b347dee92d3b3adf46653d9febede49300f0c4d96374629076b5295db` | Preservado intacto (`READ-ONLY`) |
| `R1-NUEVO-01.md` | `86870` | `2427deb9d8abee2172c7159b4a894c31dead8f89b0ff03b2130a6c90bccdcdf6` | Preservado intacto (`READ-ONLY`) |
| `R2-NUEVO-01.md` | `73136` | `a125342b0731b84cf744415e107abb46ba0cf0c5459a49eae5f280622c917643` | Preservado intacto (`READ-ONLY`) |
| `R3-NUEVO-01.md` | `108128` | `d4c60abd685860c840c039554bf8f5973ca5deb5671ae19ea44a4baa205709ce` | Preservado intacto (`READ-ONLY`) |

---

## 5. RESULTADO DE LA COMPARACIÓN ESTRUCTURAL

- **Cantidad de registros en matriz:** `138` en `NV01-NUEVO-01.md` (líneas `39–176`) y `138` en `NV01-NUEVO-02.md` (líneas `60–197`).
- **Identificadores y orden:** Secuencia completa, única y en orden estrictamente idéntico: `NREG-001` a `NREG-136` (`136` registros), seguidos de `IT-06` e `IT-07` (`2` registros). No existen filas duplicadas, omitidas, desplazadas ni asignadas a identificadores erróneos.
- **Estructura de columnas:** Exactamente `10` columnas en el encabezado y en cada una de las `138` filas de ambos documentos (`COL_COUNTS = {10}`), con encabezados idénticos (`NV01-NUEVO-01.md` línea `37`; `NV01-NUEVO-02.md` línea `58`):

| Índice | Nombre exacto de columna | Estado respecto a `NV01-NUEVO-01.md` | Origen estructural | Análisis de contenido |
| :--- | :--- | :--- | :--- | :--- |
| `0` | `ID Registro` | Conservada sin cambios (`0/138` diffs) | Preexistente | Coincidencia exacta en las `138` filas. |
| `1` | `Elemento Documental` | Conservada sin cambios (`0/138` diffs) | Preexistente | Coincidencia exacta en las `138` filas. |
| `2` | `Naturaleza Documental` | Conservada sin cambios (`0/138` diffs) | Preexistente | Coincidencia exacta en las `138` filas. |
| `3` | `Disponibilidad` | Conservada sin cambios (`0/138` diffs) | Preexistente | Coincidencia exacta en las `138` filas. |
| `4` | `Integridad` | Conservada sin cambios (`0/138` diffs) | Preexistente | Coincidencia exacta en las `138` filas (`112` texto, `24` binario, `2` `NO_DETERMINADO`). |
| `5` | `Rol dentro del Expediente` | Conservada sin cambios (`0/138` diffs) | Preexistente | Coincidencia exacta en las `138` filas. |
| `6` | `Evidencia Disponible` | **Ampliada / modificada (`138/138` diffs)** | **Preexistente** | Ver detalle en secciones 6, 7 y 9. |
| `7` | `Fuente de Información` | Conservada sin cambios (`0/138` diffs) | Preexistente | Coincidencia exacta en las `138` filas. |
| `8` | `Observaciones y Limitaciones` | **Modificada (`138/138` diffs)** | **Preexistente** | Ver detalle crítico/menor en Sección 6 y Hallazgo `AUD-NV01-02-01`. |
| `9` | `Estado de Determinación de Campos` | Conservada sin cambios (`0/138` diffs) | Preexistente | Coincidencia exacta en las `138` filas. |

### Respuesta a puntos 4.8 y 4.9 sobre las dos columnas no incluidas entre las ocho invariantes
Las dos columnas no incluidas entre las ocho columnas preservadas sin cambios que mencionó el informe `INFORME-RECT-NV01-02` son las columnas **`6` (`Evidencia Disponible`)** y **`8` (`Observaciones y Limitaciones`)**. Ambas columnas **son preexistentes** en `NV01-NUEVO-01.md` (no son columnas nuevas) y fueron **modificadas en las 138 filas** conforme al alcance general de `RECT-10`, aunque con una pérdida localizada de detalle textual en la columna `8` de los `24` archivos binarios (Hallazgo `AUD-NV01-02-01`) y subespecificación en `CHG-NV01-03` (Hallazgo `AUD-NV01-02-02`).

---

## 6. RESULTADO DE LA REVISIÓN DE LAS 138 FILAS

1. **Registros `NREG-001` a `NREG-136` — Columna `Evidencia Disponible` (`6`):**
   - Los `112` archivos de texto legible conservan literalmente su descripción de tamaño en bytes y líneas (`Archivo de texto legible en disco: <B> bytes, <L> líneas;`) verificada al 100% contra disco (`BYTES_MISMATCH = 0`, `LINES_MISMATCH = 0`).
   - Los `24` archivos binarios (`NREG-020` a `NREG-029`, `NREG-032`, `NREG-039` a `NREG-051`) conservan literalmente su descripción de bytes (`Archivo binario en disco: <B> bytes;`), verificada al 100% contra disco (`BYTES_MISMATCH = 0`).
   - En los `136` registros se reemplazó el hash truncado a 16 caracteres (`SHA-256 actual (2026-11-21): <16hex>...`) por el digest completo de 64 caracteres hexadecimales minúsculos calculado en disco el `2026-11-22`, consignando explícitamente tanto su coincidencia con el prefijo de 16 caracteres registrado en `NV01-NUEVO-01.md` como su pertenencia a **Categoría b) SHA-256 actual calculado** y **Categoría c) SHA-256 histórico no disponible (NO DETERMINADO)**.
2. **Registros `NREG-001` a `NREG-136` — Columna `Observaciones y Limitaciones` (`8`):**
   - En los `112` registros de texto, el contenido original (`"Integridad medida sobre archivo actual en disco; autenticidad y estado histórico previo: NO DETERMINADO."`) fue ampliado consistentemente para aclarar que la medición en disco corresponde únicamente al momento de verificación (`2026-11-22`), que no acredita integridad histórica, autenticidad ni `READ-ONLY` previo, y que se clasifica en Categorías `b` y `c`.
   - **Discrepancia localizada detectada (`AUD-NV01-02-01`):** En `NV01-NUEVO-01.md`, los `24` registros binarios (`Integridad = BINARIO_EN_DISCO_NO_AUDITADO_INTERNAMENTE`) tenían una redacción distinta en la columna `8`: `"Archivo binario presente en disco sin auditoría interna de payload ni trazabilidad histórica original (NO DETERMINADO)."`. En `NV01-NUEVO-02.md`, dicha redacción fue reemplazada uniformemente por el mismo texto de los `112` archivos de texto, omitiéndose en esa columna la frase específica `"sin auditoría interna de payload"` (aunque dicha condición permanece en la columna `4` `Integridad` y en la columna `6` `Evidencia Disponible`).
3. **Registros `IT-06` e `IT-07`:** Ver análisis específico en la Sección 9 de este informe.

---

## 7. RESULTADO DE LA VERIFICACIÓN DE HASHES

En el entorno de ejecución (`/app/applet`) se dispone de acceso directo a los `136` archivos físicos referenciados (`NREG-001` a `NREG-136`), por lo que la auditoría recalculó directamente el SHA-256 sobre los bytes reales de cada archivo:

- **Correspondencia de ruta y nombre (`Elemento Documental` y `Fuente de Información`):** `136/136` coinciden exactamente con archivos existentes en `/app/applet` (`FUENTE_MISMATCH = []`).
- **Disponibilidad física en disco:** `136/136` presentes y legibles como archivos regulares.
- **Formato y longitud de hash en `NV01-NUEVO-02.md`:** `136/136` cumplen exactamente `64` caracteres hexadecimales minúsculos (`[0-9a-f]{64}`).
- **Coincidencia criptográfica directa disco vs. `NV01-NUEVO-02.md`:** **`136/136` coinciden al 100%** (`SHA_FAIL = []`).
- **Coincidencia de primeros 16 caracteres disco vs. prefijo en `NV01-NUEVO-01.md`:** **`136/136` coinciden al 100%** (`PREFIX_FAIL = []`).
- **Separación conceptual de categorías:**
  - `a) SHA-256 histórico acreditado`: **`0` registros** (correcto; no hay hashes históricos acreditados).
  - `b) SHA-256 actual calculado`: **`136` registros** (`NREG-001` a `NREG-136`).
  - `c) SHA-256 histórico no disponible`: **`138` registros** (`NREG-001` a `NREG-136`, `IT-06`, `IT-07`).
  - `d) Archivo no verificable`: **`2` registros** (`IT-06`, `IT-07`).
- **Advertencia verificada:** `NV01-NUEVO-02.md` (Secciones `1.3` y `3.1`) explicita correctamente que estos hashes actuales **no** acreditan integridad histórica, autenticidad original ni `READ-ONLY` previo.

---

## 8. RESULTADO DEL EXAMEN DEL CORTE DOCUMENTAL

1. **Comprobación física independiente del árbol `/app/applet`:** Al recorrer `/app/applet` excluyendo `node_modules`, `.git`, `dist` y `docs/rec-doc-01-nuevo/`, existen en disco exactamente **`136` archivos**, coincidentes uno a uno con `NREG-001` a `NREG-136` (`EXTRA ON DISK = []`, `MISSING = []`).
2. **Evaluación de criterios `6.1` a `6.8` en `NV01-NUEVO-02.md` (`§1.2`, `§1.4` y `§3.3`):**
   - Declara expresamente el universo físico de `136` archivos (`6.1`: Cumplido).
   - Explica la delimitación sobre el árbol `/app/applet` previo a `docs/rec-doc-01-nuevo/` (`6.2`: Cumplido).
   - Identifica expresamente las cuatro exclusiones: `node_modules`, `.git`, `dist` y `docs/rec-doc-01-nuevo/` (`6.3`: Cumplido).
   - Explica que la exclusión de los `11` documentos iniciales del paquete y de `NV01-NUEVO-02.md` responde a una delimitación temporal y metodológica, no a una omisión accidental (`6.4`: Cumplido).
   - No presenta la fecha declarada (`2026-11-21` en `NV01-NUEVO-01.md`) ni el `mtime` local (`2026-11-22T14:09:27.265907`) como hecho histórico acreditado (`6.5`: Cumplido).
   - Mantiene expresamente como `NO DETERMINADO` el instante histórico exacto del corte original (`6.6`: Cumplido).
   - Distingue entre fecha declarada de origen (`2026-11-21`), `mtime` local de archivo y fecha de rectificación (`2026-11-22`), con la observación menor de que el `mtime` no especifica explícitamente la zona horaria `UTC` (`6.7`: Cumplido con observación `AUD-NV01-02-03`).
   - No incorpora los archivos nuevos del paquete dentro del universo de `136` (`6.8`: Cumplido).

---

## 9. RESULTADO DEL EXAMEN DE `IT-06` E `IT-07`

Inspeccionadas íntegramente las líneas `196–197` de `NV01-NUEVO-02.md` frente a las líneas `175–176` de `NV01-NUEVO-01.md`:
- No se asigna ningún archivo físico, ruta ni hash calculado a `IT-06` ni a `IT-07`.
- `Naturaleza Documental`, `Disponibilidad`, `Integridad`, `Rol dentro del Expediente`, `Fuente de Información` y `Estado de Determinación de Campos` permanecen idénticos a `NV01-NUEVO-01.md`.
- Tanto en `Evidencia Disponible` como en `Observaciones y Limitaciones` consta de manera inequívoca **`NO VERIFICABLE / NO DISPONIBLE`**, clasificado coherentemente en **Categoría c) SHA-256 histórico no disponible** y **Categoría d) Archivo no verificable**.
- No existe contradicción interna entre `Evidencia Disponible`, `Observaciones y Limitaciones`, `§1.3`, `§1.4` y `§3.4`; la correspondencia histórica con archivos temáticos de `/app/applet` permanece abierta como `NO DETERMINADO`.
- No se detectó en el entorno ninguna evidencia primaria histórica nueva que permita modificar esta clasificación.

---

## 10. RESULTADO DEL CONTROL DE CAMBIOS (`CHG-NV01-01` a `CHG-NV01-04`)

Contrastada la Sección `4` (`NV01-NUEVO-02.md`, líneas `207–214`) contra todas las diferencias textuales reales entre `NV01-NUEVO-01.md` y `NV01-NUEVO-02.md`:

| ID Cambio | Evaluación de campos obligatorios (6 campos presentes) | Correspondencia con diferencias reales | Observaciones detectadas |
| :--- | :--- | :--- | :--- |
| `CHG-NV01-01` | Ubicación, Situación anterior, Situación nueva, Justificación, Evidencia, Resultado presentes (`Sí`) | Refleja verazmente actualización de título, `Versión / Revisión: 02`, `Documento de origen`, fecha de rectificación, comando y estado pendiente | Incluye cambio de metadatos `Subtítulo` (`rectificado`), `Fecha de elaboración del documento de origen` y `Régimen operativo`. Conforme. |
| `CHG-NV01-02` | 6 campos presentes (`Sí`) | Refleja verazmente la adición de `§1.2` y actualización de `§3` | No menciona explícitamente la `Sección 1.4` en `Ubicación`, donde también se agregó el desglose `112/24` y la exclusión de los `12` docs de `docs/rec-doc-01-nuevo/` (Hallazgo `AUD-NV01-02-02`). |
| `CHG-NV01-03` | 6 campos presentes (`Sí`) | Refleja verazmente el reemplazo de hashes truncados por 64 hex, tabla `§1.3` y marcado de `IT-06`/`IT-07` | Describe cambio en `Evidencia Disponible` e `IT-06`/`IT-07`, sin precisar explícitamente que la columna `Observaciones y Limitaciones` fue reescrita en los `136` `NREG` (ni la supresión de la frase sobre payload binario en las `24` filas) (Hallazgos `AUD-NV01-02-01` y `AUD-NV01-02-02`). |
| `CHG-NV01-04` | 6 campos presentes (`Sí`) | Refleja verazmente la creación de `§4` y `§5` y la preservación SHA-256 verificada | Evidencia reproducible mediante verificación directa de los 11 archivos originales. Conforme. |

**Síntesis de control de cambios (A–E):**
- **A. Cambios declarados ejecutados:** Todos (`CHG-NV01-01` a `CHG-NV01-04`) se corresponden con modificaciones realmente ejecutadas.
- **B. Cambios realizados no documentados o subdocumentados:** Modificación de `Observaciones y Limitaciones` en los `136` `NREG` (y pérdida localizada de la cláusula de payload en `24` binarios) y adiciones cuantitativas en `§1.4` no nombradas expresamente en `Ubicación` de `CHG-NV01-02`/`CHG-NV01-03`.
- **C. Justificaciones insuficientes:** Ninguna respecto al fondo de `RECT-10`.
- **D. Evidencias no reproducibles:** Ninguna; todas las evidencias de entorno actual son reproducibles directamente sobre disco (`2026-11-22`).
- **E. Cambios que excedan el alcance de `RECT-10`:** Ninguno; no se alteró clasificación documental base, no se reconstruyó contenido histórico ni se intervinieron otros archivos.

---

## 11. MATRIZ DE HALLAZGOS

| ID de hallazgo | Criterio evaluado | Ubicación exacta | Evidencia observada | Resultado | Clasificación | Impacto | Recomendación |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `AUD-NV01-02-01` | Conservación de información original en columnas modificadas (Sección `4.5–4.7`, `6`) | `NV01-NUEVO-02.md`, Sección `2`, columna `Observaciones y Limitaciones`, registros binarios `NREG-020`..`NREG-029`, `NREG-032`, `NREG-039`..`NREG-051` (`24` filas) | En `NV01-NUEVO-01.md`, estas `24` filas indicaban: `"Archivo binario presente en disco sin auditoría interna de payload ni trazabilidad histórica original (NO DETERMINADO)."`. En `NV01-NUEVO-02.md`, se reemplazó por el texto uniforme aplicado a los `112` textos legibles, perdiendo en esa columna la precisión `"sin auditoría interna de payload"` (aunque se mantiene en `Integridad` = `BINARIO_EN_DISCO_NO_AUDITADO_INTERNAMENTE` y en `Evidencia Disponible`). | Hallazgo localizado sin afectación a correspondencia ni hashes | **MENOR** | Bajo: la naturaleza binaria sin auditoría interna sigue visible en columnas `Integridad` y `Evidencia Disponible`, pero se perdió un matiz descriptivo en `Observaciones y Limitaciones`. | En una eventual revisión `03` futura (no ahora), reincorporar la cláusula de ausencia de auditoría interna de payload en `Observaciones y Limitaciones` de los `24` registros binarios. |
| `AUD-NV01-02-02` | Completitud y granularidad del Control de Cambios (Sección `8`, `4.8`) | `NV01-NUEVO-02.md`, Sección `4`, filas `CHG-NV01-02` y `CHG-NV01-03` (líneas `212–213`), respecto de `§1.4` (líneas `48–54`) y Sección `2` col. `Observaciones y Limitaciones` | `CHG-NV01-03` no nombra explícitamente que la columna `Observaciones y Limitaciones` también fue modificada en los `136` `NREG` ni refiere la sustitución textual de los `24` binarios; `CHG-NV01-02` no lista la `Sección 1.4` en `Ubicación` pese al agregado del desglose `112/24` y la línea de `12` docs excluidos. | Trazabilidad mejorable en descripción de alcance por columna/subsección | **OBSERVACIÓN** | Mínimo: todo lo ejecutado pertenece a `RECT-10` y es verificable en disco, sin modificaciones fuera de alcance. | Especificar explícitamente todas las columnas (`Evidencia Disponible` y `Observaciones y Limitaciones`) y subsecciones (`1.4`) modificadas en futuras tablas de Control de Cambios. |
| `AUD-NV01-02-03` | Precisión cronológica de marcas temporales locales (Sección `6.5–6.7`) | `NV01-NUEVO-02.md`, `§1.2` punto 1 (línea `30`), `§3.2` (línea `202`) y `§4` `CHG-NV01-02` (línea `212`) | La marca `mtime` `2026-11-22T14:09:27.265907` se cita sin sufijo horario (`UTC` / `+00:00`), pese a coexistir en el entorno con hora local de metadatos `-08:00`. | Falta de indicación explícita de huso horario en `mtime` | **OBSERVACIÓN** | Mínimo: el documento mantiene correctamente `NO DETERMINADO` el instante histórico exacto y no confunde fechas. | Incluir siempre sufijo ISO-8601 (`UTC` / `+00:00` o `-08:00`) al registrar marcas `mtime` del sistema de archivos. |
| `AUD-NV01-02-04` | Verificabilidad de atributos históricos e identificación física de `IT-06`/`IT-07` (Sección `5.J–K`, `6.6`, `7`) | `NV01-NUEVO-02.md`, `§1.2`, `§1.3` (Cat. `a=0`, `c=138`, `d=2`), `§2` (`IT-06`, `IT-07`), `§3` puntos `1–4` | No existen en `/app/applet` hashes históricos originales, bitácoras externas firmadas de `READ-ONLY` histórico ni archivos primarios físicos asignables inequívocamente a `IT-06`, `IT-07` o `IT-01..IT-73`. | Correctamente declarado como indeterminado en el documento | **NO VERIFICABLE** | Impide validar históricamente el estado anterior al entorno actual de `/app/applet`, sin invalidar el inventario actual rectificado. | Mantener abiertas estas indeterminaciones como `NO DETERMINADO` hasta eventual aportación externa de antecedentes históricos acreditados. |

*Nota explícita por criterio sin hallazgos adversos:* No se detectaron hallazgos críticos ni mayores en correspondencia de los `138` registros, unicidad y orden de identificadores, estructura de `10` columnas, exactitud de los `136` SHA-256 actuales contra disco ni contra los prefijos de `16` caracteres de `NV01-NUEVO-01.md`, delimitación física del árbol `/app/applet`, tratamiento de `IT-06`/`IT-07`, metadatos obligatorios de versión `02` ni conservación de originales.

---

## 12. LIMITACIONES

1. **Ausencia de evidencia histórica externa:** Esta auditoría no puede verificar integridad histórica original, autenticidad histórica, cumplimiento histórico de `READ-ONLY`, instante histórico exacto del corte original ni equivalencia física histórica de `IT-06`, `IT-07` o `IT-01..IT-73` (**`NO VERIFICABLE`**), por inexistencia de registros históricos acreditados en `/app/applet`.
2. **Alcance estrictamente acotado:** Esta auditoría evaluó únicamente `NV01-NUEVO-02.md` frente a `NV01-NUEVO-01.md` y `/app/applet`. No auditó `R1-NUEVO-01.md`, `R2-NUEVO-01.md`, `R3-NUEVO-01.md`, `CAND-04-NUEVO-01.md`, `CAND-05-NUEVO-01.md` ni los documentos `00` a `04`.
3. **Carácter técnico-documental interno:** Esta auditoría no constituye certificación externa ni peritaje criptográfico forense con terceros.

---

## 13. DICTAMEN INDEPENDIENTE

### Dictamen emitido: **`B. CONFORME CON OBSERVACIONES`**

**Fundamentación del dictamen:**
- **Criterios esenciales cumplidos:**
  - Correspondencia estructural exacta de `138` registros (`NREG-001` a `NREG-136`, `IT-06`, `IT-07`) y `10` columnas en orden idéntico.
  - Preservación íntegra (`0` diferencias) de `8` columnas de identificación y clasificación base en las `138` filas.
  - Verificación criptográfica independiente en disco del **`100%` (`136/136`)** de los digests SHA-256 de `64` caracteres hexadecimales consignados en `NV01-NUEVO-02.md`, todos coincidentes además con los prefijos de `16` caracteres registrados en `NV01-NUEVO-01.md` y con los tamaños y líneas reales actuales.
  - Separación rigurosa de las 4 categorías (`a=0`, `b=136`, `c=138`, `d=2`) sin presentar hashes actuales como históricos.
  - Delimitación explícita y verificada en disco del corte de `136` archivos frente a `node_modules`, `.git`, `dist` y `docs/rec-doc-01-nuevo/`, manteniendo el instante histórico exacto como `NO DETERMINADO`.
  - Tratamiento inequívoco de `IT-06` e `IT-07` como `NO VERIFICABLE / NO DISPONIBLE`.
  - Metadatos completos de versión `02`, documento de origen, declaración de conservación del original y estado no autoaprobado (`VERSIÓN RECTIFICADA PENDIENTE DE AUDITORÍA`), con salto de línea final.
- **Criterios incumplidos:** Ninguno de nivel crítico o mayor (`0` hallazgos `CRÍTICO`, `0` hallazgos `MAYOR`). Se registró `1` hallazgo `MENOR` (`AUD-NV01-02-01`) por supresión de la frase sobre payload binario en la columna `8` de `24` filas y `2` `OBSERVACIÓN` (`AUD-NV01-02-02` y `AUD-NV01-02-03`) sobre granularidad de `CHG-NV01-02`/`03` y huso horario de `mtime`.
- **Criterios no verificables:** Atributos históricos previos al entorno actual (`AUD-NV01-02-04`: instante histórico exacto, SHA-256 históricos, `READ-ONLY` histórico previo, vinculación histórica de `IT-06`/`IT-07` y `IT-01..IT-73`), correctamente declarados `NO DETERMINADO` en `NV01-NUEVO-02.md`.
- **Evidencia de respaldo:** Scripts de verificación independientes ejecutados el `2026-11-22` directamente sobre los bytes de `NV01-NUEVO-01.md`, `NV01-NUEVO-02.md` y los `136` archivos físicos de `/app/applet`.

**Alcance del dictamen:** Este dictamen **`B. CONFORME CON OBSERVACIONES`** recae exclusivamente sobre la rectificación `RECT-10` plasmada en `NV01-NUEVO-02.md` y **no** equivale a la aprobación definitiva del paquete documental ni al cierre del expediente `REC-DOC-01`.

---

## 14. RECOMENDACIONES

1. **Conservación actual:** No ejecutar nuevas modificaciones automáticas sin instrucción expresa; esperar revisión del usuario sobre el hallazgo `MENOR` (`AUD-NV01-02-01`) para decidir si se acepta `NV01-NUEVO-02.md` con las observaciones registradas o si se autoriza en el futuro una versión `03` para restaurar la frase de payload en la columna `8` de los `24` registros binarios.
2. **Estándar para futuras rectificaciones de Ola 1 (`R1`, `R2`, `R3`):** Preservar todas las variantes textuales de `Observaciones y Limitaciones` por tipo de archivo (texto vs. binario) cuando se amplíen filas masivamente, listar expresamente cada columna y subsección tocada en el Control de Cambios y consignar siempre la zona horaria (`UTC` / desplazamiento ISO-8601) en marcas `mtime`.

---

## 15. DECLARACIÓN `READ-ONLY`

Durante toda la ejecución de `CMD-AUD-NV01-02-001` se operó en modalidad estrictamente **`READ-ONLY`** respecto de la totalidad del proyecto `PHARMATECH PRO` y del paquete `docs/rec-doc-01-nuevo/`:
- `NV01-NUEVO-01.md` no fue modificado (SHA-256 verificado antes y después: `fed60bac03ddbea291f551f75603ad554c0e8d5fc2d19f0334b387b228236fb7`).
- `NV01-NUEVO-02.md` no fue modificado (SHA-256 verificado antes y después: `d65dc9fb202d49ef93210e770767ddfed8d9c1b018889b4c63bef80cc1a1f08a`).
- Ninguno de los restantes `10` documentos de `docs/rec-doc-01-nuevo/`, ni código fuente, configuraciones, reglas de Firebase/Firestore, bases de datos o servicios externos fue modificado.
- El único archivo creado en el entorno es el presente informe `docs/rec-doc-01-nuevo/INFORME-AUD-NV01-02-001.md`.

---

## 16. DECLARACIÓN DE NO APROBACIÓN AUTOMÁTICA

La emisión de este informe y su dictamen **`B. CONFORME CON OBSERVACIONES`** sobre `NV01-NUEVO-02.md` no aprueban ni cierran automáticamente el expediente `REC-DOC-01`, no reemplazan la revisión y decisión del usuario, no equivalen a certificación externa ni peritaje criptográfico independiente y no autorizan iniciar `R1`, `R2`, `R3`, `CAND-04`, `CAND-05` ni la actualización del índice, bitácora, informe de control de calidad o listado de campos no determinados.

---

## 17. FECHA Y HORA DE AUDITORÍA

- **Fecha y hora de ejecución de comprobaciones en entorno:** `2026-11-22T19:48:24 UTC` (`2026-11-22T11:47:46-08:00` según metadato local de sesión).
- **Naturaleza de la marca temporal:** Corresponde exclusivamente al instante de ejecución de la presente auditoría independiente en el entorno actual y **no** acredita fecha histórica original de los antecedentes.

---

## 18. IDENTIFICACIÓN DE LA VERSIÓN DE LOS DOCUMENTOS EXAMINADOS

- **Documento original examinado:** `docs/rec-doc-01-nuevo/NV01-NUEVO-01.md` — Versión `01` (fecha declarada `2026-11-21`, `84566` bytes, `186` líneas, SHA-256 `fed60bac03ddbea291f551f75603ad554c0e8d5fc2d19f0334b387b228236fb7`).
- **Documento rectificado auditado:** `docs/rec-doc-01-nuevo/NV01-NUEVO-02.md` — Versión / Revisión `02` (fecha de rectificación `2026-11-22`, estado `VERSIÓN RECTIFICADA PENDIENTE DE AUDITORÍA`, `160903` bytes, `220` líneas, SHA-256 `d65dc9fb202d49ef93210e770767ddfed8d9c1b018889b4c63bef80cc1a1f08a`).
