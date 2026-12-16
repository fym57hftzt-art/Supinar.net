'use strict';

// Campos que el modelo debe devolver (el backend descarta cualquier otro).
const FIELDS = [
  'v-a1', 'v-a2', 'v-n1', 'v-n2', 'v-td', 'v-nd',
  'v-fn', 'v-sx', 'v-tel', 'v-dir', 'v-dp', 'v-mp',
  'vcond', 'vnat', 'ev-dir', 'ev-fec', 'ev-hor', 'ev-dp',
  'ev-mp', 'ev-zo', 'ev-desc', 'vest', 'veh-marca', 'veh-placa',
  'veh-tipo', 'veh-aseg', 'veh-siras', 'veh-poliza', 'veh-vd', 'veh-vh',
  'veh-auto', 'veh-tope', 'pr-a1', 'pr-a2', 'pr-n1', 'pr-n2',
  'pr-td', 'pr-nd', 'pr-tel', 'pr-dir', 'pr-dp', 'pr-mp',
  'c-a1', 'c-a2', 'c-n1', 'c-n2', 'c-td', 'c-nd',
  'c-tel', 'c-dir', 'c-dp', 'c-mp', 'rem-tipo', 'rem-fec',
  'rem-hor', 'rem-pres', 'rem-cod', 'rem-prof', 'rem-cargo', 'rem-facep',
  'rem-hacep', 'rem-profrec', 'rem-cargorec', 'tr-placa', 'tr-tipo', 'tr-desde',
  'tr-hasta', 'tr-zona', 'med-fi', 'med-hi', 'med-fe', 'med-he',
  'med-dxi', 'med-dxe', 'med-dxi2', 'med-dxe2', 'med-dxi3', 'med-dxe3',
  'med-a1', 'med-a2', 'med-n1', 'med-n2', 'med-td', 'med-nd',
  'med-rm', 'amp-vmed', 'a-frad', 'a-radant', 'a-factura'
];

// Prompt de extracción (idéntico al del sistema original).
const PROMPT = `Eres un experto en formularios FURIPS de Colombia para reclamación de SOAT.
Analiza esta imagen/documento que es un FURIPS de remisión y extrae TODOS los datos que encuentres.
Responde ÚNICAMENTE con un JSON válido sin ningún texto adicional ni backticks, con esta estructura exacta:

{
  "v-a1":"","v-a2":"","v-n1":"","v-n2":"",
  "v-td":"","v-nd":"","v-fn":"","v-sx":"","v-tel":"","v-dir":"","v-dp":"","v-mp":"",
  "vcond":"",
  "vnat":"",
  "ev-dir":"","ev-fec":"","ev-hor":"","ev-dp":"","ev-mp":"","ev-zo":"","ev-desc":"",
  "vest":"",
  "veh-marca":"","veh-placa":"","veh-tipo":"","veh-aseg":"","veh-siras":"","veh-poliza":"","veh-vd":"","veh-vh":"","veh-auto":"","veh-tope":"",
  "pr-a1":"","pr-a2":"","pr-n1":"","pr-n2":"","pr-td":"","pr-nd":"","pr-tel":"","pr-dir":"","pr-dp":"","pr-mp":"",
  "c-a1":"","c-a2":"","c-n1":"","c-n2":"","c-td":"","c-nd":"","c-tel":"","c-dir":"","c-dp":"","c-mp":"",
  "rem-tipo":"","rem-fec":"","rem-hor":"","rem-pres":"","rem-cod":"","rem-prof":"","rem-cargo":"","rem-facep":"","rem-hacep":"","rem-profrec":"","rem-cargorec":"",
  "tr-placa":"","tr-tipo":"","tr-desde":"","tr-hasta":"","tr-zona":"",
  "med-fi":"","med-hi":"","med-fe":"","med-he":"","med-dxi":"","med-dxe":"","med-dxi2":"","med-dxe2":"","med-dxi3":"","med-dxe3":"",
  "med-a1":"","med-a2":"","med-n1":"","med-n2":"","med-td":"","med-nd":"","med-rm":"",
  "amp-vmed":"",
  "a-frad":"","a-radant":"","a-factura":""
}

Notas importantes:
- Las fechas devuélvelas en formato YYYY-MM-DD
- Las horas en formato HH:MM
- vcond puede ser: Conductor, Peaton, Ocupante, Ciclista
- vnat puede ser: Accidente de transito, Sismo, Maremoto, Erupciones Volcanicas, Huracan, Inundaciones, Avalancha, Deslizamiento de Tierra, Incendio Natural, Rayo, Vendaval, Tornado, Explosion, Masacre, Mina Antipersonal, Combate, Incendio, Ataques a Municipios, Otro
- vest puede ser: Asegurado, No Asegurado, Vehiculo fantasma, Poliza Falsa, Vehiculo en fuga
- rem-tipo puede ser: Remision, Orden de Servicio
- Si un campo no aparece en el documento deja el valor vacío ""
- NO inventes datos`;

module.exports = { FIELDS, PROMPT };
