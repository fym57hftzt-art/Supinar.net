// ============ UI HELPERS ============
function setPaso(n, estado){
  const el = document.getElementById('p'+n);
  if(!el) return;
  el.classList.remove('act','ok');
  if(estado) el.classList.add(estado);
}
function mostrarProc(on, msg, sub){
  const el = document.getElementById('proc');
  el.classList.toggle('on', on);
  if(msg) document.getElementById('proc-msg').textContent = msg;
  if(sub) document.getElementById('proc-sub').textContent = sub;
}
function mostrarError(prefix, msg){
  const el = document.getElementById(prefix+'-err');
  const msgEl = document.getElementById(prefix+'-err-msg');
  if(el){ el.classList.add('on'); }
  if(msgEl){ msgEl.textContent = msg; }
}
function ocultarError(prefix){
  const el = document.getElementById(prefix+'-err');
  if(el) el.classList.remove('on');
}

function llenarTabla(){
  const ipsC = document.getElementById('ips-cod').value;
  const ipsR = document.getElementById('ips-razon').value;
  document.getElementById("tbl-c0").textContent = g('a-radant');
  document.getElementById("tbl-c1").textContent = '';
  document.getElementById("tbl-c2").textContent = g('a-factura');
  document.getElementById("tbl-c3").textContent = g('a-consec');
  document.getElementById("tbl-c4").textContent = ipsC;
  document.getElementById("tbl-c5").textContent = g('v-a1');
  document.getElementById("tbl-c6").textContent = g('v-a2');
  document.getElementById("tbl-c7").textContent = g('v-n1');
  document.getElementById("tbl-c8").textContent = g('v-n2');
  document.getElementById("tbl-c9").textContent = g('v-td');
  document.getElementById("tbl-c10").textContent = g('v-nd');
  document.getElementById("tbl-c11").textContent = fdate('v-fn');
  document.getElementById("tbl-c12").textContent = '';
  document.getElementById("tbl-c13").textContent = g('v-sx');
  document.getElementById("tbl-c14").textContent = g('v-dir');
  document.getElementById("tbl-c15").textContent = g('v-dp');
  document.getElementById("tbl-c16").textContent = g('v-mp');
  document.getElementById("tbl-c17").textContent = g('v-tel');
  document.getElementById("tbl-c18").textContent = gr('vcond');
  document.getElementById("tbl-c19").textContent = gr('vnat');
  document.getElementById("tbl-c20").textContent = '';
  document.getElementById("tbl-c21").textContent = g('ev-dir');
  document.getElementById("tbl-c22").textContent = fdate('ev-fec');
  document.getElementById("tbl-c23").textContent = g('ev-hor');
  document.getElementById("tbl-c24").textContent = g('ev-dp');
  document.getElementById("tbl-c25").textContent = g('ev-mp');
  document.getElementById("tbl-c26").textContent = g('ev-zo');
  document.getElementById("tbl-c27").textContent = gr('vest');
  document.getElementById("tbl-c28").textContent = g('veh-marca');
  document.getElementById("tbl-c29").textContent = g('veh-placa');
  document.getElementById("tbl-c30").textContent = g('veh-tipo');
  document.getElementById("tbl-c31").textContent = g('veh-aseg');
  document.getElementById("tbl-c32").textContent = g('veh-poliza');
  document.getElementById("tbl-c33").textContent = fdate('veh-vd');
  document.getElementById("tbl-c34").textContent = fdate('veh-vh');
  document.getElementById("tbl-c35").textContent = g('veh-siras');
  document.getElementById("tbl-c36").textContent = g('veh-tope');
  document.getElementById("tbl-c37").textContent = '';
  document.getElementById("tbl-c38").textContent = '';
  document.getElementById("tbl-c39").textContent = '';
  document.getElementById("tbl-c40").textContent = '';
  document.getElementById("tbl-c41").textContent = '';
  document.getElementById("tbl-c42").textContent = '';
  document.getElementById("tbl-c43").textContent = g('pr-td');
  document.getElementById("tbl-c44").textContent = g('pr-nd');
  document.getElementById("tbl-c45").textContent = g('pr-a1');
  document.getElementById("tbl-c46").textContent = g('pr-a2');
  document.getElementById("tbl-c47").textContent = g('pr-n1');
  document.getElementById("tbl-c48").textContent = g('pr-n2');
  document.getElementById("tbl-c49").textContent = g('pr-dir');
  document.getElementById("tbl-c50").textContent = g('pr-tel');
  document.getElementById("tbl-c51").textContent = g('pr-dp');
  document.getElementById("tbl-c52").textContent = g('pr-mp');
  document.getElementById("tbl-c53").textContent = g('c-a1');
  document.getElementById("tbl-c54").textContent = g('c-a2');
  document.getElementById("tbl-c55").textContent = g('c-n1');
  document.getElementById("tbl-c56").textContent = g('c-n2');
  document.getElementById("tbl-c57").textContent = g('c-td');
  document.getElementById("tbl-c58").textContent = g('c-nd');
  document.getElementById("tbl-c59").textContent = g('c-dir');
  document.getElementById("tbl-c60").textContent = g('c-dp');
  document.getElementById("tbl-c61").textContent = g('c-mp');
  document.getElementById("tbl-c62").textContent = g('c-tel');
  document.getElementById("tbl-c63").textContent = gr('rem-tipo');
  document.getElementById("tbl-c64").textContent = fdate('rem-fec');
  document.getElementById("tbl-c65").textContent = g('rem-hor');
  document.getElementById("tbl-c66").textContent = g('rem-cod');
  document.getElementById("tbl-c67").textContent = g('rem-prof');
  document.getElementById("tbl-c68").textContent = g('rem-cargo');
  document.getElementById("tbl-c69").textContent = fdate('med-fi');
  document.getElementById("tbl-c70").textContent = g('med-hi');
  document.getElementById("tbl-c71").textContent = ipsC;
  document.getElementById("tbl-c72").textContent = getMedico('n1')+' '+getMedico('a1');
  document.getElementById("tbl-c73").textContent = '';
  document.getElementById("tbl-c74").textContent = g('tr-placa');
  document.getElementById("tbl-c75").textContent = '';
  document.getElementById("tbl-c76").textContent = '';
  document.getElementById("tbl-c77").textContent = '';
  document.getElementById("tbl-c78").textContent = '';
  document.getElementById("tbl-c79").textContent = fdate('med-fi');
  document.getElementById("tbl-c80").textContent = g('med-hi');
  document.getElementById("tbl-c81").textContent = fdate('med-fe');
  document.getElementById("tbl-c82").textContent = g('med-he');
  document.getElementById("tbl-c83").textContent = g('med-dxi');
  document.getElementById("tbl-c84").textContent = g('med-dxi2');
  document.getElementById("tbl-c85").textContent = g('med-dxi3');
  document.getElementById("tbl-c86").textContent = g('med-dxe');
  document.getElementById("tbl-c87").textContent = g('med-dxe2');
  document.getElementById("tbl-c88").textContent = g('med-dxe3');
  document.getElementById("tbl-c89").textContent = getMedico('a1');
  document.getElementById("tbl-c90").textContent = getMedico('a2');
  document.getElementById("tbl-c91").textContent = getMedico('n1');
  document.getElementById("tbl-c92").textContent = getMedico('n2');
  document.getElementById("tbl-c93").textContent = getMedico('td');
  document.getElementById("tbl-c94").textContent = getMedico('nd');
  document.getElementById("tbl-c95").textContent = getMedico('rm');
  document.getElementById("tbl-c96").textContent = g('amp-vmed');
  document.getElementById("tbl-c97").textContent = '';
  document.getElementById("tbl-c98").textContent = g('amp-vtr');
  document.getElementById("tbl-c99").textContent = '';
  document.getElementById("tbl-c100").textContent = '';
}

function copiarTabla(){
  llenarTabla();
  const cells = document.querySelectorAll('#tabla-row td');
  const values = Array.from(cells).map(td => td.textContent);
  const tsv = values.join('\t');
  navigator.clipboard.writeText(tsv).then(()=>{
    const ok = document.getElementById('tabla-ok');
    ok.style.display='block';
    setTimeout(()=>ok.style.display='none', 3000);
  });
}

function exportarCSV(){
  llenarTabla();
  const headers = Array.from(document.querySelectorAll('#tabla-furips thead th')).map(th=>'"'+th.title.replace(/"/g,'""')+'"');
  const values  = Array.from(document.querySelectorAll('#tabla-row td')).map(td=>'"'+td.textContent.replace(/"/g,'""')+'"');
  const csv = headers.join(';')+'\n'+values.join(';');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'furips_'+Date.now()+'.csv'; a.click();
  URL.revokeObjectURL(url);
}
