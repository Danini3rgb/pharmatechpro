# Trofeos: Animación de Desbloqueo

## 1. Alcance implementado

Esta entrega mejora únicamente la presentación animada del reconocimiento al confirmar un trofeo nuevo, conservando intactas la vitrina estática, las reglas de puntuación, los umbrales de aprobación (`75%`, `4.0`, `70%`), las reglas de Firestore, las insignias internas (`ALL_BADGES`) y la desactivación de concesión automática en producción (`autoGrantEnabledInProduction: false`).

### Archivos principales
- `src/assets/trophies/trophy-evaluation.svg`: copa dorada (`#cupGold`), estrella de 5 puntas y acento turquesa (`#0d9488` / `#2dd4bf`) sobre círculo azul oscuro (`#102b44`), manteniendo silueta, asas y pedestal nítidos.
- `src/assets/trophies/academic-reinforcement.svg`: escudo de refuerzo académico conservado sin alteraciones.
- `src/index.css`: secuencia CSS ligera de **2,2 segundos** (`trophyUnlockCup`, `trophyUnlockSparkle`, `trophyUnlockCopy`) basada únicamente en `transform` y `opacity`, junto con anulación completa bajo `prefers-reduced-motion: reduce` y `[data-reduced-motion="true"]`.
- `src/components/trophies/TrophyUnlockCelebration.tsx`: tarjeta de celebración no bloqueante con copa y brillos discretos externos a la silueta, texto legible en todo momento, botones inmediatos **Continuar** / **Cerrar** (y tecla `Escape`) sin esperar a que termine la animación, sin captura de foco y con anuncio `aria-live="polite"` único por `eventId`.
- `src/components/trophies/TrophyShowcaseSection.tsx` y `src/services/trophyShowcaseClient.ts`: integración del contrato `TrustedNewTrophyConfirmationEvent` y `resolveSingleTrophyCelebration` con persistencia de disparo único (`pharmatech_trophy_celebrations_seen_v1`).
- `src/components/trophies/AcademicReinforcementPanel.tsx`: sincronización reactiva con el interruptor de animación reducida y preservación íntegra de nota, desglose, enlaces de repaso y mensaje «Sigue practicando. Puedes volver a intentarlo».

---

## 2. Punto de conexión pendiente en servidor

Actualmente `GET /api/trophies/me` devuelve únicamente la instantánea vigente (`StoredUserTrophySnapshot`) y `POST /api/trophies/attempts` responde `503 AUTO_GRANT_DISABLED` mientras no existan calificación privada en servidor y almacenamiento IAM habilitado.

Por diseño:
- La vitrina real permanece **completamente estática** en carga inicial, recarga, repeticiones o mejoras de nota.
- Cuando se habilite `POST /api/trophies/attempts` en servidor, su respuesta deberá incluir un evento confiable (`sourceType: 'server_graded_attempt'`, `isNewTrophyGrant: true`, `attemptId`, `verificationId`, `eventId`) **únicamente** la primera vez que un `assessmentId` pase a estado `active` para ese usuario, y conectarse a la prop `trustedConfirmationEvent` de `TrophyShowcaseSection`.

---

## 3. Cómo probar la animación de forma aislada sin premiar cuentas reales

1. **Pruebas automatizadas (`src/services/trophyShowcaseClient.test.ts`)**: ejecutan `resolveSingleTrophyCelebration` con un `TrophyShowcaseViewModel` en memoria y un `TrustedNewTrophyConfirmationEvent` simulado para validar disparo único, rechazo en carga inicial/recarga/repetición/mejora/cliente-no-confiable y respeto a `prefers-reduced-motion` e interruptor.
2. **Prueba visual aislada en desarrollo (sin tocar Firestore ni cuentas reales)**: renderizar `<TrophyShowcaseSection />` o `<TrophyUnlockCelebration />` en una ruta/historia local temporal o prueba de componente pasando `trustedConfirmationEvent` ficticio junto con una respuesta simulada en memoria de `fetchTrophyShowcaseState` (`storageEnabled: true`, `userId: 'test-uid'`), verificando desktop y móvil y luego descartando cualquier estado de prueba antes de compilar.
3. **Verificación del refuerzo**: finalizar cualquier simulacro en `Evaluaciones` (`< 75%`), `Zona Estudiantes` (`< 4.0`) o `Casos Clínicos` modo Explorador (`< 70%`) y confirmar que aparece `AcademicReinforcementPanel` sin otorgar trofeos ni guardar registros negativos.
