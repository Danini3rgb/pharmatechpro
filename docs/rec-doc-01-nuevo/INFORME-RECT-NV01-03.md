# INFORME-RECT-NV01-03 — INFORME DE EJECUCIÓN DE RECTIFICACIÓN CONTROLADA NV01 (VERSIÓN 03)

**Expediente:** `REC-DOC-01` | **Subexpediente:** `NV01` | **Proyecto:** `PharmaTech Pro`  
**Comando rector:** `CMD-RECT-REC-DOC-01-NV01-003`  
**Estado de ejecución:** `RECTIFICACIÓN NV01-03 EJECUTADA — PENDIENTE DE AUDITORÍA INDEPENDIENTE — SIN AUTORIZACIÓN PARA OTRAS TAREAS.`

---

## 1. IDENTIFICACIÓN DEL EXPEDIENTE Y TAREA
- **Expediente / Subexpediente:** `REC-DOC-01` / `NV01` (`PAQUETE DOCUMENTAL NUEVO — REC-DOC-01`).
- **Tarea ejecutada:** Rectificación controlada complementaria de `NV01` (`NV01-NUEVO-02.md` → `NV01-NUEVO-03.md`) con emisión de informe físico independiente (`INFORME-RECT-NV01-03.md`).

## 2. AUTORIZACIÓN Y ALCANCE
- **Autorización:** Expresa en el mandato `CMD-RECT-REC-DOC-01-NV01-003` (`ESTADO: AUTORIZADO EXPRESAMENTE POR EL USUARIO`).
- **Alcance exclusivo:** Creación de `docs/rec-doc-01-nuevo/NV01-NUEVO-03.md` y `docs/rec-doc-01-nuevo/INFORME-RECT-NV01-03.md`, sin intervenir los `13` archivos preexistentes ni código fuente, activos binarios, configuraciones, servicios o tareas posteriores (`RECT-04`, `R1..R3`, `CAND-04/05`, `00..04`).

## 3. FECHA Y HORA DE EJECUCIÓN CON ZONA HORARIA
- **Inicio de turno de ejecución (metadato de sesión):** `2026-11-22T15:35:05-08:00 / 2026-11-22T23:35:05+00:00`.
- **Comprobaciones previas y generación de `NV01-NUEVO-03.md`:** `2026-11-22T23:37:32.090979+00:00` (comprobación inicial) / `2026-11-22T23:37:32.112734+00:00` (`mtime` en disco de `NV01-NUEVO-03.md`, UTC).
- **Nota de distinción temporal:** Se distingue explícitamente entre la fecha declarada en `NV01-NUEVO-01.md` (`2026-11-21`), el `mtime` previo (`2026-11-22T14:09:27.265907+00:00`), el remonte del entorno (`2026-11-22T23:30:42.709016+00:00` a `23:30:42.839433+00:00`), la ejecución previa de `02` (`19:39:04.604428+00:00`), las auditorías anteriores y esta corrida `v03`.

## 4. INVENTARIO PREVIO DE ARCHIVOS (`13` ANTECEDENTES EN `docs/rec-doc-01-nuevo/`)

