var ln=document.getElementById('AGENT_LookupLastName'),dob=document.getElementById('AGENT_DOB'),ssn=document.getElementById('AGENT_SSN4'),b=document.getElementById('Search');
function ok(){return ln.value.trim()&&/^\d{2}\/\d{2}\/\d{4}$/.test(dob.value)&&/^\d{4}$/.test(ssn.value);}
[ln,dob,ssn].forEach(function(e){e.addEventListener('input',function(){b.disabled=!ok();});e.addEventListener('blur',function(){b.disabled=!ok();});});
b.addEventListener('click',function(){
  b.disabled=true; var out=document.getElementById('out'); out.innerHTML='<p>Searching...</p>';
  setTimeout(function(){
    // Fixture rule: last name TESTAGENT + SSN 7122 finds a producer; anything else is "not found".
    if(ln.value.trim().toUpperCase()==='TESTAGENT'&&ssn.value==='7122'){
      out.innerHTML='<div class="f" style="max-width:560px;margin-top:14px"><label>First Name, Middle Initial, Last Name</label><input type="text" readonly value="PAT Q TESTAGENT"></div><div class="f" style="max-width:560px;margin-top:8px"><label>Producer Number</label><input type="text" readonly value="0000001"></div><p><button class="btn" style="width:300px">Select User</button></p><p><button class="btn" style="width:300px">Submit as Guest</button></p>';
    } else {
      out.innerHTML='<div class="f" style="max-width:560px;margin-top:14px"><label>First Name, Middle Initial, Last Name</label><input type="text" readonly value=""></div><div class="f" style="max-width:560px;margin-top:8px"><label>Producer Number</label><input type="text" readonly value=""></div><p class="msg">A Producer Number was not found matching the information provided. You may submit this application as a guest.</p><p><button class="btn" style="width:300px">Submit as Guest</button></p>';
    }
    b.disabled=!ok(); window.__fitFrame&&window.__fitFrame();
  },1500);
});
