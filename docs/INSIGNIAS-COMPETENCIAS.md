# Insignias de Competencias — Procedencia, Auditoría, Seguridad y Pendientes

## 1. Inspección y procedencia del catálogo

Tras inspeccionar `src/data/badgesData.ts`, `src/types/pharmacy.ts`, `src/components/UserProfile.tsx`, los módulos de trofeos por evaluaciones (`src/types/trophies.ts`, `src/services/trophyRules.ts`, `src/server/trophies/`), las medallas por asignaturas (`src/types/subjectMedals.ts`, `src/services/subjectMedalRules.ts`, `src/server/subjectMedals/`), `firestore.rules` y la carpeta `docs/`:

1. **Catálogo técnico existente (`ALL_BADGES` — 35 definiciones)**:
   - Se conserva íntegro en `src/data/badgesData.ts` sin modificar IDs, títulos, descripciones, categorías, requisitos, rarezas, imágenes, `difficultyMilestone`, `legalFramework`, `learningTip` ni `iconName`.
   - Queda registrado formalmente en `COMPETENCY_BADGE_CATALOG_PROVENANCE` (`src/services/competencyBadgeCatalog.ts`) como **base técnica existente con procedencia pendiente de validación histórica** (`technical_base_pending_historical_validation`, `not_documentarily_approved`).
   - Esta entrega **no** otorga ni declara aprobación documental sobre dichas 35 definiciones.

2. **Ausencia de `GAM-DOC-07` (48 fichas propuestas) y reservas futuras**:
   - Se verificó mediante búsqueda en `docs/` y `src/` que el documento **`GAM-DOC-07`** y sus 48 fichas propuestas **no existen en el repositorio actual**.
   - Por trazabilidad, dichas 48 fichas quedan registradas como ausentes e inactivas (`gamDoc07PresentInRepo: false`, `gamDoc07ActivationState: 'absent_not_activated'`).
   - No se inventaron ni activaron fichas de `GAM-DOC-07`, no se activaron reservas futuras (`futureReservesActivated: false`) y no se asignaron nuevos rangos o rarezas sin calibración documentada (`customRanksOrRaritiesAssigned: false`).

## 2. Auditoría de cálculo local vs. evidencia verificada de competencias

Al revisar `src/components/UserProfile.tsx`, el desbloqueo previo de las 35 tarjetas dependía exclusivamente de estado local del navegador (`localStorage`, `simProgressive`, `studyMinutes`, `masteredCardsCount`, `completedCases`, `completedLessons`, `completedStudentLessons`, `studentExamScore` y banderas locales de visitas/descargas/encuestas).

Para proteger la integridad académica y normativa:
- La lógica local se extrajo a `evaluateLocalBadgeProgressSignals` (`src/services/competencyBadgeLocalAudit.ts`) etiquetando cada elemento con `localSignalAudit` (`isOfficialCompetencyBadge: false`, `signalSourceKind`, `signalSummaryLabel`, `whyNotOfficialCompetency`).
- La experiencia de estudio en `UserProfile.tsx` se mantiene intacta bajo el rótulo explícito **"Señales Locales de Práctica & Estudio (No Verificadas Oficialmente)"**.
- El dominio oficial de **Insignias de Competencias** (`src/types/competencyBadges.ts`, `src/services/competencyBadgeRules.ts`) **rechaza explícitamente** señales débiles o locales (`screen_visit`, `sheet_open`, `local_counter`, `study_minutes`, `global_score_only`, `subject_approval_only`, `local_storage`, `self_reported_flashcards`, `feedback_form`, `pdf_download`).

### Desglose de criterios en el catálogo técnico (35 definiciones)

- **19 definiciones con contrato competencial tipado (`verifiable_contract_pending_server_source`)**: requieren evidencia competencial verificada en servidor con `conditionVersion` (`v1.0`), `competencyDomain`, `sourceRef`, `evaluatedAt` y rúbrica/evaluación específica en servidor (hoy inexistente en producción):
  - Simulación progresiva / criterio / rachas (9): `badge-sim-nivel-1` a `badge-sim-nivel-5`, `badge-racha-clinica`, `badge-racha-imparable`, `badge-criterio-justificado`, `badge-primer-intento-certero`.
  - Normativa chilena (5): `badge-legislacion-chilena`, `badge-receta-cheque`, `badge-validador-fea`, `badge-defensor-anticanela`, `badge-centinela-ram`.
  - Seguridad clínica, cálculo y cadena de frío (5): `badge-ojo-lasa`, `badge-frio-master`, `badge-calculo-exacto`, `badge-polifarmacia-senior`.