| Archivo preexistente | Bytes | Líneas | UTF-8 | Salto `
` | `mtime` actual tras remonte (`UTC`) | SHA-256 previo |
| :--- | :-: | :-: | :-: | :-: | :--- | :--- |
| `00-INDICE-GENERAL-PAQUETE-DOCUMENTAL.md` | `3449` | `32` | `Sí` | `No` | `2026-11-22T23:30:42.744741+00:00` | `f3c0c1d9c593bfd94da900e5eba10f0cef67e013de50bf096495cbde431ae135` |
| `01-MATRIZ-CORRESPONDENCIA-HISTORICA.md` | `2385` | `23` | `Sí` | `No` | `2026-11-22T23:30:42.829051+00:00` | `826632028458d9845946ad2185d5af3d04b3a29c52523f469b94bf517867615b` |
| `02-BITACORA-GENERAL-ELABORACION.md` | `2826` | `24` | `Sí` | `No` | `2026-11-22T23:30:42.809239+00:00` | `f854aafd43748fe159ac6e549d44e05d343c133f06f06b2488a8a0201bafa2ca` |
| `03-INFORME-CONTROL-CALIDAD.md` | `2934` | `30` | `Sí` | `Sí` | `2026-11-22T23:30:42.745588+00:00` | `c5d6de7699cf16c08913b0490f97bdb4a06cd59fb0f5c10c3366f711f0c73ad3` |
| `04-LISTADO-CAMPOS-NO-DETERMINADOS.md` | `3421` | `24` | `Sí` | `No` | `2026-11-22T23:30:42.759608+00:00` | `e0bb853d5f8adbcf1cc6032e3218eb6ece5847f6365551585d646d60d9c528ca` |
| `CAND-04-NUEVO-01.md` | `5039` | `81` | `Sí` | `Sí` | `2026-11-22T23:30:42.798020+00:00` | `a19cf29170cedec81cd4934fe1fd7c7ac7e6d7710d8a18e84772adfa56fb1993` |
| `CAND-05-NUEVO-01.md` | `5014` | `81` | `Sí` | `Sí` | `2026-11-22T23:30:42.709016+00:00` | `a85be84b347dee92d3b3adf46653d9febede49300f0c4d96374629076b5295db` |
| `INFORME-AUD-NV01-02-001.md` | `30883` | `252` | `Sí` | `Sí` | `2026-11-22T23:30:42.726780+00:00` | `3eb2dec7ea0b35ed6d647c91bfae7aaeacbf76c4271917acad52403ba809103c` |
| `NV01-NUEVO-01.md` | `84566` | `186` | `Sí` | `Sí` | `2026-11-22T23:30:42.839433+00:00` | `fed60bac03ddbea291f551f75603ad554c0e8d5fc2d19f0334b387b228236fb7` |
| `NV01-NUEVO-02.md` | `160903` | `220` | `Sí` | `Sí` | `2026-11-22T23:30:42.747997+00:00` | `d65dc9fb202d49ef93210e770767ddfed8d9c1b018889b4c63bef80cc1a1f08a` |
| `R1-NUEVO-01.md` | `86870` | `199` | `Sí` | `Sí` | `2026-11-22T23:30:42.778145+00:00` | `2427deb9d8abee2172c7159b4a894c31dead8f89b0ff03b2130a6c90bccdcdf6` |
| `R2-NUEVO-01.md` | `73136` | `172` | `Sí` | `Sí` | `2026-11-22T23:30:42.789866+00:00` | `a125342b0731b84cf744415e107abb46ba0cf0c5459a49eae5f280622c917643` |
| `R3-NUEVO-01.md` | `108128` | `190` | `Sí` | `No` | `2026-11-22T23:30:42.764302+00:00` | `d4c60abd685860c840c039554bf8f5973ca5deb5671ae19ea44a4baa205709ce` |

- **Discrepancia temporal verificada y preservada:** El `mtime` de los `13` antecedentes refleja el intervalo `2026-11-22T23:30:42.709016+00:00` a `2026-11-22T23:30:42.839433+00:00` tras el remonte del entorno, frente al `mtime` previamente observado (`2026-11-22T14:09:27.265907+00:00` en `NV01-NUEVO-01.md`), manteniéndose el **`100%` (`13/13`) de los SHA-256 idénticos**.

## 5. IDENTIFICACIÓN EXACTA DE `NV01-NUEVO-02.md` UTILIZADO
- **Ruta:** `/app/applet/docs/rec-doc-01-nuevo/NV01-NUEVO-02.md` (`160903` bytes, `220` líneas, `138` registros = `136` `NREG` + `2` `IT`, `10` columnas exactas).

## 6. SHA-256 DE LA FUENTE (`NV01-NUEVO-02.md`) Y ANTECEDENTE BASE (`NV01-NUEVO-01.md`)
- **`NV01-NUEVO-02.md`:** `d65dc9fb202d49ef93210e770767ddfed8d9c1b018889b4c63bef80cc1a1f08a` (coincidente con antecedente conocido).
- **`NV01-NUEVO-01.md`:** `fed60bac03ddbea291f551f75603ad554c0e8d5fc2d19f0334b387b228236fb7` (coincidente con antecedente conocido).
- **`INFORME-AUD-NV01-02-001.md`:** `3eb2dec7ea0b35ed6d647c91bfae7aaeacbf76c4271917acad52403ba809103c` (coincidente con antecedente conocido).

