# 04-LISTADO-CAMPOS-NO-DETERMINADOS — LISTADO DE CAMPOS E INFORMACIONES QUE PERMANECEN NO DETERMINADOS

**Expediente:** `REC-DOC-01`  
**Paquete:** `PAQUETE DOCUMENTAL NUEVO — REC-DOC-01`  
**Subtítulo:** Inventario transparente de vacíos probatorios que no deben completarse por inferencia  
**Fecha de elaboración desde cero:** `2026-11-21`  
**Régimen operativo:** Elaboración desde cero basada exclusivamente en información verificable en el entorno actual (`/app/applet`)  
**Estado documental obligatorio:**  
`DOCUMENTO NUEVO — ELABORACIÓN DESDE CERO — NO EQUIVALENTE AL ORIGINAL HISTÓRICO — PENDIENTE DE REVISIÓN INDEPENDIENTE.`

---

## 1. CAMPOS E INFORMACIONES NO DETERMINADOS A NIVEL DE PAQUETE

| Ámbito | Campo / Información No Determinada | Motivo de Indeterminación en el Entorno Actual | Requisito para Determinación Futura |
| :--- | :--- | :--- | :--- |
| Universo histórico de registros | Identificadores `IT-01` a `IT-05` e `IT-08` a `IT-73` (71 registros de una matriz histórica de 73 filas) | No constan en el árbol actual de `/app/applet` y está prohibido recuperar documentos históricos truncados. | Aporte documental expreso de la lista primaria autorizada por el usuario. |
| Asignación física de `IT-06` (`CAND-04`) | Archivo primario histórico exacto que corresponde a `IT-06` / `CAND-04` | En `/app/applet` no existe tabla de mapeo que vincule `IT-06` con `Paste_November_09...` ni con otro archivo específico. | Verificación documental primaria de asignación de identificador. |
| Asignación física de `IT-07` (`CAND-05`) | Archivo primario histórico exacto que corresponde a `IT-07` / `CAND-05` | En `/app/applet` no existe tabla de mapeo que vincule `IT-07` con `Paste_November_12...` ni con otro archivo específico. | Verificación documental primaria de asignación de identificador. |
| Contenido literal histórico | Textos originales de `NV01`, `R1`, `R2`, `R3`, `CAND-04` y `CAND-05` históricos | Ausentes del entorno de archivos; no deben restaurarse por aproximación. | Entrega íntegra de los originales o validación de este paquete nuevo como reemplazo autónomo. |
| Integridad criptográfica histórica | Hashes históricos originales de los 136 archivos y de `CAND-04`/`CAND-05` | Solo pueden medirse hashes SHA-256 del estado actual en disco (`2026-11-21`), no los históricos previos. | Registro de hashes históricos firmado o emitido en fuente primaria externa. |
| Trazabilidad temporal y autoría histórica | Fechas históricas de creación, modificación y firmas/autores históricos de artefactos previos | No existen metadatos de auditoría firmados externamente en el repositorio actual. | Bitácora histórica autenticada o repositorio git con historial completo verificado. |
| Inmutabilidad histórica (`READ-ONLY`) | Prueba concluyente de ausencia histórica de modificaciones o escrituras previas | El estado actual en disco no prueba por sí solo la ausencia histórica de cambios anteriores. | Auditoría forense o registro de log externo inmutable. |
| Contenido interno de binarios | Integridad semántica interna de los activos binarios (`.png`, `.jpg`, `.apk`, `.zip`) en `public/` y `src/assets/` | Solo se verificó su presencia, tamaño en bytes y SHA-256 en disco; no se auditó su contenido binario interno ni su vigencia frente a Play Store. | Inspección técnica específica autorizada de cada binario. |