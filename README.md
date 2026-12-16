# FURIPS Automático — SOAT (Supinar)

Sistema que lee la remisión (PDF o foto) de un paciente con IA, llena el **FURIPS**, y permite imprimirlo, guardarlo como HTML y exportar RIPS/CSV.

```
┌──────────────────────┐   HTTPS + código de acceso   ┌────────────────────┐   API key (solo aquí)   ┌───────────┐
│  frontend/           │ ───────────────────────────▶ │  backend/          │ ──────────────────────▶ │ Anthropic │
│  HTML + CSS + JS     │ ◀─────────────────────────── │  Node.js (0 deps)  │ ◀────────────────────── │  (Claude) │
│  GitHub Pages        │      JSON con 89 campos      │  Render / Railway  │                         └───────────┘
└──────────────────────┘                              └────────────────────┘
```

| Carpeta | Qué es | Dónde se publica |
|---|---|---|
| [`frontend/`](frontend/) | La interfaz (todo lo que ve el usuario) | GitHub Pages |
| [`backend/`](backend/) | Servidor que guarda la clave de IA y hace la extracción | Render, Railway, Fly, un VPS… |

Son independientes: puedes subirlos al mismo repo (como está) o separarlos en dos repos copiando cada carpeta.

## 1. Probar en tu computador (2 minutos)
Requiere [Node.js](https://nodejs.org) 20.12 o superior.
```bash
cd backend
cp .env.example .env        # abre .env y pega tu ANTHROPIC_API_KEY
npm start
```
Abre <http://localhost:3000>. El backend sirve también el frontend, así que no hay que configurar nada más.

## 2. Publicar en internet

**A. Backend (Render, gratis para empezar)**
1. Sube este repo a GitHub.
2. En [render.com](https://render.com) → *New → Blueprint* → elige el repo (usa `render.yaml`).
3. Cuando lo pida, escribe: `ANTHROPIC_API_KEY`, `APP_ACCESS_TOKEN` (un código que inventes y compartirás con tu equipo) y `ALLOWED_ORIGINS` (`https://TU-USUARIO.github.io`).
4. Copia la URL que te da Render (ej. `https://furips-backend.onrender.com`). Verifica que `https://…/api/health` responda `"ok": true`.

> En el plan gratis Render "duerme" el servicio tras un rato sin uso; la primera consulta puede tardar ~1 minuto.

**B. Frontend (GitHub Pages)**
1. Edita `frontend/js/config.js` y pon `API_BASE_URL: 'https://furips-backend.onrender.com'`.
2. En GitHub: *Settings → Pages → Source: **GitHub Actions***.
3. Haz *push* a `main`: el workflow `Publicar frontend en GitHub Pages` lo publica en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## 3. Adaptarlo a otra IPS
Todo se cambia en `frontend/`:
- `js/config.js` → razón social, código de habilitación, NIT, representante legal.
- `assets/logo-supinar.jpeg` → logo · `assets/firma-representante.jpg` → firma escaneada del representante.
- `css/styles.css` → color principal (`#9C2988`: variables `--az` / `--azm` al inicio del archivo y algunos usos puntuales).

## 4. Seguridad y privacidad
- **La API Key ya no está en el navegador.** Antes cada usuario la escribía y quedaba en `localStorage`; ahora solo existe como variable de entorno del servidor.
- Define siempre `APP_ACCESS_TOKEN`: sin él, cualquiera que conozca la URL del backend puede gastar tu saldo de IA (el límite por IP ayuda, pero no reemplaza el código).
- Los documentos se envían a Anthropic para leerlos; el backend **no los guarda ni los registra**. Como contienen datos de salud, confirma que tu IPS tenga la autorización de tratamiento de datos que exige la Ley 1581 de 2012 y revisa los términos de Anthropic sobre datos.
- Nunca subas el archivo `.env` (ya está en `.gitignore`).

## 5. Pruebas
```bash
cd backend && npm test      # 16 pruebas: validación, seguridad, reintentos, CORS, errores de la IA…
```
Además, el flujo completo (subir archivo → extraer → generar FURIPS → guardar HTML → abrirlo sin servidor) se probó en un navegador Chromium real, incluyendo frontend y backend en dominios distintos.

## 6. Problemas frecuentes
| Síntoma | Causa y solución |
|---|---|
| "No se pudo conectar con el servidor" | `API_BASE_URL` mal escrita, backend dormido/caído, o `ALLOWED_ORIGINS` no incluye la URL de tu Pages (sin `/` final ni ruta del repo). |
| "Código de acceso incorrecto" | Debe ser igual a `APP_ACCESS_TOKEN` del servidor. |
| "El servidor no tiene configurada la clave de IA" | Falta `ANTHROPIC_API_KEY` en el servidor. |
| "Las imágenes no pueden superar 5 MB" | Reduce la resolución de la foto o sube el PDF (hasta 10 MB). |
