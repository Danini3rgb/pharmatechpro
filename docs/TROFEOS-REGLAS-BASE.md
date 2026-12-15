# Trofeos por Evaluaciones — Reglas Base, Diagnóstico y Límite de Seguridad

## 1. Hallazgos de Inspección del Repositorio

### Documentación revisada
- Se inspeccionó `docs/` (`docs/rec-doc-01-nuevo/*`), `README.md`, `firebase-blueprint.json` y el código fuente completo.
- **No se encontró** en el repositorio el documento `GAM-DOC-06 DEC-01` ni el documento de **propuesta transversal** de gamificación.
- Debido a la ausencia de `DEC-01`, las reglas base implementadas en `src/services/trophyRules.ts` **dejan la categoría visual de cada trofeo sin asignar** (`visualCategory: null`, `visualCategoryStatus: 'unassigned_pending_dec_01'`), sin inventar nombres de categorías ni umbrales visuales.

### Evaluaciones reales encontradas en el código
1. **`src/components/AssessmentsHub.tsx` + `src/data/assessmentsData.ts`** (`ALL_ASSESSMENTS_METRICS`):
   - Módulos: `'shift'` (15 preguntas), `'cert'` (30 preguntas), `'critical'` (20 preguntas), `'legal'` (15 preguntas).
   - Escala original: porcentaje (`0` a `100`).
   - Condición de aprobación vigente: `>= 75%`.
2. **`src/components/StudentAcademy.tsx` + `src/data/studentAcademyData.ts` + `src/App.tsx`**:
   - Evaluación: Simulacro de Examen de Grado (`STUDENT_EXAM_QUESTIONS`, 15 preguntas). En código actual no tenía identificador académico propio distinto al tipo `'student_exam'`; en el catálogo de dominio se asigna el ID estable `'student-degree-exam'`.
   - Escala original: nota chilena (`1.0` a `7.0`, calculada por `calculateChileanGrade` con exigencia del 60%).
   - Condición de aprobación vigente: `>= 4.0`.
3. **`src/components/CasesSimulator.tsx` + `src/data/clinicalCasesData.ts` + `src/App.tsx`**:
   - Casos clínicos evaluables en modo Explorador (`CLINICAL_CASES`): `'caso-1-interaccion-hta'` a `'caso-6-psicotropicos-ds405'` (6 casos).
   - Escala original: porcentaje (`0` a `100`).
   - Condición de aprobación vigente (`App.tsx`): `>= 70%` (`'Simulacro superado'`).

### Separación de ámbitos
- Los módulos teóricos de estudio (`mod-1..6` en `lessonsData.ts`, `st-lesson-1..8` en `studentAcademyData.ts`) y las insignias/medallas existentes (`ALL_BADGES` en `badgesData.ts`, evaluadas en `UserProfile.tsx` desde `localStorage`) **permanecen intactos y separados** del dominio de trofeos.

---

## 2. Estado Actual de Persistencia y Brecha de Confianza

- **Cómo se guardan hoy las evaluaciones:**
  - En el navegador: `localStorage` (`pharmatech_latest_assessment_score`, `pharmatech_student_exam_score`, `pharmatech_assessments_history`, `pharmatech_case_scores`).
  - En Firestore (`src/services/firebaseSync.ts` -> `saveEvaluationToFirestore`): el cliente calcula la nota o porcentaje localmente y llama a `addDoc(collection(db, 'evaluations'), { userId, type, title, score, verdict, feedback, createdAt, timestamp })`.
- **Reglas actuales (`firestore.rules`, líneas 37-47):**
  - `allow create: if isMasterAdmin() || (request.auth != null && request.resource.data.userId == request.auth.uid);`
  - Un usuario autenticado puede crear documentos en `/evaluations/{evaluationId}` enviando un `score` o `verdict` calculado desde su propio navegador, sin corrección ni firma en servidor.
  - Por ello, las colecciones cliente actuales **no constituyen una fuente confiable** para otorgar trofeos oficiales.

---

## 3. Límite de Seguridad e Integración (Producción Desactivada)

La constante `TROPHY_INTEGRATION_GUARD` (`autoGrantEnabledInProduction: false`) mantiene desactivada la concesión automática en producción. No se acepta una nota, un `userId` ni una bandera `verified` enviada desde el navegador (`clientVerifiedOnly: true` o `sourceType: 'client_browser'` son rechazados explícitamente por `evaluateTrophies`).

### Punto de integración futuro y medidas requeridas antes de habilitarlo
1. **Corrección y calificación en servidor:** enviar las respuestas del intento al backend (`server.ts` o Cloud Functions verificando Firebase ID Token vía Admin SDK) y calcular el puntaje/nota en servidor contra el banco oficial, generando un `attemptId` único y una evidencia confiable (`sourceType: 'server_graded_attempt'`, `verificationId`, `verifiedAt`, `issuer`).
2. **Colección oficial de trofeos protegida en `firestore.rules`:** crear colecciones dedicadas (por ejemplo `/verifiedAttempts/{attemptId}` y `/userTrophies/{userId}/trophies/{assessmentId}`) con `allow write: if false;` para clientes (escritura exclusiva desde backend/Admin SDK) y `allow read: if isMasterAdmin() || (request.auth != null && request.auth.uid == userId);`, sin relajar las reglas existentes de `/evaluations` ni `/users`.
3. **Auditoría de correcciones y revocaciones:** canalizar cualquier corrección o revocación mediante endpoint administrativo autenticado (`sourceType: 'trusted_admin_audit'`) que registre `referenceId`, `reason`, `authorizedBy` y `authorizedAt`.
4. **Definición documental pendiente (`GAM-DOC-06 DEC-01`):** incorporar el documento oficial antes de asignar categorías visuales o renderizar vitrina en UI; no realizar backfill automático de documentos históricos no verificados en `/evaluations`.

