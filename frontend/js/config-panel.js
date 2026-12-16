// ============ ALMACENAMIENTO LOCAL SEGURO ============
function lsGet(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }
function lsSet(k, v){ try { localStorage.setItem(k, v); } catch(e){ /* modo privado / sin cuota */ } }

// ============ CARGAR DATOS GUARDADOS AL INICIO ============
window.addEventListener('DOMContentLoaded', function(){
  const D = window.FURIPS_CONFIG.IPS_DEFAULTS;
  document.getElementById('ips-razon').value = lsGet('furips_razon') || D.razon;
  document.getElementById('ips-cod').value   = lsGet('furips_cod')   || D.cod;
  document.getElementById('ips-nit').value   = lsGet('furips_nit')   || D.nit;
  document.getElementById('ips-rep').value   = lsGet('furips_rep')   || D.rep;
  const savedCode = lsGet('furips_access');
  if(savedCode) document.getElementById('access-code').value = savedCode;
  verificarServidor();
});

// ============ ESTADO DEL SERVIDOR ============
async function verificarServidor(){
  const st = document.getElementById('srv-status');
  const box = document.getElementById('cfg-acceso');
  st.textContent = 'Verificando conexión…';
  try {
    const info = await Api.health();
    servidorInfo = info;
    box.style.display = info.requiresAccessCode ? 'block' : 'none';
    if(!info.aiConfigured){
      st.innerHTML = '⚠️ Servidor conectado, pero sin clave de IA configurada. Avisa al administrador.';
    } else {
      st.innerHTML = '✅ Servidor conectado' + (info.requiresAccessCode ? ' · ingresa tu código de acceso' : '');
    }
  } catch(err){
    servidorInfo = null;
    st.innerHTML = '❌ ' + err.message;
  }
}

// ============ CONFIGURACIÓN ============
function guardarConfig(){
  const r = document.getElementById('ips-razon').value.trim();
  const c = document.getElementById('ips-cod').value.trim();
  const n = document.getElementById('ips-nit').value.trim();
  const rep = document.getElementById('ips-rep').value.trim();
  const code = document.getElementById('access-code').value.trim();
  const err = document.getElementById('cfg-err');
  const msg = document.getElementById('cfg-err-msg');

  if(servidorInfo && servidorInfo.requiresAccessCode && !code){
    msg.textContent = 'Ingresa el código de acceso que te dio el administrador.';
    err.classList.add('on'); return;
  }
  if(!r){
    msg.textContent = 'Ingresa la razón social de tu IPS.';
    err.classList.add('on'); return;
  }
  err.classList.remove('on');
  accessCode = code;

  // Guardar para la próxima vez
  lsSet('furips_razon', r);
  lsSet('furips_cod', c);
  lsSet('furips_nit', n);
  lsSet('furips_rep', rep);
  lsSet('furips_access', code);

  setPaso(1, 'ok'); setPaso(2, 'act');
  document.getElementById('panel-config').style.display='none';
  document.getElementById('panel-upload').style.display='block';
  window.scrollTo({top:0,behavior:'smooth'});
}