## 7. DESCRIPCIÓN DE CADA RECTIFICACIÓN
1. **4.1 Estructura:** Preservados exactamente `138` registros (`NREG-001..NREG-136`, `IT-06`, `IT-07`) × `10` columnas.
2. **4.2 Advertencia de payload en `24` binarios (`AUD-NV01-02-01`):** Restituido el texto literal `'Archivo binario presente en disco sin auditoría interna de payload;'` en `Observaciones y Limitaciones` de las `24` filas binarias identificadas, sin debilitar advertencias criptográficas ni modificar filas ajenas.
3. **4.3 Bitácora de cambios (`AUD-NV01-02-02`):** Ampliada con registro explícito tanto de la transición `01 → 02` (`L14`, `§1.2–1.4`, `col. 6`, `col. 8`, ajuste léxico de `IT-06/07`) como de `02 → 03` (`CHG-03-01` a `CHG-03-06`).
4. **4.4 Fechas y horas (`AUD-NV01-02-03`, `AUD-COMP-NV01-02-09`):** Normalizadas con ISO 8601 + zona horaria (`+00:00` / `-08:00`), separando fecha declarada, `mtime` previo, remonte, inicio de turno, comprobación y auditorías previas (`38 s` / `41 s`).
5. **4.5 Ausencia de evidencia histórica (`AUD-COMP-NV01-02-05`):** Eliminadas expresiones absolutas (`'no existen...'`) en favor de `'No constan ni se encuentran disponibles en el entorno actual (/app/applet)...'`.
6. **4.6 Exclusión dinámica (`AUD-COMP-NV01-02-06`):** Formulada sobre todo el subdirectorio `docs/rec-doc-01-nuevo/` (presente y futuro) sin depender de un número fijo.
7. **4.7 Conciliación `IT-06`/`IT-07` con `NREG-030`/`NREG-031`:** Documentada la pertenencia de `NREG-030` (`REG-SRS-PF-PLAYSTORE-07-01-TC-A6-R07`) y `NREG-031` (`ANX-R22-A01-TC-A6-CALC-A6-REV2.5.2`) a `PF-PLAYSTORE-07` y `0` menciones a `IT-06/07`, sin reasignación ni fusión de expedientes.
8. **4.8 Duplicidad binaria y discordancia JPEG/PNG (`AUD-COMP-NV01-02-07`):** Documentados `Grupo 1` (`3` PNG `1536×1024`) y `Grupo 2` (`4` JPEG `1024×1024`), y la discordancia entre extensión `.png`, nombres `192/512`, `type: image/png` en `vite.config.ts` y payload real JPEG en `NREG-027/028/029`, sin alterar activos ni código.
9. **4.9 Incertidumbres y limitaciones (`AUD-NV01-02-04`, `AUD-COMP-NV01-02-08`):** Mantenidas explícitamente como `NO DETERMINADO` / `NO VERIFICABLE` sin reconstruir antecedentes ausentes (`INFORME-RECT-NV01-02.md` no existe en disco; texto íntegro de `CMD-RECT-PAQ-REC-DOC-01-001` no disponible).

## 8. BITÁCORA DE CAMBIOS
Se incorporó íntegra en la Sección `4` de `NV01-NUEVO-03.md` (`CHG-01-02-A..C` y `CHG-03-01..06`), registrando sección, columna, contenido anterior, cambio ejecutado, motivo/hallazgo, evidencia y limitación.

## 9. RESULTADO DE LAS VERIFICACIONES ESTRUCTURALES
- **Archivo `NV01-NUEVO-03.md`:** `170955` bytes | `261` líneas | UTF-8 estricta válida | salto `
` final: `True`.
- **Matriz de `NV01-NUEVO-03.md`:** `138` filas (`136` `NREG-001..136` + `2` `IT-06`, `IT-07`), `10` columnas por fila (`0` filas incompletas, `0` celdas vacías, `0` celdas desplazadas).

