var $=function(id){return document.getElementById(id);}, ln=$('AGENT_LookupLastName'),dob=$('AGENT_DOB'),ssn=$('AGENT_SSN4'),b=$('Search');
function sync(){ var a=ln.value.trim(),d=/^\d{2}\/\d{2}\/\d{4}$/.test(dob.value),s=/^\d{4}$/.test(ssn.value); ln.classList.toggle('need',!a); dob.classList.toggle('need',!d); ssn.classList.toggle('need',!s); b.disabled=!(a&&d&&s); }
[ln,dob,ssn].forEach(function(e){e.addEventListener('input',sync);e.addEventListener('blur',sync);});
b.addEventListener('click',function(){
  [ln,dob,ssn,b].forEach(function(e){e.disabled=true;});
  setTimeout(function(){
    [ln,dob,ssn].forEach(function(e){e.disabled=false;}); sync();
    // Rule: last name TESTAGENT + 7122 finds a producer; anything else is "not found".
    var hit=ln.value.trim().toUpperCase()==='TESTAGENT'&&ssn.value==='7122';
    $('out').innerHTML='<div class="f"><p class="lb" style="margin:0">First Name, Middle Initial, Last Name</p><input type="text" readonly value="'+(hit?'PAT Q TESTAGENT':'')+'"></div><div class="f"><p class="lb" style="margin:0">Producer Number</p><input type="text" readonly value="'+(hit?'0000001':'')+'"></div>'+(hit?'<p><button type="button" class="btn" style="width:502px">Select User</button></p>':'<p class="msg">A Producer Number was not found matching the information provided. You may submit this application as a guest.</p>')+'<p><button type="button" class="btn" style="width:502px">Submit as Guest</button></p>';
  },1500);
});
