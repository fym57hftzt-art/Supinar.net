// ============ GENERAR FURIPS ============
function g(id){ const el = document.getElementById(id); return el ? (el.value||'') : ''; }
function formatFuripsMoney(val){
  var num = parseFloat((val||'').replace(/[^0-9.]/g,''));
  if(isNaN(num) || val==='') return '';
  return '$'+num.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
}

// Aseguradoras SOAT
function onAsegChange(sel){
  const val = sel.value; // "AT1318|SURAMERICANA"
  const parts = val.split('|');
  const codEl = document.getElementById('veh-aseg');
  if(codEl) codEl.value = parts[0] || '';
}
function getAsegNombre(){
  const sel = document.getElementById('veh-aseg-sel');
  if(!sel || !sel.value) return '';
  const parts = sel.value.split('|');
  return parts[1] || '';
}


// Geo: obtener código y nombre desde select
const DEPTOS_MAP = {};
const MUNICS_MAP = {};
[{"c": "91", "n": "AMAZONAS"}, {"c": "05", "n": "ANTIOQUIA"}, {"c": "15", "n": "ARAUCA"}, {"c": "08", "n": "ATLÁNTICO"}, {"c": "13", "n": "BOLÍVAR"}, {"c": "11", "n": "BOYACÁ"}, {"c": "17", "n": "CALDAS"}, {"c": "18", "n": "CAQUETÁ"}, {"c": "85", "n": "CASANARE"}, {"c": "19", "n": "CAUCA"}, {"c": "20", "n": "CESAR"}, {"c": "27", "n": "CHOCÓ"}, {"c": "23", "n": "CÓRDOBA"}, {"c": "25", "n": "CUNDINAMARCA"}, {"c": "94", "n": "GUAINÍA"}, {"c": "95", "n": "GUAVIARE"}, {"c": "41", "n": "HUILA"}, {"c": "44", "n": "LA GUAJIRA"}, {"c": "47", "n": "MAGDALENA"}, {"c": "50", "n": "META"}, {"c": "52", "n": "NARIÑO"}, {"c": "54", "n": "NORTE DE SANTANDER"}, {"c": "86", "n": "PUTUMAYO"}, {"c": "63", "n": "QUINDÍO"}, {"c": "66", "n": "RISARALDA"}, {"c": "88", "n": "SAN ANDRÉS Y PROVIDENCIA"}, {"c": "68", "n": "SANTANDER"}, {"c": "70", "n": "SUCRE"}, {"c": "73", "n": "TOLIMA"}, {"c": "76", "n": "VALLE DEL CAUCA"}, {"c": "97", "n": "VAUPÉS"}, {"c": "99", "n": "VICHADA"}];
(function(){
  const D=[{"c": "91", "n": "AMAZONAS"}, {"c": "05", "n": "ANTIOQUIA"}, {"c": "15", "n": "ARAUCA"}, {"c": "08", "n": "ATLÁNTICO"}, {"c": "13", "n": "BOLÍVAR"}, {"c": "11", "n": "BOYACÁ"}, {"c": "17", "n": "CALDAS"}, {"c": "18", "n": "CAQUETÁ"}, {"c": "85", "n": "CASANARE"}, {"c": "19", "n": "CAUCA"}, {"c": "20", "n": "CESAR"}, {"c": "27", "n": "CHOCÓ"}, {"c": "23", "n": "CÓRDOBA"}, {"c": "25", "n": "CUNDINAMARCA"}, {"c": "94", "n": "GUAINÍA"}, {"c": "95", "n": "GUAVIARE"}, {"c": "41", "n": "HUILA"}, {"c": "44", "n": "LA GUAJIRA"}, {"c": "47", "n": "MAGDALENA"}, {"c": "50", "n": "META"}, {"c": "52", "n": "NARIÑO"}, {"c": "54", "n": "NORTE DE SANTANDER"}, {"c": "86", "n": "PUTUMAYO"}, {"c": "63", "n": "QUINDÍO"}, {"c": "66", "n": "RISARALDA"}, {"c": "88", "n": "SAN ANDRÉS Y PROVIDENCIA"}, {"c": "68", "n": "SANTANDER"}, {"c": "70", "n": "SUCRE"}, {"c": "73", "n": "TOLIMA"}, {"c": "76", "n": "VALLE DEL CAUCA"}, {"c": "97", "n": "VAUPÉS"}, {"c": "99", "n": "VICHADA"}];
  D.forEach(d=>DEPTOS_MAP[d.c]=d.n);
  const M=[{"c": "001", "n": "MEDELLÍN"}, {"c": "002", "n": "ABEJORRAL"}, {"c": "004", "n": "ABRIAQUÍ"}, {"c": "021", "n": "ALEJANDRÍA"}, {"c": "030", "n": "AMAGÁ"}, {"c": "031", "n": "AMALFI"}, {"c": "034", "n": "ANDES"}, {"c": "036", "n": "ANGELÓPOLIS"}, {"c": "038", "n": "ANGOSTURA"}, {"c": "040", "n": "ANORÍ"}, {"c": "042", "n": "SANTAFÉ DE ANTIOQUIA"}, {"c": "044", "n": "ANZÁ"}, {"c": "045", "n": "APARTADÓ"}, {"c": "051", "n": "ARBOLETES"}, {"c": "055", "n": "ARGELIA"}, {"c": "059", "n": "ARMENIA MANTEQUILLA"}, {"c": "079", "n": "BARBOSA"}, {"c": "086", "n": "BELMIRA"}, {"c": "088", "n": "BELLO"}, {"c": "091", "n": "BETANIA"}, {"c": "093", "n": "BETULIA"}, {"c": "101", "n": "CIUDAD BOLÍVAR"}, {"c": "107", "n": "BRICEÑO"}, {"c": "113", "n": "BURITICÁ"}, {"c": "120", "n": "CÁCERES"}, {"c": "125", "n": "CAICEDO"}, {"c": "129", "n": "CALDAS"}, {"c": "134", "n": "CAMPAMENTO"}, {"c": "138", "n": "CAÑASGORDAS"}, {"c": "142", "n": "CARACOLÍ"}, {"c": "145", "n": "CARAMANTA"}, {"c": "147", "n": "CAREPA"}, {"c": "148", "n": "EL CARMEN DE VIBORAL"}, {"c": "150", "n": "CAROLINA DEL PRÍNCIPE"}, {"c": "154", "n": "CAUCASIA"}, {"c": "172", "n": "CHIGORODÓ"}, {"c": "190", "n": "CISNEROS"}, {"c": "197", "n": "COCORNÁ"}, {"c": "206", "n": "CONCEPCIÓN"}, {"c": "209", "n": "CONCORDIA"}, {"c": "212", "n": "COPACABANA"}, {"c": "234", "n": "DABEIBA"}, {"c": "237", "n": "DONMATÍAS"}, {"c": "240", "n": "EBÉJICO"}, {"c": "250", "n": "EL BAGRE"}, {"c": "264", "n": "ENTRERRÍOS"}, {"c": "266", "n": "ENVIGADO"}, {"c": "282", "n": "FREDONIA"}, {"c": "284", "n": "FRONTINO"}, {"c": "306", "n": "GIRALDO"}, {"c": "308", "n": "GIRARDOTA"}, {"c": "310", "n": "GÓMEZ PLATA"}, {"c": "313", "n": "GRANADA"}, {"c": "315", "n": "GUADALUPE"}, {"c": "318", "n": "GUARNE"}, {"c": "321", "n": "GUATAPÉ"}, {"c": "347", "n": "HELICONIA"}, {"c": "353", "n": "HISPANIA"}, {"c": "360", "n": "ITAGÜÍ"}, {"c": "361", "n": "ITUANGO"}, {"c": "364", "n": "JARDÍN"}, {"c": "368", "n": "JERICÓ"}, {"c": "376", "n": "LA CEJA"}, {"c": "380", "n": "LA ESTRELLA"}, {"c": "390", "n": "LA PINTADA"}, {"c": "400", "n": "LA UNIÓN"}, {"c": "411", "n": "LIBORINA"}, {"c": "425", "n": "MACEO"}, {"c": "440", "n": "MARINILLA"}, {"c": "467", "n": "MONTEBELLO"}, {"c": "475", "n": "MURINDÓ"}, {"c": "480", "n": "MUTATÁ"}, {"c": "483", "n": "NARIÑO"}, {"c": "490", "n": "NECOCLÍ"}, {"c": "495", "n": "NECHÍ"}, {"c": "501", "n": "OLAYA"}, {"c": "541", "n": "PEÑOL"}, {"c": "543", "n": "PEQUE"}, {"c": "576", "n": "PUEBLO RICO"}, {"c": "579", "n": "PUERTO BERRÍO"}, {"c": "585", "n": "PUERTO NARE"}, {"c": "591", "n": "PUERTO TRIUNFO"}, {"c": "604", "n": "REMEDIOS"}, {"c": "607", "n": "RETIRO"}, {"c": "615", "n": "RIONEGRO"}, {"c": "628", "n": "SABANALARGA"}, {"c": "631", "n": "SABANETA"}, {"c": "642", "n": "SALGAR"}, {"c": "647", "n": "SAN ANDRÉS DE CUERQUIA"}, {"c": "649", "n": "SAN CARLOS"}, {"c": "652", "n": "SAN FRANCISCO"}, {"c": "656", "n": "SAN JERÓNIMO"}, {"c": "658", "n": "SAN JOSÉ DE LA MONTAÑA"}, {"c": "659", "n": "SAN JUAN DE URABÁ"}, {"c": "660", "n": "SAN LUIS"}, {"c": "664", "n": "SAN PEDRO"}, {"c": "665", "n": "SAN PEDRO DE URABÁ"}, {"c": "667", "n": "SAN RAFAEL"}, {"c": "670", "n": "SAN ROQUE"}, {"c": "674", "n": "SAN VICENTE"}, {"c": "679", "n": "SANTA BÁRBARA"}, {"c": "686", "n": "SANTA ROSA DE OSOS"}, {"c": "690", "n": "SANTO DOMINGO"}, {"c": "697", "n": "EL SANTUARIO"}, {"c": "736", "n": "SEGOVIA"}, {"c": "756", "n": "SONSÓN"}, {"c": "761", "n": "SOPETRÁN"}, {"c": "789", "n": "TÁMESIS"}, {"c": "790", "n": "TARAZÁ"}, {"c": "792", "n": "TARSO"}, {"c": "809", "n": "TITIRIBÍ"}, {"c": "819", "n": "TOLEDO"}, {"c": "837", "n": "TURBO"}, {"c": "842", "n": "URAMITA"}, {"c": "847", "n": "URRAO"}, {"c": "854", "n": "VALDIVIA"}, {"c": "856", "n": "VALPARAÍSO"}, {"c": "858", "n": "VEGACHÍ"}, {"c": "861", "n": "VENECIA"}, {"c": "873", "n": "VIGÍA DEL FUERTE"}, {"c": "885", "n": "YALÍ"}, {"c": "887", "n": "YARUMAL"}, {"c": "890", "n": "YOLOMBÓ"}, {"c": "893", "n": "YONDÓ"}, {"c": "895", "n": "ZARAGOZA"}];
  M.forEach(m=>MUNICS_MAP[m.c]=m.n);
})();
function getGeo(id){
  const el = document.getElementById(id);
  if(!el || !el.value) return '';
  const code = el.value;
  const name = DEPTOS_MAP[code] || MUNICS_MAP[code] || '';
  return name ? name + ' - ' + code : code;
}

