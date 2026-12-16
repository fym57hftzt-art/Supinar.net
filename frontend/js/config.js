// ============================================================
//  CONFIGURACIÓN DEL FRONTEND  —  edita SOLO este archivo
//  para adaptar el sistema a otra IPS o a otro servidor.
// ============================================================
window.FURIPS_CONFIG = {

  // URL del backend (sin "/" al final).
  //   ''                                  -> mismo dominio (cuando el backend sirve el frontend)
  //   'https://tu-backend.onrender.com'   -> cuando el frontend está en GitHub Pages
  API_BASE_URL: '',

  // Límites de archivo (deben coincidir o ser menores a los del backend)
  MAX_FILE_MB: 10,    // PDF
  MAX_IMAGE_MB: 5,    // imágenes (límite de la IA)

  // Tiempo máximo de espera de la extracción con IA
  REQUEST_TIMEOUT_MS: 90000,

  // Datos fijos de la IPS (se pueden cambiar también desde la pantalla de configuración)
  IPS_DEFAULTS: {
    razon: 'CLINICA ACTIVECARE S.A.S',
    cod:   '52661860301',
    nit:   '901273698-1',
    rep:   'JESSICA MARIA VELEZ DEL CASTILLO'
  }
};
