// ============ FORMATO MONEDA ============
function formatMoney(input, dispId){
  var raw = input.value.replace(/[^0-9.]/g, '');
  var num = parseFloat(raw);
  var disp = document.getElementById(dispId);
  if(disp){
    if(!isNaN(num) && raw !== ''){
      disp.textContent = '$' + num.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});
    } else {
      disp.textContent = '$0.00';
    }
  }
}
