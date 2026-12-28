var STATES=["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];
var PRODUCTS={"Whole Life":[["Contoso Life","Children's Whole Life"],["Contoso Life","Final Expense Plus (New)"]],
 "Term Life":[["Contoso Life","Term Life Express"],["Contoso Life","Term Life Answers"]],
 "Universal Life":[["Contoso Life","Guaranteed UL Protector"]],"Indexed Universal Life":[["Contoso Life","Income Advantage IUL"]],
 "Critical Illness":[["Contoso Life","Critical Care Benefit"]],"Accidental Death":[["Contoso Life","Accident Shield"]]};
var q=new URLSearchParams(location.search), st=document.getElementById('ddlState');
STATES.forEach(function(s){var o=document.createElement('option');o.textContent=s;st.appendChild(o);});
st.value=q.get('state')||'Florida';
document.getElementById('today').textContent=new Date().toLocaleDateString('en-US');
document.getElementById('mode').value=q.get('mode')||'grow';
['txtFirstName','txtLastName'].forEach(function(id){document.getElementById(id).value=q.get(id)||'';});
document.getElementById('ddlGender').value=q.get('gender')||'';
var pt=document.getElementById('ddlProductType'), btn=document.getElementById('btnFindAvailableProducts');
pt.value=q.get('ptype')||'';
function sync(){btn.disabled=!pt.value; pt.classList.toggle('req',!pt.value);} pt.addEventListener('change',sync); sync();
// "Postback": the whole iframe document reloads, then the grid appears after a short server delay.
document.getElementById('form1').addEventListener('submit',function(){var d=document.createElement('div');d.className='loading';d.textContent='Loading...';document.body.appendChild(d);});
if(q.get('find')&&pt.value){
  var d=document.createElement('div');d.className='loading';d.textContent='Loading products...';document.body.appendChild(d);
  setTimeout(function(){
    d.remove(); document.getElementById('hint').classList.add('hidden');
    var rows=(PRODUCTS[pt.value]||[]).map(function(p,i){return '<tr><td><b>'+p[0]+'</b></td><td>'+p[1]+'</td><td><input type="button" class="btn" value="Select" onclick="pick('+i+')"><span class="esign">e-Sign</span></td></tr>';}).join('');
    document.getElementById('results').innerHTML='<table id="GridView1" class="table table-striped"><tr><th><a href="#">Carrier</a> ▲</th><th><a href="#">Product</a></th><th>e-App</th></tr>'+(rows||'<tr><td colspan="3">No products found.</td></tr>')+'</table>';
    window.__fitFrame&&window.__fitFrame();
  }, 1800);
}
function pick(i){ var p=PRODUCTS[pt.value][i]; window.top.location.href='application.html?product='+encodeURIComponent(p[1])+'&mode='+(q.get('mode')||'grow')+'&first='+encodeURIComponent(q.get('txtFirstName')||'')+'&last='+encodeURIComponent(q.get('txtLastName')||''); }
