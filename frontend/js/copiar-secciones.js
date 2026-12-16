// ============ COPIAR DATOS ENTRE SECCIONES ============
function copiarVictimaAPropietario(){
  var mapa = {
    'pr-a1': 'v-a1', 'pr-a2': 'v-a2',
    'pr-n1': 'v-n1', 'pr-n2': 'v-n2',
    'pr-nd': 'v-nd', 'pr-tel': 'v-tel', 'pr-dir': 'v-dir'
  };
  Object.keys(mapa).forEach(function(dst){
    var src = document.getElementById(mapa[dst]);
    var el  = document.getElementById(dst);
    if(src && el){ el.value = src.value; el.classList.remove('ocr-empty'); el.classList.add('ocr-filled'); }
  });
  // Tipo doc
  var tdSrc = document.getElementById('v-td');
  var tdDst = document.getElementById('pr-td');
  if(tdSrc && tdDst){ tdDst.value = tdSrc.value; tdDst.classList.add('ocr-filled'); }
  // Departamento y municipio
  var dpSrc = document.getElementById('v-dp');
  var dpDst = document.getElementById('pr-dp');
  if(dpSrc && dpDst){ dpDst.value = dpSrc.value; dpDst.classList.add('ocr-filled'); }
  var mpSrc = document.getElementById('v-mp');
  var mpDst = document.getElementById('pr-mp');
  if(mpSrc && mpDst){ mpDst.value = mpSrc.value; mpDst.classList.add('ocr-filled'); }
  mostrarToast('✅ Datos de la víctima copiados al propietario','#16a34a');
}

function limpiarPropietario(){
  ['pr-a1','pr-a2','pr-n1','pr-n2','pr-nd','pr-tel','pr-dir'].forEach(function(id){
    var e = document.getElementById(id);
    if(e){ e.value=''; e.classList.remove('ocr-filled','ocr-empty'); }
  });
  ['pr-td','pr-dp','pr-mp'].forEach(function(id){
    var e = document.getElementById(id);
    if(e){ e.value=''; e.classList.remove('ocr-filled','ocr-empty'); }
  });
}

function copiarVictimaAConductor(){
  var mapa = {
    'c-a1': 'v-a1', 'c-a2': 'v-a2',
    'c-n1': 'v-n1', 'c-n2': 'v-n2',
    'c-nd': 'v-nd', 'c-tel': 'v-tel', 'c-dir': 'v-dir'
  };
  Object.keys(mapa).forEach(function(dst){
    var src = document.getElementById(mapa[dst]);
    var el  = document.getElementById(dst);
    if(src && el){ el.value = src.value; el.classList.remove('ocr-empty'); el.classList.add('ocr-filled'); }
  });
  var tdSrc = document.getElementById('v-td');
  var tdDst = document.getElementById('c-td');
  if(tdSrc && tdDst){ tdDst.value = tdSrc.value; tdDst.classList.add('ocr-filled'); }
  var dpSrc = document.getElementById('v-dp');
  var dpDst = document.getElementById('c-dp');
  if(dpSrc && dpDst){ dpDst.value = dpSrc.value; dpDst.classList.add('ocr-filled'); }
  var mpSrc = document.getElementById('v-mp');
  var mpDst = document.getElementById('c-mp');
  if(mpSrc && mpDst){ mpDst.value = mpSrc.value; mpDst.classList.add('ocr-filled'); }
  mostrarToast('✅ Datos de la víctima copiados al conductor','#16a34a');
}

function copiarPropietarioAConductor(){
  var mapa = {
    'c-a1': 'pr-a1', 'c-a2': 'pr-a2',
    'c-n1': 'pr-n1', 'c-n2': 'pr-n2',
    'c-nd': 'pr-nd', 'c-tel': 'pr-tel', 'c-dir': 'pr-dir'
  };
  Object.keys(mapa).forEach(function(dst){
    var src = document.getElementById(mapa[dst]);
    var el  = document.getElementById(dst);
    if(src && el){ el.value = src.value; el.classList.remove('ocr-empty'); el.classList.add('ocr-filled'); }
  });
  var tdSrc = document.getElementById('pr-td');
  var tdDst = document.getElementById('c-td');
  if(tdSrc && tdDst){ tdDst.value = tdSrc.value; tdDst.classList.add('ocr-filled'); }
  var dpSrc = document.getElementById('pr-dp');
  var dpDst = document.getElementById('c-dp');
  if(dpSrc && dpDst){ dpDst.value = dpSrc.value; dpDst.classList.add('ocr-filled'); }
  var mpSrc = document.getElementById('pr-mp');
  var mpDst = document.getElementById('c-mp');
  if(mpSrc && mpDst){ mpDst.value = mpSrc.value; mpDst.classList.add('ocr-filled'); }
  mostrarToast('✅ Datos del propietario copiados al conductor','#9C2988');
}

function limpiarConductor(){
  ['c-a1','c-a2','c-n1','c-n2','c-nd','c-tel','c-dir'].forEach(function(id){
    var e = document.getElementById(id);
    if(e){ e.value=''; e.classList.remove('ocr-filled','ocr-empty'); }
  });
  ['c-td','c-dp','c-mp'].forEach(function(id){
    var e = document.getElementById(id);
    if(e){ e.value=''; e.classList.remove('ocr-filled','ocr-empty'); }
  });
}

function mostrarToast(msg, color){
  var t = document.createElement('div');
  t.style.cssText = 'position:fixed;bottom:24px;right:18px;z-index:9999;background:'+color+';color:#fff;padding:11px 18px;border-radius:10px;font-size:.84rem;font-weight:600;box-shadow:0 4px 16px rgba(0,0,0,.25)';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(function(){ t.remove(); }, 3000);
}
