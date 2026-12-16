// ============ TABS ============
function showTab(tcId, tabEl){
  document.querySelectorAll('.tc').forEach(t=>t.classList.remove('on'));
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('on'));
  document.getElementById(tcId).classList.add('on');
  tabEl.classList.add('on');
}

// ============ NAVEGACIÓN ============
function volver(desde){
  if(desde===2){ // desde upload → config
    document.getElementById('panel-upload').style.display='none';
    document.getElementById('panel-config').style.display='block';
    setPaso(1,'act'); setPaso(2,'');
    window.scrollTo({top:0,behavior:'smooth'});
  } else if(desde===3){ // desde form → upload
    document.getElementById('panel-form').style.display='none';
    document.getElementById('panel-prev').style.display='none';
  document.getElementById('panel-tabla').style.display='none';
    document.getElementById('panel-upload').style.display='block';
    setPaso(2,'act'); setPaso(3,''); setPaso(4,'');
    window.scrollTo({top:0,behavior:'smooth'});
  } else if(desde===4){ // "Editar datos" desde prev → scroll al form (sin ocultarlo)
    document.getElementById('panel-form').scrollIntoView({behavior:'smooth'});
  }
}

function nuevoFURIPS(){
  archivoActual = null; archivoBase64 = ''; archivoMime = '';
  document.getElementById('arch-ok').classList.remove('on');
  document.getElementById('btn-extraer').disabled = true;
  document.getElementById('file-inp').value = '';
  document.getElementById('tok-info').classList.remove('on');
  ocultarError('up');

  document.querySelectorAll('#panel-form input[type=text],#panel-form input[type=date],#panel-form input[type=time],#panel-form textarea,#panel-form select').forEach(el=>{
    el.value=''; el.classList.remove('ocr-filled');
  });
  document.querySelectorAll('#panel-form input[type=radio]').forEach(r=>r.checked=false);

  document.getElementById('panel-prev').style.display='none';
  document.getElementById('panel-form').style.display='none';
  document.getElementById('panel-upload').style.display='block';
  setPaso(2,'act'); setPaso(3,''); setPaso(4,'');
  window.scrollTo({top:0,behavior:'smooth'});
}

// ============ IMPRIMIR ============
function imprimirFURIPS(){
  // Asegurar tab correcto visible
  document.querySelectorAll('.tc').forEach(t => t.classList.remove('on'));
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('on'));
  const tcFurips = document.getElementById('tc-furips');
  if(tcFurips) tcFurips.classList.add('on');

  // Mostrar modal de instrucciones antes de imprimir
  const modal = document.createElement('div');
  modal.id = 'print-modal';
  modal.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center';
  modal.innerHTML = `
    <div style="background:#fff;border-radius:14px;padding:28px 32px;max-width:440px;width:90%;box-shadow:0 8px 40px rgba(0,0,0,.3);font-family:Arial,sans-serif">
      <div style="font-size:1.1rem;font-weight:700;color:#5E1952;margin-bottom:16px">🖨️ Configuración de impresión</div>
      <p style="font-size:.85rem;color:#334155;margin-bottom:14px">Para que el FURIPS quede en <strong>2 páginas</strong> (Parte A y Parte B), configura así en el diálogo que se abrirá:</p>
      <div style="background:#FAF0F8;border-radius:8px;padding:14px 16px;font-size:.82rem;color:#5E1952;line-height:2">
        <div>📄 <strong>Tamaño:</strong> Carta (Letter) — 216 × 279 mm</div>
        <div>📐 <strong>Orientación:</strong> Vertical</div>
        <div>🔲 <strong>Márgenes:</strong> Mínimos / Ninguno</div>
        <div>🎨 <strong>Gráficos de fondo:</strong> ✅ Activar</div>
        <div>📏 <strong>Escala:</strong> <span style="color:#B5331B;font-weight:700">75%</span> (ajustar hasta que quepan 2 págs)</div>
      </div>
      <div style="display:flex;gap:10px;margin-top:20px;justify-content:flex-end">
        <button onclick="document.getElementById('print-modal').remove()" style="padding:8px 18px;border:1.5px solid #cbd5e1;border-radius:7px;background:#fff;cursor:pointer;font-size:.84rem">Cancelar</button>
        <button onclick="document.getElementById('print-modal').remove();setTimeout(()=>window.print(),100)" style="padding:8px 22px;border:none;border-radius:7px;background:#9C2988;color:#fff;cursor:pointer;font-size:.84rem;font-weight:700">Imprimir →</button>
      </div>
    </div>`;
  document.body.appendChild(modal);
}