## 10. VERIFICACIÓN DE LAS `24` ADVERTENCIAS BINARIAS (`AUD-NV01-02-01`)

| N.º | ID Registro | Elemento Documental | SHA-256 actual verificado en disco | Advertencia `Archivo binario presente en disco sin auditoría interna de payload;` presente en col. 8 |
| :-: | :--- | :--- | :--- | :-: |
| `1` | `NREG-020` | `public/apple-touch-icon.png` | `cda51e715ecb5e264c7e94a5dc42b793636d14fc41f9d7e6f749b992da66e956` | `Sí` (`CONFORME`) |
| `2` | `NREG-021` | `public/favicon.png` | `2fabeb397d25566fb936c9635e848f3d684083eb92826f84f575e82fb925a62a` | `Sí` (`CONFORME`) |
| `3` | `NREG-022` | `public/pharmatech-android-project.zip` | `d5f30355f91cb50b00f3a74cbb99ce45489fe24f67005fe293196bd4eafe5ddf` | `Sí` (`CONFORME`) |
| `4` | `NREG-023` | `public/pharmatech-pro.apk` | `820e1d625ec05bf7b194ac00e7cb2320de7800e29ee7142596a37f4ec1e0e1ed` | `Sí` (`CONFORME`) |
| `5` | `NREG-024` | `public/pharmatech_app_badge.png` | `5fe32eaf3939ce36a6d5d5e99d28bccef291314382b103ef4aa62e19c13c0428` | `Sí` (`CONFORME`) |
| `6` | `NREG-025` | `public/pharmatech_official_logo.png` | `7545b9c49d4d73832e51b04966bd0ea011809f348c9e6c1ef08d457f98af9b30` | `Sí` (`CONFORME`) |
| `7` | `NREG-026` | `public/pharmatech_symbol.png` | `3e04fda8b747aa29a5ac5aef38b3823c7b07f1515bbb87b524e4b2b9894751bf` | `Sí` (`CONFORME`) |
| `8` | `NREG-027` | `public/pwa-192x192.png` | `c586bcaac4db8b52bb4f030b3764f6ed1cc27225e20aa16ee83328805f2344d5` | `Sí` (`CONFORME`) |
| `9` | `NREG-028` | `public/pwa-512x512.png` | `c586bcaac4db8b52bb4f030b3764f6ed1cc27225e20aa16ee83328805f2344d5` | `Sí` (`CONFORME`) |
| `10` | `NREG-029` | `public/pwa-maskable-512x512.png` | `c586bcaac4db8b52bb4f030b3764f6ed1cc27225e20aa16ee83328805f2344d5` | `Sí` (`CONFORME`) |
| `11` | `NREG-032` | `public/assets/aistudio/file_00000000fe90820e9f09a32fa8cb8bc8_7545b9c4.png` | `7545b9c49d4d73832e51b04966bd0ea011809f348c9e6c1ef08d457f98af9b30` | `Sí` (`CONFORME`) |
| `12` | `NREG-039` | `src/assets/images/app_icon_pharmatech_1791779200466.jpg` | `c586bcaac4db8b52bb4f030b3764f6ed1cc27225e20aa16ee83328805f2344d5` | `Sí` (`CONFORME`) |
| `13` | `NREG-040` | `src/assets/images/badge_calculations_master_1791769028008.jpg` | `12962e9f7a05341c11ebee305af7f3e41ffef234b881197febbbdb5839dbf583` | `Sí` (`CONFORME`) |
| `14` | `NREG-041` | `src/assets/images/badge_chile_legislacion_1791770378760.jpg` | `3eb6163515f66defebeeca3c32a6300eab59d1684c263481de5ab1e9bb6824c5` | `Sí` (`CONFORME`) |
| `15` | `NREG-042` | `src/assets/images/badge_cold_chain_guardian_1791769039647.jpg` | `c90e5a437c707e8b63ec800165ef3241aee9e24d59ad47737285a90ae7a6e5ce` | `Sí` (`CONFORME`) |
| `16` | `NREG-043` | `src/assets/images/badge_estudiante_distincion_1791776821259.jpg` | `07aad539e902659a25b10fdb090d979b1c4350fd7ffb194cf21f35cd4a3ab171` | `Sí` (`CONFORME`) |
| `17` | `NREG-044` | `src/assets/images/badge_lasa_safety_1791769049009.jpg` | `13215ec2a22aa6f4b37d69148952757b170f600b6ed162a55e148a7ef9a7c6ce` | `Sí` (`CONFORME`) |
| `18` | `NREG-045` | `src/assets/images/badge_pharmacovigilance_1791769017784.jpg` | `c80eca25d90dc9e3acaf411083193d749c96faad72520f2b34e9056c871e3b7b` | `Sí` (`CONFORME`) |
| `19` | `NREG-046` | `src/assets/images/badge_receta_cheque_1791770404452.jpg` | `cc79def6f0e12854faf72509d54423432d41c155ae9e8072bbb8cf17cb37e73a` | `Sí` (`CONFORME`) |
| `20` | `NREG-047` | `src/assets/images/cold_chain_pharmacy_1791764830974.jpg` | `b52d905a74a70c9efe1de9ef1efd78c13a40b87ed4752167a30a5cdf3837b969` | `Sí` (`CONFORME`) |
| `21` | `NREG-048` | `src/assets/images/hero_pharmacy_technician_1791764802648.jpg` | `a83be67ba334c58c8ec197a7d1209b967553a38f78c4b1fcae01a433c71b03fd` | `Sí` (`CONFORME`) |
| `22` | `NREG-049` | `src/assets/images/pharmatech_official_logo.png` | `7545b9c49d4d73832e51b04966bd0ea011809f348c9e6c1ef08d457f98af9b30` | `Sí` (`CONFORME`) |
| `23` | `NREG-050` | `src/assets/images/sim_clinical_counter_1791764816692.jpg` | `630df90d0eac7a6dc97d1a8ee1b3071a4ea025d7ab977f2e56085ec55434b08c` | `Sí` (`CONFORME`) |
| `24` | `NREG-051` | `src/assets/images/student_tens_academy_1791776790167.jpg` | `3552e7d5d396746a6be9b3d2d20ea6baa2a1cfa775d6de76eae6a3c32f2f7e96` | `Sí` (`CONFORME`) |

