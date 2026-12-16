// ============ ARCHIVO ============
function onDrag(e, enter){
  e.preventDefault();
  document.getElementById('zona').classList.toggle('drag', enter);
}
function onDrop(e){
  e.preventDefault();
  document.getElementById('zona').classList.remove('drag');
  if(e.dataTransfer.files[0]) onFile(e.dataTransfer.files[0]);
}
function onFile(file){
  if(!file) return;
  const maxMB = window.FURIPS_CONFIG.MAX_FILE_MB;
  if(file.size > maxMB*1024*1024){
    mostrarError('up', `El archivo supera ${maxMB} MB.`); return;
  }
  if((file.type||'').indexOf('image/')===0 && file.size > window.FURIPS_CONFIG.MAX_IMAGE_MB*1024*1024){
    mostrarError('up', `Las imágenes no pueden superar ${window.FURIPS_CONFIG.MAX_IMAGE_MB} MB. Reduce la resolución o sube el PDF.`); return;
  }
  ocultarError('up');
  archivoActual = file;
  document.getElementById('arch-nom').textContent = file.name;
  document.getElementById('arch-tam').textContent = (file.size/1024).toFixed(1)+' KB';
  document.getElementById('arch-ok').classList.add('on');
  document.getElementById('btn-extraer').disabled = true;   // se habilita cuando el archivo termina de leerse
  archivoBase64 = ''; archivoMime = '';

  const reader = new FileReader();
  reader.onload = function(ev){
    const data = ev.target.result;
    archivoBase64 = data.split(',')[1];
    archivoMime = file.type || 'image/jpeg';
    document.getElementById('btn-extraer').disabled = false;
  };
  reader.onerror = function(){ mostrarError('up','No se pudo leer el archivo. Intenta de nuevo.'); };
  reader.readAsDataURL(file);
}