- **16 definiciones con criterio objetivo pendiente (`pending_objective_criterion`)**: permanecen bloqueadas incluso frente a eventos de servidor hasta contar con definición objetiva documentada y validada:
  - Tiempo en navegador / visitas / descargas / encuesta / flashcards automarcadas (9): `badge-primeros-pasos`, `badge-constancia-estudio`, `badge-veterano-estudio`, `badge-erudito-horas`, `badge-flashcards-master`, `badge-flashcards-experto`, `badge-explorador-vademecum`, `badge-descarga-pdf`, `badge-comunidad-activa`.
  - Señal de uso simple o sin instrumento competencial específico (7): `badge-sim-post-50`, `badge-auditor-recetas`, `badge-faq-consultor`, `badge-escudo-bioequivalente`, `badge-primer-caso`, `badge-bpd-integral`, `badge-estudiante-destacado`, `badge-certificacion-oro`. *(Nota: la nota global `studentExamScore` y la aprobación por asignatura corresponden a otros dominios y no acreditan competencias individuales por sí solas.)*

## 3. Reglas puras e independencia entre dominios

- `src/types/competencyBadges.ts`, `src/services/competencyBadgeCatalog.ts` y `src/services/competencyBadgeRules.ts` son independientes de `trophies` y `subjectMedals`.
- **Máximo 1 insignia vigente por `(userId, badgeId)`**. Repeticiones o mejoras actualizan evidencia e historial sin duplicar insignias.
- **Correcciones y revocaciones autorizadas** (`trusted_admin_audit`) conservan `referenceId`, motivo, actor y trazabilidad completa en `history`.
- **Invariantes estrictos**: `incrementsEvaluationTrophyCount: false`, `affectsTrophyMilestones: false` (no suma a los hitos `10` y `20` de trofeos), `altersGrades: false` y `grantsProfessionalAttribution: false`.

## 4. Servidor, Firestore Rules y Vitrina

- **Guardia de producción**: `COMPETENCY_BADGE_INTEGRATION_GUARD.autoGrantEnabledInProduction === false`. En producción se usa `DisabledProductionCompetencyEvidenceSource`, devolviendo `503 AUTO_GRANT_DISABLED` ante intentos de registro en `POST /api/competency-badges/evidences`.
- **Adaptador aislado de pruebas**: `InjectedServerCompetencyEvidenceSource` + `InMemoryCompetencyBadgeStore` permiten validar todo el ciclo en pruebas sin tocar datos reales ni Firestore.
- **Endpoints (`/api/competency-badges`)**: `GET /status`, `GET /me` (autenticado por token Firebase, consulta únicamente el `uid` verificado), `POST /evidences` (rechaza campos de confianza enviados por cliente), `POST /adjustments` (solo administrador verificado cuando `adminRouteEnabled` sea `true`).
- **Firestore (`firestore.rules` y `firebase-blueprint.json`)**: colecciones nuevas `verifiedCompetencyEvidences`, `userCompetencyBadges`, `userCompetencyBadges/{userId}/badges/{badgeId}` y `competencyBadgeAdjustments` con `allow write: if false;` (escritura solo Admin SDK) y lectura limitada al propietario o `isVerifiedTrophyAdmin()`. Sin migración histórica desde `localStorage` ni `users/{uid}`.
- **Vitrina en perfil (`CompetencyBadgeShowcaseSection.tsx`, `CompetencyBadgeUnlockCelebration.tsx`, `competency-badge.svg`)**:
  - Muestra estado verificado, dominio competencial, `conditionVersion`, evidencia autorizada y procedencia/criterios pendientes.
  - Reutiliza las imágenes existentes de `ALL_BADGES` con respaldo SVG local.
  - La celebración se dispara únicamente ante evento nuevo confiable del servidor (`server_verified_competency_evidence`, `isNewBadgeGrant === true`), nunca en carga inicial, recarga ni datos locales, y respeta `prefers-reduced-motion` y el interruptor compartido de animación.

## 5. Pendientes para habilitación futura en producción

1. Incorporar y aprobar documentalmente `GAM-DOC-07` y validar históricamente la procedencia de las 35 definiciones base.
2. Definir criterio objetivo de competencia y calibración de rangos/rarezas para las 16 insignias actualmente en `pending_objective_criterion` (y para las 48 fichas de `GAM-DOC-07` si se aprueban).
3. Implementar una fuente real verificada en servidor por dominio competencial (reemplazando `DisabledProductionCompetencyEvidenceSource`).
4. Habilitar credenciales Admin SDK en proyecto Firebase con permisos IAM adecuados y desplegar `firestore.rules` (en esta entrega no se realizó despliegue ni publicación).

## 6. Pruebas automatizadas locales

```bash
npx tsx --test src/services/competencyBadgeRules.test.ts src/server/competencyBadges/competencyBadgeServer.test.ts src/services/competencyBadgeShowcaseClient.test.ts
```
