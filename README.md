# PharmaTech Pro — Plataforma Educativa y Simulador de Práctica en Farmacia

Herramienta educativa, de capacitación, práctica y entrenamiento interactivo sobre farmacia y normativa sanitaria chilena referencial (Código Sanitario DFL 725, D.S. 466, D.S. 404/405, Bioequivalencia ISP y Ley de Fármacos).

> **Alcance educativo:** PharmaTech Pro es una plataforma gratuita de apoyo al estudio y práctica formativa. **No reemplaza** la formación académica formal, las evaluaciones oficiales, las fuentes normativas vigentes (ISP, MINSAL, BCN) ni la evaluación y criterio profesional del Químico Farmacéutico.

---

## Arquitectura del Proyecto

* **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Recharts, Motion.
* **Backend:** Node.js 22+, Express, TSX (desarrollo), Google GenAI SDK (`@google/genai`).
* **Base de Datos & Auth:** Firebase Authentication (Google) y Cloud Firestore opcionales; sin sesión Google autenticada los datos permanecen en el navegador local.
* **Instalación Móvil (PWA / WebAPK):** Manifiesto Web App y Service Worker configurados con `vite-plugin-pwa` en `vite.config.ts` (`devOptions.enabled: false`, por lo que la instalación PWA y el caché offline aplican sobre la compilación de producción servida por HTTPS o `localhost`). No se distribuye ningún archivo `.apk` compilado; `/api/download/android-project` entrega únicamente la plantilla inicial `public/pharmatech-android-project.zip`, que requiere Capacitor y Android Studio / Gradle en entorno local (pendiente de compilar por separado).

---

## Requisitos e Instalación Local

* **Node.js 22+** (versión referenciada en `.github/workflows/deploy.yml` y compatible con `node server.ts`).
* **npm** para instalar dependencias y ejecutar los scripts de `package.json`.

### 1. Entrar al directorio del proyecto e instalar dependencias
```bash
cd <CARPETA_DEL_PROYECTO>
npm install
```

### 2. Variables de entorno
Crea un archivo `.env` tomando como base `.env.example`:
```bash
cp .env.example .env
```
Variables incluidas en `.env.example`:
- `GEMINI_API_KEY`: clave de API para las rutas del servidor que consultan Gemini (`/api/ai/*`). Si no se define, el servidor responde en modo educativo offline referencial.
- `APP_URL`: URL pública base donde se aloja la aplicación.
- `TRUST_PROXY_HOPS` (por defecto `0`): número entero no negativo de proxies inversos confiables delante de Express para resolver `req.ip`.

Variables opcionales adicionales del servidor en `server.ts`:
- `PORT`: puerto HTTP de escucha (por defecto `3000`).
- `NODE_ENV`: al ejecutar `npm run start` en producción, debe definirse `NODE_ENV=production` para servir la carpeta compilada `dist/` en lugar del middleware de desarrollo de Vite.

---

## Scripts Confirmados (`package.json`)

Todos los comandos siguientes están definidos directamente en `package.json`:

```bash
# 1. Iniciar servidor de desarrollo (Express + Vite middleware en http://localhost:3000)
npm run dev

# 2. Verificar tipos TypeScript
npm run lint

# 3. Compilar frontend y artefactos PWA en dist/
npm run build

# 4. Iniciar servidor Node.js (usar NODE_ENV=production para servir dist/)
NODE_ENV=production npm run start
```

Otros scripts definidos en `package.json`:
- `npm run preview`: ejecuta `vite preview` para revisar únicamente los archivos estáticos de `dist/` (no levanta las rutas backend `/api/*` de `server.ts`).
- `npm run clean`: ejecuta `rm -rf dist server.js`.

---

## Límite de Consultas de IA (`/api/ai/*`) y Configuración de Proxy

Las rutas `/api/ai/*` en `server.ts` aplican un límite fijo de **45 consultas por minuto por IP** (`RATE_LIMIT_WINDOW_MS = 60000`), usando `req.ip` sin leer directamente el primer valor de `X-Forwarded-For` y sin recopilar ni registrar datos personales o clínicos.

* **Valor predeterminado conservador (`TRUST_PROXY_HOPS=0`):**
  Express inicia con `trust proxy` en `0` (`false`), ignorando encabezados `X-Forwarded-For` y utilizando directamente la dirección de conexión (`req.socket.remoteAddress`). Esto evita que un cliente suplante encabezados cuando no existe un proxy inverso verificado.
* **Cómo configurarlo para un proxy real:**
  Antes de cambiar este valor, verifica cuántos saltos de proxy inverso confiables existen delante de Express en tu infraestructura real y asigna ese número exacto a `TRUST_PROXY_HOPS` (por ejemplo `1`, `2`, etc.). No asumas un valor predeterminado para Cloud Run, nginx u otro proveedor sin confirmar su topología de red real.
* **Qué ocurre si la topología no está confirmada:**
  - Si la aplicación se ejecuta detrás de uno o más proxies manteniendo `TRUST_PROXY_HOPS=0`, Express verá la IP del proxy inmediato y todos los usuarios detrás de ese proxy compartirán la cuota de 45 consultas/minuto (comportamiento seguro frente a falsificación de cabeceras, aunque menos granular).
  - Si se configura `TRUST_PROXY_HOPS` con más saltos de los reales, un cliente podría inyectar valores en `X-Forwarded-For` para evadir el límite.
* **Limitación conocida (almacenamiento en memoria por instancia):**
  El contador (`rateLimitMap`, acotado a un máximo de `5000` entradas con limpieza periódica) reside en la memoria local de cada proceso Node.js. Si se despliegan múltiples instancias o réplicas en paralelo sin un almacén compartido externo (no incluido en este proyecto), cada instancia llevará su propio conteo independiente y el contador se reiniciará al reiniciar el proceso.

---

## Despliegue e Integración Continua (Pendiente de Configurar)

* **Despliegue en producción:** este paquete **no incluye `Dockerfile`** ni manifiestos o scripts de despliegue hacia una plataforma específica. La estrategia de alojamiento y despliegue en producción queda **pendiente de configurar** según el entorno elegido.
* **CI incluida (`.github/workflows/deploy.yml`):** el flujo de GitHub Actions incluido únicamente ejecuta instalación de dependencias, `npm run lint` y `npm run build` sobre Node.js 22; no realiza despliegue automático.
