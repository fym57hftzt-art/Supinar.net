// ============ EXTRACCIÓN OCR (vía backend) ============
async function extraerDatos(){
  if(!archivoBase64){ mostrarError('up','Primero selecciona un archivo.'); return; }

  mostrarProc(true,'Analizando documento con IA…','Esto puede tomar unos segundos');
  ocultarError('up');
  document.getElementById('tok-info').classList.remove('on');
  document.getElementById('btn-extraer').disabled = true;

  try {
    const res = await Api.extraer({
      archivoBase64: archivoBase64,
      archivoMime: archivoMime,
      accessCode: accessCode
    });

    // Mostrar uso de tokens
    if(res.usage){
      document.getElementById('tok-txt').textContent =
        `Tokens usados: ${res.usage.input_tokens} entrada + ${res.usage.output_tokens} salida`;
      document.getElementById('tok-info').classList.add('on');
    }

    // Llenar formulario
    llenarFormulario(res.datos || {});
    mostrarProc(false);
    setPaso(2,'ok'); setPaso(3,'act');
    document.getElementById('panel-upload').style.display='none';
    document.getElementById('panel-form').style.display='block';
    window.scrollTo({top:0,behavior:'smooth'});

    // Toast resumen verde/rojo
    setTimeout(()=>{
      const verdes = document.querySelectorAll('#panel-form .ocr-filled').length;
      const rojos  = document.querySelectorAll('#panel-form .ocr-empty').length;
      const toast  = document.createElement('div');
      toast.style.cssText='position:fixed;bottom:24px;right:18px;z-index:9999;background:#5E1952;color:#fff;padding:13px 18px;border-radius:10px;font-size:.83rem;box-shadow:0 4px 16px rgba(0,0,0,.25);line-height:1.7';
      toast.innerHTML='🔍 <strong>Extracción completada</strong><br>'
        +'<span style="color:#86efac">■</span> '+verdes+' campos extraídos &nbsp;'
        +'<span style="color:#fca5a5">■</span> '+rojos+' campos vacíos — revisa los rojos';
      document.body.appendChild(toast);
      setTimeout(()=>toast.remove(),6000);
    },400);

  } catch(err){
    mostrarProc(false);
    document.getElementById('btn-extraer').disabled = false;
    mostrarError('up', err.message);
  }
}