// Médicos fijos de la institución
const MEDICOS_IPS = [
  {a1:'HERMOSO',a2:'CASTRO',n1:'MARTHIAN',n2:'YAMANI',td:'CC',nd:'1034309428',rm:'21867'},
  {a1:'MONTOYA',a2:'BAENA',n1:'ANTONIO',n2:'',td:'CC',nd:'72181150',rm:'147408'},
  {a1:'GUISAO',a2:'VALLEJO',n1:'MARIA',n2:'CAMILA',td:'CC',nd:'1000568320',rm:'1000568320'},
];
function getMedico(campo){
  const sel = document.getElementById('med-selector');
  const idx = sel ? parseInt(sel.value) : 0;
  const m = MEDICOS_IPS[idx] || MEDICOS_IPS[0];
  return m[campo]||'';
}
function gr(name){ const el = document.querySelector(`input[name="${name}"]:checked`); return el ? el.value : ''; }
function c(on){ return `<span class="fchk${on?' on':''}">${on?'✓':''}</span>`; }
function fdate(id){
  const v = g(id); if(!v) return '';
  const p = v.split('-'); return p.length===3 ? `${p[2]}/${p[1]}/${p[0]}` : v;
}

function generarFURIPS(){
  const ipsR = document.getElementById('ips-razon').value;
  const ipsC = document.getElementById('ips-cod').value;
  const ipsN = document.getElementById('ips-nit').value;
  const ipsRep = document.getElementById('ips-rep').value;

  const escTag = `<img src='assets/escudo-colombia.jpg' width='68' height='68' style='flex-shrink:0;object-fit:contain' alt='Escudo de Colombia'>`;  
  const logoTag = `<div style="width:70px;height:70px;flex-shrink:0;display:flex;align-items:flex-end;justify-content:center;background:#fff;border-radius:4px;padding:2px;margin-top:18px"><img src="assets/logo-supinar.jpeg" style="width:66px;height:66px;object-fit:contain" alt="Supinar Fisioterapia Especializada"></div>`;
  const vcond = gr('vcond'), vnat = gr('vnat'), vest = gr('vest');
  const vtipo = g('veh-tipo');
  const tiposV = ['Automovil','Bus','Buseta','Camion','Camioneta','Microbus','Motocicleta','Taxi','Volqueta','Otro'];

  const html =
  `<div class="fd"><div class="fr">
  <div class="fp">PARTE A</div>
  <div class="fh">${escTag}<div class="fht">REPUBLICA DE COLOMBIA<br>MINISTERIO DE SALUD Y PROTECCION SOCIAL<br>FORMULARIO UNICO DE RECLAMACION DE LAS INSTITUCIONES PRESTADORAS DE SERVICIOS DE SALUD<br>POR SERVICIOS PRESTADOS A VICTIMAS DE EVENTOS CATASTROFICOS Y ACCIDENTES DE TRANSITO<br>PRESTADORES DE SERVICIOS DE SALUD - FURIPS</div>${logoTag}</div>

  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">Fecha Radicacion</div><div class="fcv" style="color:#B5331B;font-weight:900">${fdate('a-frad')}</div></div><div class="fc" style="flex:.5"><div class="fcl">RG</div><div class="fcv"></div></div><div class="fc" style="flex:2"><div class="fcl">No. Radicado</div><div class="fcv">${g('a-nrad')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">No. Radicacion Anterior</div><div class="fcv">${g('a-radant')}</div></div><div class="fc" style="flex:2"><div class="fcl">Nro Factura / Cuenta de cobro</div><div class="fcv" style="color:#B5331B;font-weight:900">${g('a-factura')}</div></div><div class="fc"><div class="fcl">Nro Consec</div><div class="fcv">${g('a-consec')}</div></div></div>

  <div class="fs-sec">I. DATOS DE LA INSTITUCION PRESTADORA DE SERVICIOS DE SALUD</div>
  <div class="frow"><div class="fc" style="flex:3"><div class="fcl">Razon Social</div><div class="fcv">${ipsR}</div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">Codigo Habilitacion</div><div class="fcv">${ipsC}</div></div><div class="fc" style="flex:2"><div class="fcl">Nit</div><div class="fcv">${ipsN}</div></div></div>

  <div class="fs-sec">II. DATOS DE LA VICTIMA</div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">1er Apellido</div><div class="fcv">${g('v-a1')}</div></div><div class="fc" style="flex:2"><div class="fcl">2do. Apellido</div><div class="fcv">${g('v-a2')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">1er Nombre</div><div class="fcv">${g('v-n1')}</div></div><div class="fc" style="flex:2"><div class="fcl">2do Nombre</div><div class="fcv">${g('v-n2')}</div></div></div>
  <div class="frow"><div class="fc"><div class="fcl">Tipo Doc</div><div class="fcv">${g('v-td')}</div></div><div class="fc" style="flex:2"><div class="fcl">No. Documento</div><div class="fcv">${g('v-nd')}</div></div><div class="fc"><div class="fcl">Fecha Nac.</div><div class="fcv">${fdate('v-fn')}</div></div><div class="fc"><div class="fcl">Sexo</div><div class="fcv">${g('v-sx')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:4"><div class="fcl">Direccion Residencia</div><div class="fcv">${g('v-dir')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:3"><div class="fcl">Departamento</div><div class="fcv">${getGeo('v-dp')}</div></div><div class="fc" style="flex:2"><div class="fcl">Telefono</div><div class="fcv">${g('v-tel')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:4"><div class="fcl">Municipio</div><div class="fcv">${getGeo('v-mp')}</div></div></div>
  <div class="frow"><div class="fc"><div class="fcl">Condicion</div><div class="fcv" style="border:none;display:flex;gap:10px;font-size:9px">
    ${c(vcond==='Conductor')} Conductor &nbsp;${c(vcond==='Peaton')} Peaton &nbsp;${c(vcond==='Ocupante')} Ocupante &nbsp;${c(vcond==='Ciclista')} Ciclista
  </div></div></div>

  <div class="fs-sec">III. DATOS DEL SITIO DEL EVENTO O ACCIDENTE DE TRANSITO</div>
  <div style="font-size:8.5px;margin-bottom:5px">
    <!-- Accidente de tránsito -->
    <div style="margin-bottom:4px">
      ${c(vnat==='Accidente de transito')} <strong>Accidente de tránsito</strong>
    </div>
    <!-- Tabla alineada Naturales + Terroristas -->
    <table style="width:100%;border-collapse:collapse;font-size:8.5px;margin-bottom:3px">
      <tr>
        <td style="font-weight:bold;vertical-align:top;width:68px;padding:2px 4px 2px 0">Naturales:</td>
        <td style="width:22%;padding:2px 6px">${c(vnat==='Sismo')} Sismo</td>
        <td style="width:22%;padding:2px 6px">${c(vnat==='Maremoto')} Maremoto</td>
        <td style="width:28%;padding:2px 6px">${c(vnat==='Erupciones Volcanicas')} Erupciones Volcánicas</td>
        <td style="width:22%;padding:2px 6px">${c(vnat==='Huracan')} Huracán</td>
      </tr>
      <tr>
        <td style="padding:2px 4px 2px 0"></td>
        <td style="padding:2px 6px">${c(vnat==='Inundaciones')} Inundaciones</td>
        <td style="padding:2px 6px">${c(vnat==='Avalancha')} Avalancha</td>
        <td style="padding:2px 6px">${c(vnat==='Deslizamiento de Tierra')} Deslizamiento de Tierra</td>
        <td style="padding:2px 6px">${c(vnat==='Incendio Natural')} Incendio Natural</td>
      </tr>
      <tr>
        <td style="padding:2px 4px 4px 0"></td>
        <td style="padding:2px 6px 4px">${c(vnat==='Rayo')} Rayo</td>
        <td style="padding:2px 6px 4px">${c(vnat==='Vendaval')} Vendaval</td>
        <td style="padding:2px 6px 4px">${c(vnat==='Tornado')} Tornado</td>
        <td style="padding:2px 6px 4px"></td>
      </tr>
      <tr>
        <td style="font-weight:bold;vertical-align:top;padding:2px 4px 2px 0">Terroristas:</td>
        <td style="padding:2px 6px">${c(vnat==='Explosion')} Explosión</td>
        <td style="padding:2px 6px">${c(vnat==='Masacre')} Masacre</td>
        <td style="padding:2px 6px">${c(vnat==='Mina Antipersonal')} Mina Antipersonal</td>
        <td style="padding:2px 6px">${c(vnat==='Combate')} Combate</td>
      </tr>
      <tr>
        <td style="padding:2px 4px 2px 0"></td>
        <td style="padding:2px 6px">${c(vnat==='Incendio')} Incendio</td>
        <td style="padding:2px 6px">${c(vnat==='Ataques a Municipios')} Ataques a Municipios</td>
        <td></td>
        <td></td>
      </tr>
    </table>
    <!-- Otro -->
    <div style="display:flex;align-items:center;gap:6px">
      ${c(vnat==='Otro')} Otro &nbsp; ¿Cuál?
      <span style="border-bottom:1px solid #333;display:inline-block;min-width:180px;padding-bottom:1px">${g('ev-nat-otro')}</span>
    </div>
  </div>
  <div class="frow"><div class="fc" style="flex:4"><div class="fcl">Direccion de la ocurrencia</div><div class="fcv">${g('ev-dir')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">Fecha Evento/Accidente</div><div class="fcv" style="color:#B5331B;font-weight:900">${fdate('ev-fec')}</div></div><div class="fc"><div class="fcl">Hora</div><div class="fcv">${g('ev-hor')}</div></div><div class="fc" style="flex:2"><div class="fcl">Departamento</div><div class="fcv">${getGeo('ev-dp')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:3"><div class="fcl">Municipio</div><div class="fcv">${getGeo('ev-mp')}</div></div><div class="fc"><div class="fcl">Zona</div><div class="fcv">${g('ev-zo')}</div></div></div>
  <div style="margin-bottom:6px"><div class="fcl">Descripcion del Accidente</div><div class="fdesc">${g('ev-desc')}</div></div>

  <div class="fs-sec">IV. DATOS DEL VEHICULO DE ACCIDENTE DE TRANSITO</div>
  <div style="font-size:8.5px;margin-bottom:5px">${c(vest==='Asegurado')} Asegurado &nbsp;${c(vest==='No Asegurado')} No Asegurado &nbsp;${c(vest==='Vehiculo fantasma')} Vehiculo fantasma &nbsp;${c(vest==='Poliza Falsa')} Poliza Falsa &nbsp;${c(vest==='Vehiculo en fuga')} Vehiculo en fuga</div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">Marca</div><div class="fcv">${g('veh-marca')}</div></div><div class="fc" style="flex:2"><div class="fcl">Placa</div><div class="fcv">${g('veh-placa')}</div></div></div>
  <div style="font-size:8.5px;margin-bottom:5px">${tiposV.map(t=>c(vtipo===t)+' '+t).join(' &nbsp; ')}</div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">Codigo Aseguradora</div><div class="fcv">${g('veh-aseg')}</div></div><div class="fc" style="flex:2"><div class="fcl">Nombre Aseguradora</div><div class="fcv">${getAsegNombre()}</div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">No. Radicado SIRAS</div><div class="fcv">${g('veh-siras')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">No. de la Poliza</div><div class="fcv">${g('veh-poliza')}</div></div><div class="fc"><div class="fcl">Interv. Autoridad SI ${c(g('veh-auto')==='SI')} NO ${c(g('veh-auto')==='NO')}</div><div class="fcv"></div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">Vigencia Desde</div><div class="fcv" style="color:#B5331B;font-weight:900">${fdate('veh-vd')}</div></div><div class="fc" style="flex:2"><div class="fcl">Hasta</div><div class="fcv" style="color:#B5331B;font-weight:900">${fdate('veh-vh')}</div></div><div class="fc"><div class="fcl">Tope Poliza SI ${c(g('veh-tope')==='SI')} NO ${c(g('veh-tope')==='NO')}</div><div class="fcv"></div></div></div>

  <div class="fs-sec">V. DATOS DEL PROPIETARIO DEL VEHICULO</div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">1er Apellido o Razon Social</div><div class="fcv">${g('pr-a1')}</div></div><div class="fc" style="flex:2"><div class="fcl">2do. Apellido</div><div class="fcv">${g('pr-a2')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">1er Nombre</div><div class="fcv">${g('pr-n1')}</div></div><div class="fc" style="flex:2"><div class="fcl">2do. Nombre</div><div class="fcv">${g('pr-n2')}</div></div></div>
  <div class="frow"><div class="fc"><div class="fcl">Tipo Doc</div><div class="fcv">${g('pr-td')}</div></div><div class="fc" style="flex:2"><div class="fcl">No. Documento</div><div class="fcv">${g('pr-nd')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:4"><div class="fcl">Direccion Residencia</div><div class="fcv">${g('pr-dir')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:3"><div class="fcl">Departamento</div><div class="fcv">${getGeo('pr-dp')}</div></div><div class="fc" style="flex:2"><div class="fcl">Telefono</div><div class="fcv">${g('pr-tel')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:4"><div class="fcl">Municipio Residencia</div><div class="fcv">${getGeo('pr-mp')}</div></div></div>

  </div></div>

  <div class="fpb"><div class="fr">
  <div class="fp">PARTE B</div>
  <div class="fh">${escTag}<div class="fht">REPUBLICA DE COLOMBIA<br>MINISTERIO DE SALUD Y PROTECCION SOCIAL<br>FORMULARIO UNICO DE RECLAMACION DE LAS INSTITUCIONES PRESTADORAS DE SERVICIOS DE SALUD<br>POR SERVICIOS PRESTADOS A VICTIMAS DE PERSONAS JURIDICAS - FURIPS</div>${logoTag}</div>

  <div class="fs-sec">VI. DATOS DEL CONDUCTOR DEL VEHICULO INVOLUCRADO EN EL ACCIDENTE DE TRANSITO</div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">1er Apellido</div><div class="fcv">${g('c-a1')}</div></div><div class="fc" style="flex:2"><div class="fcl">2do. Apellido</div><div class="fcv">${g('c-a2')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">1er Nombre</div><div class="fcv">${g('c-n1')}</div></div><div class="fc" style="flex:2"><div class="fcl">2do. Nombre</div><div class="fcv">${g('c-n2')}</div></div></div>
  <div class="frow"><div class="fc"><div class="fcl">Tipo Doc</div><div class="fcv">${g('c-td')}</div></div><div class="fc" style="flex:2"><div class="fcl">No. Documento</div><div class="fcv">${g('c-nd')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:4"><div class="fcl">Direccion Residencia</div><div class="fcv">${g('c-dir')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:3"><div class="fcl">Departamento</div><div class="fcv">${getGeo('c-dp')}</div></div><div class="fc" style="flex:2"><div class="fcl">Telefono</div><div class="fcv">${g('c-tel')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:4"><div class="fcl">Municipio Residencia</div><div class="fcv">${getGeo('c-mp')}</div></div></div>

  <div class="fs-sec">VII. DATOS DE REMISION</div>
  <div class="frow"><div class="fc"><div class="fcl">Remision</div><div class="fcv">${c(false)}</div></div><div class="fc"><div class="fcl">Orden de Servicio</div><div class="fcv">${c(false)}</div></div><div class="fc" style="flex:2"><div class="fcl">Fecha remision</div><div class="fcv"></div></div><div class="fc"><div class="fcl">a las</div><div class="fcv"></div></div></div>
  <div class="frow"><div class="fc" style="flex:4"><div class="fcl">Prestador que remite</div><div class="fcv"></div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">Codigo de inscripcion</div><div class="fcv"></div></div></div>
  <div class="frow"><div class="fc" style="flex:3"><div class="fcl">Profesional que remite</div><div class="fcv"></div></div><div class="fc" style="flex:2"><div class="fcl">Cargo</div><div class="fcv"></div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">Fecha aceptacion</div><div class="fcv"></div></div><div class="fc"><div class="fcl">a las</div><div class="fcv"></div></div></div>
  <div class="frow"><div class="fc" style="flex:4"><div class="fcl">Prestador que recibe</div><div class="fcv"></div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">Codigo de inscripcion</div><div class="fcv"></div></div></div>
  <div class="frow"><div class="fc" style="flex:3"><div class="fcl">Profesional que recibe</div><div class="fcv"></div></div><div class="fc" style="flex:2"><div class="fcl">Cargo</div><div class="fcv"></div></div></div>

  <div class="fs-sec">VIII. AMPARO DE TRANSPORTE Y MOVILIZACION DE LA VICTIMA</div>
  <div class="fsm" style="margin-bottom:3px">Diligenciar unicamente para el transporte desde el sitio del evento hasta la primera IPS (Transporte Primario)</div>
  <div class="frow"><div class="fc"><div class="fcl">Datos de Vehiculo - Placa No.</div><div class="fcv"></div></div></div>
  <div class="frow"><div class="fc" style="flex:3"><div class="fcl">Transporto la victima desde</div><div class="fcv"></div></div><div class="fc" style="flex:3"><div class="fcl">Hasta</div><div class="fcv"></div></div></div>
  <div class="frow"><div class="fc"><div class="fcl">Amb. Basica</div><div class="fcv">${c(false)}</div></div><div class="fc"><div class="fcl">Amb. Medicada</div><div class="fcv">${c(false)}</div></div><div class="fc"><div class="fcl">Zona U</div><div class="fcv">${c(false)}</div></div><div class="fc"><div class="fcl">R</div><div class="fcv">${c(false)}</div></div></div>

  <div class="fs-sec">IX. CERTIFICADO DE LA ATENCION MEDICA DE LA VICTIMA COMO PRUEBA DEL ACCIDENTE O EVENTO</div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">Fecha de ingreso</div><div class="fcv" style="color:#B5331B;font-weight:900">${fdate('med-fi')}</div></div><div class="fc"><div class="fcl">a las</div><div class="fcv">${g('med-hi')}</div></div><div class="fc" style="flex:2"><div class="fcl">Fecha de egreso</div><div class="fcv" style="color:#B5331B;font-weight:900">${fdate('med-fe')}</div></div><div class="fc"><div class="fcl">a las</div><div class="fcv">${g('med-he')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">Codigo Dx principal Ingreso</div><div class="fcv">${g('med-dxi')}</div></div><div class="fc" style="flex:2"><div class="fcl">Codigo Dx principal Egreso</div><div class="fcv">${g('med-dxe')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">Otro Dx Ingreso</div><div class="fcv">${g('med-dxi2')}</div></div><div class="fc" style="flex:2"><div class="fcl">Otro Dx Egreso</div><div class="fcv">${g('med-dxe2')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">Otro Dx Ingreso</div><div class="fcv">${g('med-dxi3')}</div></div><div class="fc" style="flex:2"><div class="fcl">Otro Dx Egreso</div><div class="fcv">${g('med-dxe3')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">1er Apellido Medico</div><div class="fcv">${getMedico('a1')}</div></div><div class="fc" style="flex:2"><div class="fcl">2do. Apellido Medico</div><div class="fcv">${getMedico('a2')}</div></div></div>
  <div class="frow"><div class="fc" style="flex:2"><div class="fcl">1er Nombre Medico</div><div class="fcv">${getMedico('n1')}</div></div><div class="fc" style="flex:2"><div class="fcl">2do Nombre Medico</div><div class="fcv">${getMedico('n2')}</div></div></div>
  <div class="frow"><div class="fc"><div class="fcl">Tipo Doc</div><div class="fcv">${getMedico('td')}</div></div><div class="fc" style="flex:2"><div class="fcl">No. Documento</div><div class="fcv">${getMedico('nd')}</div></div><div class="fc" style="flex:2"><div class="fcl">No. Registro Medico</div><div class="fcv">${getMedico('rm')}</div></div></div>

  <div class="fs-sec">X. AMPAROS QUE RECLAMA</div>
  <table class="ftab"><tr><th></th><th>Valor total facturado</th><th>Valor reclamado al FOSYGA</th></tr><tr><td>Gastos medicos quirurgicos</td><td>${formatFuripsMoney(g('amp-vmed'))}</td><td></td></tr><tr><td>Gastos de transporte y movilizacion de la victima</td><td>${formatFuripsMoney(g('amp-vtr'))}</td><td></td></tr></table>
  <div class="fsm" style="margin-top:4px">El total facturado y reclamado descrito en este numeral se debe detallar y hacer descripcion de las actividades, procedimientos, medicamentos, insumos, suministros, materiales, dentro del anexo tecnico numero 2</div>

  <div class="fs-sec">XI. DECLARACIONES DE LA INSTITUCION PRESTADORA DE SERVICIOS DE SALUD.</div>
  <div class="fsm" style="text-align:justify;margin-bottom:16px">Como representante legal o Gerente de la Institucion Prestadora de Servicios de Salud, declaro bajo la gravedad de juramento que toda la informacion contenida en este formulario es cierta y podra ser verificada por la Compania de Seguros, por la Direccion de Administracion de Fondos de la Proteccion Social o quien haga sus veces, por el Administrador Fiduciario del Fondo de Solidaridad y Garantia Fosyga, por la Superintendencia Nacional de Salud o la Contraloria General de la Republica de no ser asi, acepto todas las consecuencias legales que produzca esta situacion. Adicionalmente, manifiesto que la reclamacion no ha sido presentada con anterioridad ni se ha recibido pago alguno por las sumas reclamadas.</div>
  <div class="ffirma">
    <div class="ffirma-c" style="min-width:220px;text-align:center">
      <div class="ffirma-l">${g('ips-rep')}</div>
      <div class="ffirma-sub">NOMBRE</div>
    </div>
    <div class="ffirma-c" style="min-width:220px;text-align:center">
      <img src="assets/firma-representante.jpg" style="height:44px;max-width:180px;object-fit:contain;display:block;margin:0 auto 0 auto;position:relative;top:8px">
      <div class="ffirma-l">&nbsp;</div>
      <div class="ffirma-sub">FIRMA DEL REPRESENTANTE LEGAL O GERENTE</div>
    </div>
  </div>
  </div></div>`;

  document.getElementById('furips-output').innerHTML = html;
  setPaso(3,'ok'); setPaso(4,'act');
  document.getElementById('panel-prev').style.display='block';
  document.getElementById('tc-furips').classList.add('on');
  document.getElementById('tc-form').classList.remove('on');
  document.getElementById('panel-prev').scrollIntoView({behavior:'smooth'});
  // Mostrar y llenar tabla
  document.getElementById('panel-tabla').style.display='block';
  llenarTabla();
}
