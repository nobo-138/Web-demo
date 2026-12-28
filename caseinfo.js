var STATES=["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Puerto Rico","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington D.C.","Washington","West Virginia","Wisconsin","Wyoming"];
var PRODUCTS={"Whole Life":["Childrens Whole Life","Final Expense Plus (New)"],"Term Life":["Term Life Express","Term Life Answers"],"Universal Life":["Guaranteed UL Protector"],"Indexed Universal Life":["Income Advantage IUL"],"Critical Illness":["Critical Care Benefit"],"Accidental Death":["Accident Shield"]};
var LOGO='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="170" height="36"><circle cx="18" cy="18" r="12" fill="#18526e"/><text x="38" y="24" font-family="Arial" font-weight="bold" font-size="17" fill="#18526e">Contoso Life</text></svg>');
var $=function(id){return document.getElementById(id);}, q=new URLSearchParams(location.search), found=!!(q.get('find')&&q.get('ptype'));
STATES.forEach(function(s){var o=document.createElement('option');o.textContent=s;$('ddlState').appendChild(o);});
$('ddlState').value=q.get('state')||'Florida'; $('ddlProductType').value=q.get('ptype')||''; $('ddlGender').value=q.get('gender')||'';
$('today').textContent=new Date().toLocaleDateString('en-US'); $('mode').value=q.get('mode')||'grow';
['txtFirstName','txtLastName'].forEach(function(id){$(id).value=q.get(id)||'';});
// Styled dropdown: a button plus a link list over a hidden native select.
function skin(sel){
  var w=sel.parentNode, b=document.createElement('button'), u=document.createElement('ul');
  b.type='button'; b.className='btn-select dropdown-toggle selectpicker'; b.setAttribute('aria-expanded','false'); u.className='dropdown-menu';
  function show(){ var t=sel.options[sel.selectedIndex].text; b.innerHTML='<span></span>'; b.firstChild.textContent=t; b.title=t; w.classList.toggle('req',sel.id==='ddlProductType'&&!sel.value); }
  function open(v){ w.classList.toggle('open',v); b.setAttribute('aria-expanded',v); }
  [].forEach.call(sel.options,function(o,i){ var li=document.createElement('li'); li.innerHTML='<a href="#"><span></span></a>'; li.querySelector('span').textContent=o.text; li.firstChild.onclick=function(e){e.preventDefault(); sel.selectedIndex=i; show(); open(false); sel.dispatchEvent(new Event('change'));}; u.appendChild(li); });
  b.onclick=function(e){e.stopPropagation(); open(!w.classList.contains('open'));}; document.addEventListener('click',function(){open(false);});
  w.appendChild(b); w.appendChild(u); show();
}
function plain(sel){ sel.parentNode.classList.remove('bootstrap-select'); sel.style.width='100%'; }
skin($('ddlGender')); if(found){ plain($('ddlState')); plain($('ddlProductType')); } else { skin($('ddlState')); skin($('ddlProductType')); }
function sync(){ $('btnFindAvailableProducts').disabled=!$('ddlProductType').value||!$('ddlState').value; } ['ddlState','ddlProductType'].forEach(function(id){$(id).addEventListener('change',sync);}); sync();
// Postback: nothing changes on screen while the "server" works, then the whole iframe document is replaced with the grid already in it.
$('form1').addEventListener('submit',function(e){ e.preventDefault(); var f=this; setTimeout(function(){f.submit();},1200); });
if(found){
  $('ci').classList.add('found'); $('hint').classList.add('hidden'); $('results').classList.remove('hidden');
  $('results').innerHTML='<table id="GridView1" class="table table-striped"><tr><th style="width:42px"></th><th style="width:403px"><a href="#">Carrier</a> &#9650;</th><th style="width:516px"><a href="#">Product</a></th><th>e-App</th></tr>'+PRODUCTS[q.get('ptype')].map(function(p,i){var n='GridView1_ctl0'+(i+2);return '<tr><td></td><td><img alt="" src="'+LOGO+'"><input type="submit" class="hidden" disabled value="Submit"></td><td>'+p+'</td><td><input type="button" class="btn btn-default" id="'+n+'_btnSelect1" value="Select" onclick="pick('+i+')"><span class="esign">e-Sign</span></td></tr>';}).join('')+'</table>';
}
function pick(i){ window.top.location.href='application.html?product='+encodeURIComponent(PRODUCTS[q.get('ptype')][i])+'&first='+encodeURIComponent(q.get('txtFirstName')||'')+'&last='+encodeURIComponent(q.get('txtLastName')||''); }
