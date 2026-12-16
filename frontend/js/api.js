// ============================================================
//  CLIENTE DEL BACKEND  —  único lugar que habla con el servidor
// ============================================================
class ApiError extends Error {
  constructor(message, status, code){
    super(message);
    this.name = 'ApiError';
    this.status = status || 0;
    this.code = code || 'ERROR';
  }
}

const Api = (function(){

  function baseUrl(){
    return String(window.FURIPS_CONFIG.API_BASE_URL || '').replace(/\/+$/, '');
  }

  async function request(path, options, timeoutMs){
    // Abierto con doble clic (file://) y sin backend configurado: no hay a quién llamar.
    if(!baseUrl() && window.location.protocol === 'file:'){
      throw new ApiError('Esta copia está abierta desde un archivo local, sin servidor. Para extraer con IA abre la dirección web del sistema.', 0, 'FILE_PROTOCOL');
    }
    const ctrl = new AbortController();
    const timer = setTimeout(function(){ ctrl.abort(); }, timeoutMs);
    let resp;
    try {
      resp = await fetch(baseUrl() + path, Object.assign({}, options, { signal: ctrl.signal }));
    } catch(e){
      if(e.name === 'AbortError'){
        throw new ApiError('El servidor tardó demasiado en responder. Intenta de nuevo.', 0, 'TIMEOUT');
      }
      throw new ApiError('No se pudo conectar con el servidor. Revisa tu conexión o la dirección del backend (js/config.js).', 0, 'NETWORK');
    } finally {
      clearTimeout(timer);
    }

    let body = null;
    try { body = await resp.json(); } catch(_) { /* respuesta sin JSON */ }

    if(!resp.ok){
      throw new ApiError((body && body.error) || ('Error ' + resp.status + ' del servidor.'), resp.status, body && body.code);
    }
    return body;
  }

  // Estado del servidor (¿online? ¿pide código de acceso?)
  function health(){
    return request('/api/health', { method: 'GET' }, 10000);
  }

  // Extrae los datos del FURIPS de remisión con IA
  function extraer(params){
    const headers = { 'Content-Type': 'application/json' };
    if(params.accessCode) headers['x-access-token'] = params.accessCode;
    return request('/api/extraer', {
      method: 'POST',
      headers: headers,
      body: JSON.stringify({ archivoBase64: params.archivoBase64, archivoMime: params.archivoMime })
    }, window.FURIPS_CONFIG.REQUEST_TIMEOUT_MS);
  }

  return { health: health, extraer: extraer };
})();
