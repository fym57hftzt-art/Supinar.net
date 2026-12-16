// ============ GUARDAR HTML PACIENTE ============
async function guardarPacienteHTML(){

  // Recolectar valores actuales
  var inputIds = [
    'ips-razon','ips-cod','ips-nit','ips-rep',
    'a-frad','a-nrad','a-radant','a-factura','a-consec',
    'v-a1','v-a2','v-n1','v-n2','v-nd','v-fn','v-tel','v-dir',
    'ev-dir','ev-fec','ev-hor','ev-zo','ev-desc','ev-nat-otro',
    'veh-marca','veh-placa','veh-aseg','veh-siras','veh-poliza','veh-vd','veh-vh',
    'pr-a1','pr-a2','pr-n1','pr-n2','pr-nd','pr-tel','pr-dir',
    'c-a1','c-a2','c-n1','c-n2','c-nd','c-tel','c-dir',
    'rem-fec','rem-hor','rem-pres','rem-cod','rem-prof','rem-cargo',
    'rem-facep','rem-hacep','rem-profrec','rem-cargorec',
    'tr-placa','tr-desde','tr-hasta',
    'med-fi','med-hi','med-fe','med-he',
    'med-dxi','med-dxe','med-dxi2','med-dxe2','med-dxi3','med-dxe3',
    'med-nd','med-rm','amp-vmed','amp-vtr'
  ];
  var selectIds = [
    'v-td','v-sx','v-dp','v-mp','ev-dp','ev-mp',
    'veh-tipo','veh-auto','veh-tope','veh-aseg-sel',
    'pr-td','pr-dp','pr-mp','c-td','c-dp','c-mp',
    'tr-tipo','med-td','med-selector'
  ];
  var radioNames = ['vcond','vnat','vest','rem-tipo','tr-zona'];

  var vals = {};
  inputIds.forEach(function(id){
    var e = document.getElementById(id);
    vals[id] = e ? (e.value||'') : '';
  });
  selectIds.forEach(function(id){
    var e = document.getElementById(id);
    vals[id] = e ? (e.value||'') : '';
  });
  radioNames.forEach(function(name){
    var e = document.querySelector('input[name="'+name+'"]:checked');
    vals['radio__'+name] = e ? e.value : '';
  });

  // Nombre archivo
  var np = (
      (vals['a-factura']||'SIN-FACTURA') + '_' +
      (vals['v-nd']||'SIN-DOC') + '_' +
      (vals['v-n1']||'') + '_' + (vals['v-n2']||'') + '_' +
      (vals['v-a1']||'') + '_' + (vals['v-a2']||'')
    ).replace(/[^a-zA-Z0-9_\-]/g,'_').replace(/_+/g,'_').replace(/^_+|_+$/g,'').substring(0,80);
  var fh = new Date().toISOString().split('T')[0];

  // Leer HTML actual como texto
  var html = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;

  // ── QUEMAR: reemplazar cada input/textarea/select por versión con value ──
  // Para cada input type=text/date/time: buscar id="X" y agregar value="V"
  inputIds.forEach(function(id){
    var v = vals[id] || '';
    // Escapar comillas para atributo HTML
    var vEsc = v.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
    // Reemplazar: input ... id="ID" ... > → agregar/reemplazar value
    // Patrón: buscar el tag input que tiene id="id"
    var re = new RegExp('(<input[^>]*id="'+id+'"[^>]*?)(?:\\s+value="[^"]*")?(>)', 'g');
    html = html.replace(re, '$1 value="'+vEsc+'"$2');
    // También el patrón inverso donde value viene antes que id
    var re2 = new RegExp('(<input[^>]*?)(?:\\s+value="[^"]*")([^>]*id="'+id+'"[^>]*?>)', 'g');
    html = html.replace(re2, '$1$2');
    var re3 = new RegExp('(<input[^>]*?)(?:\\s+value="[^"]*")([^>]*id="'+id+'"[^>]*?>)', 'g');
    html = html.replace(re3, '$1 value="'+vEsc+'"$2');
  });

  // Para textareas: reemplazar contenido entre tags
  inputIds.forEach(function(id){
    var v = vals[id] || '';
    var vEsc = v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    var re = new RegExp('(<textarea[^>]*id="'+id+'"[^>]*>)[^<]*(</textarea>)', 'g');
    html = html.replace(re, '$1'+vEsc+'$2');
  });

  // Para selects: agregar selected al option correcto
  selectIds.forEach(function(id){
    var v = vals[id] || '';
    if(!v) return;
    var vEsc = v.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
    // Primero quitar todos los selected existentes en este select
    // Buscar el bloque del select
    var reSelect = new RegExp('(<select[^>]*id="'+id+'"[^\\s>]*(?:\\s[^>]*)?>)([\\s\\S]*?)(</select>)', 'g');
    html = html.replace(reSelect, function(match, open, body, close){
      // Quitar selected existentes
      body = body.replace(/\s+selected(?:="[^"]*")?/g, '');
      // Agregar selected al option con value correcto
      var vEscInner = v.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
      body = body.replace(
        new RegExp('(<option[^>]*value="'+vEscInner.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'"[^>]*>)'),
        '$1'
      );
      // Mejor: marcar el option con ese value
      body = body.replace(
        new RegExp('(<option)(\\s[^>]*value="'+vEscInner.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'"[^>]*>)'),
        '$1 selected$2'
      );
      return open + body + close;
    });
  });

  // Para radios: agregar checked al input correcto
  radioNames.forEach(function(name){
    var v = vals['radio__'+name] || '';
    if(!v) return;
    var vEsc = v.replace(/"/g,'&quot;');
    // Quitar checked existentes en este grupo
    var reGroup = new RegExp('(<input[^>]*name="'+name+'"[^>]*?)\\s+checked(?:="[^"]*")?([^>]*>)', 'g');
    html = html.replace(reGroup, '$1$2');
    // Agregar checked al correcto
    var reCheck = new RegExp('(<input[^>]*name="'+name+'"[^>]*value="'+vEsc.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'"[^>]*?)(/?>)', 'g');
    html = html.replace(reCheck, '$1 checked$2');
  });

  // Mostrar panel-form en el HTML guardado: cambiar display del panel-config y panel-upload a none
  // y panel-form a block
  html = html.replace(
    /(<div[^>]*id="panel-config"[^>]*style=")[^"]*"/,
    '$1display:none"'
  );
  html = html.replace(
    /(<div[^>]*id="panel-upload"[^>]*style=")[^"]*"/,
    '$1display:none"'
  );
  // panel-form: quitar display:none si tiene
  html = html.replace(
    /(<div[^>]*id="panel-form"[^>]*style=")[^"]*"/,
    '$1display:block"'
  );

  // Como el sistema ahora está en varios archivos (css/js/imágenes), se incrustan
  // dentro del HTML guardado para que siga funcionando como un archivo único.
  try {
    html = await hacerHtmlAutocontenido(html);
  } catch(err){
    alert('No se pudo generar el HTML autocontenido: ' + err.message +
          '\n\nSi abriste la página con doble clic (file://), ábrela desde un servidor (GitHub Pages, npm start, etc.).');
    return;
  }

  // Descargar
  var blob = new Blob([html], {type:'text/html;charset=utf-8'});
  var url  = URL.createObjectURL(blob);
  var a    = document.createElement('a');
  a.href = url;
  a.download = 'FURIPS_'+np+'_'+fh+'.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  // Toast
  var t = document.createElement('div');
  t.style.cssText = 'position:fixed;bottom:24px;right:18px;z-index:9999;background:#16a34a;color:#fff;padding:12px 20px;border-radius:10px;font-size:.84rem;box-shadow:0 4px 16px rgba(0,0,0,.25);line-height:1.5';
  t.innerHTML = '💾 <strong>FURIPS_'+np+'_'+fh+'.html</strong><br><span style="opacity:.8;font-size:.76rem">Datos quemados en el HTML</span>';
  document.body.appendChild(t);
  setTimeout(function(){t.remove();}, 5000);
}



// ============ HTML AUTOCONTENIDO ============
async function _fetchTexto(url){
  const r = await fetch(url);
  if(!r.ok) throw new Error(url + ' (' + r.status + ')');
  return r.text();
}
async function _fetchDataUri(url){
  const r = await fetch(url);
  if(!r.ok) throw new Error(url + ' (' + r.status + ')');
  const blob = await r.blob();
  return new Promise(function(resolve, reject){
    const fr = new FileReader();
    fr.onload = function(){ resolve(fr.result); };
    fr.onerror = function(){ reject(new Error('No se pudo leer ' + url)); };
    fr.readAsDataURL(blob);
  });
}
async function _replaceAsync(str, re, fn){
  const matches = [];
  str.replace(re, function(){ matches.push(Array.prototype.slice.call(arguments)); return ''; });
  const results = await Promise.all(matches.map(function(args){ return fn.apply(null, args); }));
  let i = 0;
  return str.replace(re, function(){ return results[i++]; });
}
async function hacerHtmlAutocontenido(html){
  // 1) CSS externo -> <style>
  html = await _replaceAsync(html, /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["'](?!https?:)([^"']+)["'][^>]*>/gi,
    async function(tag, href){ return '<style>\n' + (await _fetchTexto(href)) + '\n</style>'; });
  // 2) JS externo -> <script> en línea
  html = await _replaceAsync(html, /<script\b[^>]*\bsrc=["'](?!https?:)([^"']+)["'][^>]*>\s*<\/script>/gi,
    async function(tag, srcUrl){
      const js = (await _fetchTexto(srcUrl)).replace(/<\/script/gi, '<\\/script');
      return '<script>\n' + js + '\n</script>';
    });
  // 3) Imágenes de /assets -> data URI
  html = await _replaceAsync(html, /(src|href)=(["'])((?:\.\/)?assets\/[^"']+)\2/gi,
    async function(all, attr, q, url){ return attr + '=' + q + (await _fetchDataUri(url)) + q; });
  return html;
}