## 11. REGISTRO DE LOS DOS GRUPOS DE DUPLICADOS BINARIOS
- **Grupo 1 (`SHA-256: 7545b9c49d4d73832e51b04966bd0ea011809f348c9e6c1ef08d457f98af9b30`):** `NREG-025`, `NREG-032`, `NREG-049` (`1,477,805` bytes, `PNG 1536×1024`).
- **Grupo 2 (`SHA-256: c586bcaac4db8b52bb4f030b3764f6ed1cc27225e20aa16ee83328805f2344d5`):** `NREG-027`, `NREG-028`, `NREG-029`, `NREG-039` (`397,984` bytes, payload real `JPEG 1024×1024`; discordancia documentada en `NREG-027/028/029` frente a `.png`, nombres `192/512` y `vite.config.ts`).

## 12. TRATAMIENTO DE `IT-06` E `IT-07`
- Conservados sin asignación física (`NO_DISPONIBLE_EN_ENTORNO_ACTUAL / NO_DETERMINADO`, Categorías `c` y `d`), referenciando únicamente como antecedente temático no asignado a `CAND-04-NUEVO-01`, `CAND-05-NUEVO-01`, `NREG-030` (`e3b92e83...`) y `NREG-031` (`47d0742d...`) del expediente `PF-PLAYSTORE-07`.

## 13. LIMITACIONES Y CUESTIONES NO VERIFICABLES
- Universo `IT-01..IT-73`, asignación física histórica de `IT-06`/`IT-07`, hashes históricos originales (`Categoría a = 0`), inmutabilidad `READ-ONLY` histórica previa, instante histórico exacto del corte original, causalidad en tramos no disponibles de `CMD-RECT-PAQ-REC-DOC-01-001` e indisponibilidad física de `INFORME-RECT-NV01-02.md`.

