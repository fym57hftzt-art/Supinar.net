// ============ CARGAR DATOS AL FORMULARIO DESDE LA TABLA ============
function cargarAlFormulario(){

  // Primero llenar la tabla para asegurarse que tiene datos
  llenarTabla();

  // Función auxiliar: leer celda de la tabla
  function tc(n){
    var e = document.getElementById('tbl-c'+n);
    return e ? e.textContent.trim() : '';
  }

  // Función auxiliar: setear input/textarea
  function set(id, val){
    if(!val && val !== 0) return;
    var e = document.getElementById(id);
    if(e){ e.value = val; e.classList.add('ocr-filled'); }
  }

  // Función auxiliar: setear select por value
  function sel(id, val){
    if(!val) return;
    var e = document.getElementById(id);
    if(!e) return;
    // Intentar match exacto primero
    for(var i=0;i<e.options.length;i++){
      if(e.options[i].value === val){ e.value=val; e.classList.add('ocr-filled'); return; }
    }
    // Luego match parcial en texto
    for(var i=0;i<e.options.length;i++){
      if(e.options[i].text.indexOf(val)!==-1){ e.value=e.options[i].value; e.classList.add('ocr-filled'); return; }
    }
  }

  // Función auxiliar: marcar radio
  function rad(name, val){
    if(!val) return;
    var e = document.querySelector('input[name="'+name+'"][value="'+val+'"]');
    if(e) e.checked = true;
  }

  // Función auxiliar: convertir fecha DD/MM/YYYY → YYYY-MM-DD
  function iso(txt){
    if(!txt) return '';
    var p = txt.split('/');
    return (p.length===3) ? p[2]+'-'+p[1]+'-'+p[0] : txt;
  }

  // ── RADICACIÓN (cols 0-3) ────────────────────────────────────────────────
  set('a-radant',  tc(0));
  // col 1 = RG (vacío)
  set('a-factura', tc(2));
  set('a-consec',  tc(3));
  // col 4 = código habilitación (dato fijo IPS, no se carga)

  // ── VÍCTIMA (cols 5-18) ──────────────────────────────────────────────────
  set('v-a1',  tc(5));
  set('v-a2',  tc(6));
  set('v-n1',  tc(7));
  set('v-n2',  tc(8));
  sel('v-td',  tc(9));
  set('v-nd',  tc(10));
  set('v-fn',  iso(tc(11)));
  // col 12 = fecha fallecimiento (vacío)
  sel('v-sx',  tc(13));
  set('v-dir', tc(14));
  sel('v-dp',  tc(15));
  sel('v-mp',  tc(16));
  set('v-tel', tc(17));
  rad('vcond', tc(18));

  // ── EVENTO (cols 19-26) ──────────────────────────────────────────────────
  rad('vnat',  tc(19));
  // col 20 = descripción otro evento
  set('ev-dir', tc(21));
  set('ev-fec', iso(tc(22)));
  set('ev-hor', tc(23));
  sel('ev-dp',  tc(24));
  sel('ev-mp',  tc(25));
  set('ev-zo',  tc(26));

  // ── VEHÍCULO (cols 27-35) ────────────────────────────────────────────────
  rad('vest',      tc(27));
  set('veh-marca', tc(28));
  set('veh-placa', tc(29));
  sel('veh-tipo',  tc(30));

  // Aseguradora: código en col 31 → buscar en el selector
  var codAseg = tc(31);
  set('veh-aseg', codAseg);
  if(codAseg){
    var asel = document.getElementById('veh-aseg-sel');
    if(asel){
      for(var i=0;i<asel.options.length;i++){
        if(asel.options[i].value.split('|')[0] === codAseg){
          asel.value = asel.options[i].value;
          if(typeof onAsegChange==='function') onAsegChange(asel);
          break;
        }
      }
    }
  }

  set('veh-poliza', tc(32));
  set('veh-vd',     iso(tc(33)));
  set('veh-vh',     iso(tc(34)));
  set('veh-siras',  tc(35));
  sel('veh-tope',   tc(36));

  // ── PROPIETARIO (cols 43-52) ─────────────────────────────────────────────
  sel('pr-td',  tc(43));
  set('pr-nd',  tc(44));
  set('pr-a1',  tc(45));
  set('pr-a2',  tc(46));
  set('pr-n1',  tc(47));
  set('pr-n2',  tc(48));
  set('pr-dir', tc(49));
  set('pr-tel', tc(50));
  sel('pr-dp',  tc(51));
  sel('pr-mp',  tc(52));

  // ── CONDUCTOR (cols 53-62) ───────────────────────────────────────────────
  set('c-a1',  tc(53));
  set('c-a2',  tc(54));
  set('c-n1',  tc(55));
  set('c-n2',  tc(56));
  sel('c-td',  tc(57));
  set('c-nd',  tc(58));
  set('c-dir', tc(59));
  sel('c-dp',  tc(60));
  sel('c-mp',  tc(61));
  set('c-tel', tc(62));

  // ── REMISIÓN (cols 63-68) ────────────────────────────────────────────────
  rad('rem-tipo',    tc(63));
  set('rem-fec',     iso(tc(64)));
  set('rem-hor',     tc(65));
  set('rem-cod',     tc(66));
  set('rem-prof',    tc(67));
  set('rem-cargo',   tc(68));

  // ── ATENCIÓN MÉDICA (cols 69-88) ─────────────────────────────────────────
  set('med-fi',   iso(tc(69)));
  set('med-hi',   tc(70));
  // col 71 = código hab prestador recibe (fijo)
  // col 72 = profesional recibe (médico selector — no tocamos el selector)
  set('med-fe',   iso(tc(81)));
  set('med-he',   tc(82));
  set('med-dxi',  tc(83));
  set('med-dxi2', tc(84));
  set('med-dxi3', tc(85));
  set('med-dxe',  tc(86));
  set('med-dxe2', tc(87));
  set('med-dxe3', tc(88));

  // ── AMPAROS (cols 96-99) ─────────────────────────────────────────────────
  set('amp-vmed', tc(96));
  set('amp-vtr',  tc(98));

  // ── Mostrar formulario y scroll ───────────────────────────────────────────
  var pf = document.getElementById('panel-form');
  if(pf){ pf.style.display='block'; pf.scrollIntoView({behavior:'smooth'}); }

  // Contar campos rellenos
  var n = document.querySelectorAll('#panel-form .ocr-filled').length;

  var toast = document.createElement('div');
  toast.style.cssText = 'position:fixed;bottom:24px;right:18px;z-index:9999;background:#9C2988;color:#fff;padding:14px 20px;border-radius:10px;font-size:.84rem;box-shadow:0 4px 16px rgba(0,0,0,.25);line-height:1.6';
  toast.innerHTML = '📋 <strong>Formulario cargado</strong><br><span style="opacity:.85;font-size:.76rem">'+n+' campos completados desde la tabla</span>';
  document.body.appendChild(toast);
  setTimeout(function(){ toast.remove(); }, 3500);
}
