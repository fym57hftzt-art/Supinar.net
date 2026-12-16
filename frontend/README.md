# FURIPS Automático — Frontend

Interfaz web (HTML + CSS + JavaScript puro, **sin build ni dependencias**). Se puede publicar en cualquier hosting estático, p. ej. **GitHub Pages**.

```
frontend/
├── index.html            # estructura de la pantalla
├── css/styles.css        # estilos (morado Supinar #9C2988)
├── assets/               # logo-supinar, escudo-colombia, firma-representante
└── js/
    ├── config.js         # ⚙️ EDITA AQUÍ: URL del backend y datos de la IPS
    ├── api.js            # único archivo que habla con el backend
    ├── state.js · config-panel.js · archivo.js · extraccion.js · formulario.js
    ├── generar-furips.js · navegacion.js · ui-tabla.js · export-paciente.js
    └── cargar-formulario.js · copiar-secciones.js · formato.js · rips.js
```

## Configurar
Edita `js/config.js`:
- `API_BASE_URL`: dirección del backend (ej. `https://furips-backend.onrender.com`). Déjala vacía (`''`) solo si el backend sirve también el frontend.
- `IPS_DEFAULTS`: razón social, código de habilitación, NIT y representante legal.

Para cambiar logos o firma, reemplaza los archivos de `assets/` conservando el nombre.

## Probar en local
Lo más simple es levantar el backend (sirve esta carpeta): `cd ../backend && npm start` y abrir <http://localhost:3000>.
Si prefieres servir solo el frontend: `python3 -m http.server 8080` en esta carpeta, y poner `API_BASE_URL: 'http://localhost:3000'`.

> No funciona abriendo `index.html` con doble clic: la extracción necesita el backend por HTTP.

## Nota sobre "Guardar HTML Paciente"
El HTML guardado es un archivo único e independiente: el sistema incrusta automáticamente el CSS, el JS y las imágenes dentro del archivo descargado.