---

## 4. Capa Segura de Servidor (Estado y Fronteras Implementadas)

### Módulos de servidor (`src/server/trophies/`, no importados desde el cliente)
- `firebaseAdminApp.ts`: inicializa Firebase Admin SDK con `projectId` desde `firebase-applet-config.json` (o entorno) y ADC/identidad de servicio sin credenciales en código ni en Vite (`VITE_*`).
- `firebaseAuthVerifier.ts`: verifica Firebase ID tokens (`verifyIdToken(token, false)`), rechaza tokens ausentes/inválidos/vencidos (`401`) y nunca registra tokens ni confía en `userId` o roles enviados por el cliente.
- `serverGradingAdapter.ts`: define el contrato `ServerAssessmentGrader`.
  - **Limitación documentada de bancos actuales:** las preguntas y respuestas de `src/data/assessmentsData.ts`, `src/data/studentAcademyData.ts` y `src/data/clinicalCasesData.ts` ya están incluidas en el bundle del navegador, por lo que **no constituyen un examen de alta seguridad**. No se inventó un banco privado ni se copiaron claves a nuevos módulos cliente.
  - Por ello, en producción permanece activo `DisabledProductionGrader` (`isEnabled: false`), mientras `ServerKeySetGrader` permite probar la calificación confiable en servidor mediante claves inyectadas exclusivamente en pruebas/servidor.
- `trophyStore.ts`: define esquemas, IDs deterministas (`att_<sha256>`, `adj_<sha256>`) y transacciones atómicas para:
  - `/verifiedAssessmentAttempts/{attemptDocId}`
  - `/userTrophies/{userId}`
  - `/userTrophies/{userId}/trophies/{assessmentId}`
  - `/trophyAdjustments/{adjustmentDocId}`
  - Incluye `InMemoryTrophyStore` (exclusivo para pruebas) y `FirestoreAdminTrophyStore` (deshabilitado por defecto si `TROPHY_SERVER_STORAGE_ENABLED != "true"` o `TROPHY_FIREBASE_IAM_CONFIRMED != "true"`).
  - **Nota sobre proyectos Starter Tier vs proyecto propio:** la verificación `verifyIdToken` no requiere IAM; en cambio, las lecturas/escrituras de `firebase-admin/firestore` **requieren un proyecto Google Cloud/Firebase propio con facturación y el rol `roles/datastore.user`** asignado a la cuenta de servicio del entorno (no están disponibles en proyectos Starter Tier administrados por Google).
- `trophyService.ts` y `trophyRouter.ts` (montado en `/api/trophies`):
  - Rechazan explícitamente campos enviados por cliente (`userId`, `score`, `grade`, `passed`, `visualCategory`, `sourceType`, `issuer`, `evidence`, `role`, `isAdmin`, etc.).
  - Mantienen desactivada la concesión automática (`autoGrantEnabled: false`) y la ruta administrativa (`adminRouteEnabled: false`) en producción.

### Reglas de seguridad (`firestore.rules` + `firebase-blueprint.json`)
- Las cuatro rutas oficiales nuevas (`verifiedAssessmentAttempts`, `userTrophies`, `userTrophies/{userId}/trophies/{assessmentId}`, `trophyAdjustments`) tienen `allow write: if false;` (bloqueo total a escrituras directas del navegador) y lecturas acotadas al propietario (`request.auth.uid`) o administrador verificado (`isVerifiedTrophyAdmin()` con `email_verified == true`).
- Se añadió la red global de denegación por defecto `match /{document=**} { allow read, write: if false; }` y se conservaron intactas todas las colecciones existentes.

### Condiciones exactas requeridas antes de habilitar producción
1. Confirmar que el proyecto Firebase (`ringed-yeti-c6tvw`) es un proyecto propio con IAM habilitado y otorgar `roles/datastore.user` a la identidad de servicio de ejecución (sin credenciales en código/Git).
2. Desplegar `firestore.rules` actualizadas y verificar mediante emulador o entorno de staging que las escrituras directas del cliente están bloqueadas.
3. Conectar `ServerAssessmentGrader` a un banco de evaluaciones privado controlado exclusivamente por el servidor (no expuesto en el bundle cliente), o aceptar explícitamente el alcance formativo si se habilita con bancos internos.
4. Configurar identidad administrativa verificable (`TROPHY_ADMIN_EMAIL` / custom claims verificados por servidor) antes de habilitar `/api/trophies/adjustments`.
5. Mantener cero migración automática de puntajes históricos desde `localStorage` o `/evaluations` y esperar `GAM-DOC-06 DEC-01` antes de asignar categorías visuales.

