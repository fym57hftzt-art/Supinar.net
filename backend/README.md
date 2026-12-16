# FURIPS Automático — Backend

Servidor Node.js **sin dependencias externas** (solo Node ≥ 20.12). Su trabajo: recibir el PDF/imagen de remisión, pedirle a la IA (Claude) que extraiga los campos y devolver un JSON limpio. **La API Key vive solo aquí**, nunca en el navegador.

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | Estado: `{ ok, requiresAccessCode, aiConfigured, maxFileMb }` |
| POST | `/api/extraer` | Body `{ archivoBase64, archivoMime }` → `{ ok, datos{89 campos}, usage }` |

Errores: `{ ok:false, error:"mensaje en español", code:"..." }` con el HTTP adecuado (400 formato, 401 código, 413 tamaño, 415 tipo, 422 IA no pudo leer, 429 límite, 502/503/504 problemas de la IA).

## Ejecutar
```bash
cp .env.example .env     # completa ANTHROPIC_API_KEY (y APP_ACCESS_TOKEN)
npm start                # http://localhost:3000  (sirve también ../frontend si existe)
npm test                 # 16 pruebas automáticas (usan un servidor de IA simulado, no gastan saldo)
```

## Qué incluye (robustez)
- Validación del archivo por **bytes reales** (no confía en la extensión/mime), límites de tamaño (PDF 10 MB, imagen 5 MB).
- **Código de acceso** opcional (`APP_ACCESS_TOKEN`) verificado *antes* de leer el archivo y de gastar IA.
- **CORS** restringido a `ALLOWED_ORIGINS`; **límite de solicitudes** por IP; cabeceras de seguridad.
- **Reintentos** automáticos ante saturación (429/5xx/529) y **timeouts**.
- El JSON de la IA se **sanea**: solo los 89 campos esperados, siempre como texto.
- No registra el contenido de los archivos ni la API Key en los logs.

## Variables de entorno
Ver `.env.example` (todas documentadas).

## Docker (opcional)
```bash
docker build -t furips-backend . && docker run -p 3000:3000 --env-file .env furips-backend
```
