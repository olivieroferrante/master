/* Runs first, in <head>: sets light or dark before anything is drawn. */
(function(){
  var K="master-theme", root=document.documentElement, mq=matchMedia("(prefers-color-scheme: dark)");
  function get(){ try{ return localStorage.getItem(K)||"auto"; }catch(e){ return "auto"; } }
  function apply(){ var t=get(); root.dataset.theme = t==="auto" ? (mq.matches?"dark":"light") : t; window.dispatchEvent(new Event("themechange")); }
  window.THEME={ get:get, set:function(t){ try{ localStorage.setItem(K,t); }catch(e){} apply(); }, dark:function(){ return root.dataset.theme==="dark"; } };
  if(mq.addEventListener) mq.addEventListener("change",apply);
  window.addEventListener("storage",function(e){ if(e.key===K) apply(); });
  apply();
})();