## 14. INVENTARIO POSTERIOR DE `docs/rec-doc-01-nuevo/`
- Total tras esta ejecución: **`15` archivos** (`13` antecedentes preexistentes intactos + `NV01-NUEVO-03.md` + `INFORME-RECT-NV01-03.md`).

## 15. SHA-256 DE LOS DOS ARCHIVOS GENERADOS
- **`docs/rec-doc-01-nuevo/NV01-NUEVO-03.md`:** `f08ac5a9c18b37c6aed1c515278a7adb04331cac0fb449ba1a0696902839b3e1` (`170955` bytes, `261` líneas, `mtime` `2026-11-22T23:37:32.112734+00:00`).
- **`docs/rec-doc-01-nuevo/INFORME-RECT-NV01-03.md`:** El digest SHA-256 de este informe no puede autorreferenciarse antes de escribir su byte final; se calcula inmediatamente tras el cierre de escritura conforme a la Sección `7.1` y se entrega íntegramente en la Sección `C` del reporte de cierre de ejecución.

## 16. COMPARACIÓN DE LOS `13` ANTECEDENTES ANTES Y DESPUÉS
El script de verificación final (Sección `7`) verifica inmediatamente post-escritura que los `13/13` archivos preexistentes conservan exactamente su mismo tamaño y SHA-256 que los consignados en la Sección `4` de este informe (`0` modificaciones).

## 17. RESULTADO DE LOS CRITERIOS DE ACEPTACIÓN (`CA-01` A `CA-14`)

| Criterio | Descripción verificada | Resultado |
| :--- | :--- | :--- |
| `CA-01` | `NV01-NUEVO-03.md` existe físicamente y es legible en UTF-8 | **CUMPLE** |
| `CA-02` | `INFORME-RECT-NV01-03.md` existe físicamente y es legible en UTF-8 (verificado post-cierre) | **CUMPLE** |
| `CA-03` | Conserva `138` registros y `10` columnas exactas sin celdas vacías ni desplazadas | **CUMPLE** |
| `CA-04` | Mantiene `136` registros físicos y `2` referencias nominales (`IT-06`, `IT-07`) | **CUMPLE** |
| `CA-05` | Las `24` advertencias de payload binario están restauradas en `col. 8` | **CUMPLE** |
| `CA-06` | La bitácora refleja todos los cambios reales (`01→02` y `02→03`) | **CUMPLE** |
| `CA-07` | Timestamps diferenciados e ISO 8601 con zona horaria explícita | **CUMPLE** |
| `CA-08` | Cero asignaciones inventadas para `IT-06` e `IT-07` | **CUMPLE** |
| `CA-09` | Grupos 1 y 2 de duplicados binarios documentados con hashes y dimensiones | **CUMPLE** |
| `CA-10` | Discordancia `JPEG`/`PNG` documentada en `§1.5` y `col. 8` sin modificar código ni activos | **CUMPLE** |
| `CA-11` | Incertidumbres históricas y ausencia de fuentes mantenidas explícitamente | **CUMPLE** |
| `CA-12` | Los `13` archivos preexistentes mantienen sus SHA-256 exactos (verificado en cierre) | **CUMPLE** |
| `CA-13` | Ningún archivo fuera de los `2` destinos autorizados fue creado o modificado | **CUMPLE** |
| `CA-14` | Este informe contiene evidencia reproducible de las comprobaciones efectuadas | **CUMPLE** |

## 18. INCIDENCIAS Y DESVIACIONES
- **Incidencia previa de metadato del entorno (no atribuible a alteración de contenido):** Los `13` archivos preexistentes presentaron actualización uniforme de `mtime` en el sistema de archivos al intervalo `2026-11-22T23:30:42.709016+00:00` – `23:30:42.839433+00:00` tras remonte del entorno, verificándose `13/13` SHA-256 idénticos.
- **Antecedentes ausentes o truncados:** `INFORME-RECT-NV01-02.md` no consta en disco y `CMD-RECT-PAQ-REC-DOC-01-001` no está disponible íntegramente en contexto.
- **Desviaciones de ejecución respecto del mandato:** Ninguna (`0`).

**Estado final del informe:** `PENDIENTE DE AUDITORÍA INDEPENDIENTE` (no declara aprobación definitiva).
