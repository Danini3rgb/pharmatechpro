# CAND-05-NUEVO-01 — FICHA DE ESPECIFICACIÓN Y CONTROL DOCUMENTAL DEL ELEMENTO IT-07

**Expediente:** `REC-DOC-01`  
**Paquete:** `PAQUETE DOCUMENTAL NUEVO — REC-DOC-01`  
**Subtítulo:** Ficha nueva desde cero para el elemento nominal IT-07 sin reutilización de hashes ni contenidos históricos no acreditados  
**Fecha de elaboración desde cero:** `2026-11-21`  
**Régimen operativo:** Elaboración desde cero basada exclusivamente en información verificable en el entorno actual (`/app/applet`)  
**Estado documental obligatorio:**  
`DOCUMENTO NUEVO — ELABORACIÓN DESDE CERO — NO EQUIVALENTE AL ORIGINAL HISTÓRICO — PENDIENTE DE REVISIÓN INDEPENDIENTE.`

---

## 1. IDENTIFICACIÓN DEL ELEMENTO

- **Identificador de ficha nueva:** `CAND-05-NUEVO-01`

- **Identificador de elemento relacionado:** `IT-07`

- **Expediente:** `REC-DOC-01`

- **Fecha de elaboración:** `2026-11-21`

- **Estado documental obligatorio:** `DOCUMENTO NUEVO — ELABORACIÓN DESDE CERO — NO EQUIVALENTE AL ORIGINAL HISTÓRICO — PENDIENTE DE REVISIÓN INDEPENDIENTE.`


## 2. RELACIÓN CON EL ELEMENTO DE MATRIZ

- Vinculación directa con el registro `IT-07` incluido en `NV01-NUEVO-01`, `R1-NUEVO-01`, `R2-NUEVO-01` y `R3-NUEVO-01`.

- En la instrucción de elaboración actual se vincula nominalmente `CAND-05-NUEVO-01` con `IT-07`.

- La correspondencia histórica con cualquier registro distinto o con la numeración completa `IT-01..IT-73` permanece `NO DETERMINADO`.


## 3. DESCRIPCIÓN TÉCNICA RESPALDADA EN EL ENTORNO ACTUAL

En `/app/applet` **no consta** ningún documento que identifique explícitamente por etiqueta cuál archivo físico corresponde al elemento histórico original `IT-06` o `IT-07`. No obstante, como antecedentes reales comprobables presentes hoy en el entorno actual relacionados con el módulo/subexpediente técnico de calculadoras clínicas (`TC-A6 / CALC-A6`), se registran los siguientes artefactos observables **sin afirmar identidad histórica**:

- **Candidato observable A (no asignado históricamente):** `public/assets/aistudio/Paste_November_12__2026_-_12_19PM_47d0742d` (`30.288` bytes, `1.288` líneas). Encabezado verificado en disco: `# PHARMATECH PRO — COMANDO ECHO — RECTIFICACIÓN INTEGRAL Y CONTROLADA REV.2.5.1 → REV.2.5.2` (`ANX-R22-A01-TC-A6-CALC-A6-REV2.5.2`, 20 secciones sobre entradas `EXP-01` a `EXP-42` y aritmética `INT64` / vectores numéricos). **Asignación a IT-07: NO DETERMINADA.**
- **Candidato observable B (implementación y respaldo actuales):** `src/components/ClinicalToolkit.tsx` (`2.135` líneas) y `src/components/ClinicalToolkit.tsx.backup` (`2.026` líneas). **Equivalencia histórica con IT-07: NO DETERMINADA.**

## 4. EVIDENCIAS DISPONIBLES EN EL ENTORNO ACTUAL

1. Mención nominal del par `CAND-05` ↔ `IT-07` en la instrucción vigente del usuario.

2. Presencia comprobada de 136 archivos físicos actuales en `/app/applet`, entre ellos `src/components/ClinicalToolkit.tsx` (2.135 líneas, 114.394 bytes), `src/components/ClinicalToolkit.tsx.backup` (2.026 líneas, 108.231 bytes), `public/assets/aistudio/Paste_November_09__2026_-_4_58PM_e3b92e83` (819 líneas, 29.636 bytes) y `public/assets/aistudio/Paste_November_12__2026_-_12_19PM_47d0742d` (1.288 líneas, 30.288 bytes).

3. Ausencia verificada de archivos históricos denominados `CAND-04`, `CAND-05`, `NV01`, `R1`, `R2` o `R3` dentro del árbol de archivos del proyecto.


## 5. DATOS TÉCNICOS Y DOCUMENTALES NO DETERMINADOS

- Contenido literal del artefacto técnico histórico original asociado a `IT-07` (`NO DETERMINADO`).

- Hash SHA-256 histórico original, firma electrónica o sello temporal histórico (`NO DETERMINADO`; se prohíbe reutilizar hashes históricos o presentar digests actuales como históricos).

- Fecha histórica de emisión o revisión original (`NO DETERMINADO`).

- Identificación física unívoca del archivo primario histórico correspondiente a `IT-07` (`NO DETERMINADO`).

- Estado histórico de integridad/inmutabilidad (`READ-ONLY` histórico: `NO DETERMINADO`).


## 6. REQUISITOS DE VERIFICACIÓN INDEPENDIENTE

Para superar el estado `NO DETERMINADO` en una revisión independiente futura, se requerirá:

1. Aporte externo del documento primario o inventario histórico autorizado que asigne explícitamente `IT-07` a un artefacto identificable.

2. Cotejo directo entre dicho artefacto primario y su especificación técnica bajo control de lectura independiente.

3. Emisión de dictamen independiente que valide alcance técnico, naturaleza documental, disponibilidad e integridad.


## 7. LIMITACIONES Y ESTADO DOCUMENTAL

- Esta ficha es un documento nuevo creado desde cero; no sustituye ni reconstituye evidencia histórica ausente.

- No se realizaron pruebas clínicas, compilaciones de publicación ni modificaciones de código asociadas a esta ficha.

- **Estado final:** `DOCUMENTO NUEVO — ELABORACIÓN DESDE CERO — NO EQUIVALENTE AL ORIGINAL HISTÓRICO — PENDIENTE DE REVISIÓN INDEPENDIENTE.`
