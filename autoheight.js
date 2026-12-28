// Inner frame helper: in "grow" mode the outer page scrolls and the iframe is resized to its content
// (like the customer's app); in "scroll" mode the iframe has a fixed height and scrolls inside.
(function(){
  function mode(){ try{ return new URLSearchParams(window.top.location.search).get('mode')||'grow'; }catch(e){ return 'grow'; } }
  function fit(){ var f=window.frameElement; if(!f||mode()!=='grow') return; f.style.height=(document.documentElement.scrollHeight+4)+'px'; }
  window.addEventListener('load',fit); window.addEventListener('resize',fit);
  new MutationObserver(fit).observe(document.documentElement,{subtree:true,childList:true,attributes:true});
  window.__fitFrame=fit;
})();
