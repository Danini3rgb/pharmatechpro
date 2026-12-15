# Medallas de Asignaturas — Diseño, Seguridad y Pendientes

## 1. Auditoría de evidencia en el proyecto actual

Tras inspeccionar `src/data/studentAcademyData.ts`, `src/components/StudentAcademy.tsx`, `src/App.tsx`, `src/components/UserProfile.tsx`, `src/types/trophies.ts`, `src/services/trophyRules.ts`, `src/server/trophies/` y `firestore.rules`, se verificó que **no existe actualmente una fuente confiable en servidor de aprobación final por asignatura**:

- `completedStudentLessons` (`App.tsx` y `StudentAcademy.tsx`) solo registra que la persona presionó **"Finalizar y Marcar Estudiada"** en la última diapositiva y se guarda en `localStorage` y en `users/{uid}` (escribible desde el cliente según `firestore.rules`).
- `quickCheck` por diapositiva es una práctica formativa local sin acreditación ni respaldo en servidor.
- `studentExamScore` corresponde a un **único simulacro global de examen de grado** de 10 preguntas con escala chilena `1,0` a `7,0` y preguntas en el cliente (`STUDENT_EXAM_QUESTIONS`), no a aprobación individual por asignatura.
- Las colecciones `users/{userId}` y `evaluations/{evaluationId}` permiten escrituras desde cliente autenticado y por lo tanto no califican como evidencia confiable para emitir medallas oficiales.

Por esta razón, la emisión real de medallas por asignatura permanece **desactivada en producción** (`autoGrantEnabledInProduction: false`, `SUBJECT_MEDAL_INTEGRATION_GUARD`).

## 2. Catálogo e independencia de dominio

Las medallas por asignatura utilizan tipos y reglas puras independientes en `src/types/subjectMedals.ts`, `src/services/subjectMedalCatalog.ts` y `src/services/subjectMedalRules.ts`, totalmente separadas de:
- `src/types/trophies.ts` y `src/services/trophyRules.ts` (trofeos por evaluaciones e hitos de colección de `10` y `20` evaluaciones distintas).
- `src/data/badgesData.ts` (`ALL_BADGES`, medallero interno de práctica).

Catálogo base mapeado literalmente a `STUDENT_LESSONS`:
- `FAR-101` (`st-lesson-1-ladme`) — *Farmacocinética Básica: Procesos LADME y Efecto de Primer Paso*
- `FTE-202` (`st-lesson-2-farmacotecnia`) — *Farmacotecnia Básica: Balanzas, Morteros y Fórmulas Magistrales*
- `GES-303` (`st-lesson-3-fefo-inventario`) — *Gestión de Inventario Asistencial y Principio FEFO / FIFO*
- `POS-204` (`st-lesson-4-abreviaturas`) — *Abreviaturas Médicas y Cálculos Farmacéuticos Complejos*
- `LEG-405` (`st-lesson-5-legislacion`) — *Legislación Sanitaria Farmacéutica: D.S. 466, D.S. 404/405 y Ley de Fármacos*
- `SEG-305` (`st-lesson-6-seguridad-lasa`) — *Seguridad del Paciente, Errores de Medicación y Fármacos LASA*
- `APS-406` (`st-lesson-7-aps-ges`) — *Farmacia en Atención Primaria de Salud (APS) y Red Asistencial GES/AUGE*
- `TOX-308` (`st-lesson-8-toxicologia`) — *Reconocimiento de Intoxicaciones y Consulta Oportuna a CITUC*

Reglas clave:
- Máximo **1 medalla por `(userId, subjectId)`**.
- Requiere `subjectId`, `approvalReferenceId`, `evaluatedAt`, `status: 'approved'`, `passed: true` y evidencia `server_verified_subject_approval`.
- Duplicados, reintentos y mejoras actualizan la evidencia de forma determinista sin crear una segunda medalla.
- Correcciones y revocaciones autorizadas (`trusted_admin_audit`) conservan `referenceId` e historial completo.
- Nunca incrementa `activeTrophyCount` ni los hitos `10` / `20`.

## 3. Servidor, Firestore Rules y Puntos de Conexión

- **Endpoints aislados** (`/api/subject-medals`):
  - `GET /api/subject-medals/status`: estado público del servicio y guardia de producción.
  - `GET /api/subject-medals/me`: requiere `Authorization: Bearer <Firebase ID Token>` válido y consulta únicamente el `uid` verificado.
  - `POST /api/subject-medals/approvals`: deshabilitado en producción (`503 AUTO_GRANT_DISABLED`); preparado para devolver `newlyGrantedMedalEvent` únicamente cuando una asignatura pase por primera vez a `approved`.
  - `POST /api/subject-medals/adjustments`: requiere administrador verificado y ruta administrativa habilitada (`503 ADMIN_ROUTE_DISABLED` por defecto).
- **Reglas Firestore** (`firestore.rules` + `firebase-blueprint.json`):
  - Colecciones nuevas `verifiedSubjectApprovals`, `userSubjectMedals`, `userSubjectMedals/{userId}/medals/{subjectId}` y `subjectMedalAdjustments` con `allow write: if false;` (escritura exclusiva mediante Admin SDK) y lectura limitada al propietario o `isVerifiedTrophyAdmin()`. No se relajaron reglas existentes ni se ejecutaron migraciones históricas.
- **Vitrina y animación en perfil** (`SubjectMedalShowcaseSection.tsx`, `SubjectMedalUnlockCelebration.tsx`, `subject-medal.svg`):
  - La vitrina permanece estática por defecto mientras `trustedConfirmationEvent` sea `null`.
  - Para activar la celebración en el futuro, el flujo autenticado que reciba `newlyGrantedMedalEvent` desde `POST /api/subject-medals/approvals` debe pasarlo como prop `trustedConfirmationEvent` a `SubjectMedalShowcaseSection`. Respeta `prefers-reduced-motion` y el interruptor compartido de animación en la vitrina de perfil.

## 4. Requisitos pendientes para habilitar medallas reales

1. Implementar evaluación/acta final oficial por asignatura calificada en el servidor (reemplazando `DisabledProductionSubjectApprovalSource` por una implementación verificada).
2. Contar con proyecto Firebase propiedad del usuario y permisos IAM `roles/datastore.user` para el almacén Admin SDK (`FirestoreAdminSubjectMedalStore`).
3. Habilitar explícitamente `autoGrantEnabled` (y `adminRouteEnabled` para ajustes) en la configuración de servidor y desplegar las reglas actualizadas de `firestore.rules`.

## 5. Ejecución de pruebas locales (sin tocar producción)

```bash
npx tsx --test src/services/subjectMedalRules.test.ts src/server/subjectMedals/subjectMedalServer.test.ts src/services/subjectMedalShowcaseClient.test.ts
```
