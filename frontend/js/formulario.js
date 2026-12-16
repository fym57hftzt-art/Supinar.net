function llenarFormulario(datos){
  const camposTexto = ['v-a1','v-a2','v-n1','v-n2','v-nd','v-tel','v-dir','v-dp','v-mp','v-fn',
    'ev-dir','ev-fec','ev-hor','ev-dp','ev-mp','ev-zo','ev-desc','ev-nat-otro',
    'veh-marca','veh-placa','veh-aseg','veh-siras','veh-poliza','veh-vd','veh-vh',
    'pr-a1','pr-a2','pr-n1','pr-n2','pr-nd','pr-tel','pr-dir','pr-dp','pr-mp',
    'c-a1','c-a2','c-n1','c-n2','c-nd','c-tel','c-dir','c-dp','c-mp',
    'rem-fec','rem-hor','rem-pres','rem-cod','rem-prof','rem-cargo','rem-facep','rem-hacep','rem-profrec','rem-cargorec',
    'tr-placa','tr-desde','tr-hasta',
    'med-fi','med-hi','med-fe','med-he','med-dxi','med-dxe','med-dxi2','med-dxe2','med-dxi3','med-dxe3',
    'med-nd','med-rm',
    'amp-vmed','amp-vtr',
    'a-frad','a-nrad','a-radant','a-factura','a-consec'
  ];
  const camposSelect = ['v-td','v-sx','veh-tipo','veh-auto','veh-tope','pr-td','c-td','tr-tipo','med-td'];
  const radios = { vcond:'vcond', vnat:'vnat', vest:'vest', 'rem-tipo':'rem-tipo', 'tr-zona':'tr-zona' };

  camposTexto.forEach(id=>{
    const el = document.getElementById(id);
    if(!el) return;
    el.classList.remove('ocr-filled','ocr-empty');
    if(datos[id] !== undefined && datos[id] !== ''){
      el.value = datos[id];
      el.classList.add('ocr-filled');
    } else {
      el.classList.add('ocr-empty');
    }
  });
  camposSelect.forEach(id=>{
    const el = document.getElementById(id);
    if(!el) return;
    el.classList.remove('ocr-filled','ocr-empty');
    if(datos[id] !== undefined && datos[id] !== ''){
      el.value = datos[id];
      el.classList.add('ocr-filled');
    } else {
      el.classList.add('ocr-empty');
    }
  });
  Object.keys(radios).forEach(key=>{
    if(datos[key]){
      const rads = document.querySelectorAll(`input[name="${radios[key]}"]`);
      rads.forEach(r=>{ if(r.value === datos[key]) r.checked = true; });
    }
  });
}
