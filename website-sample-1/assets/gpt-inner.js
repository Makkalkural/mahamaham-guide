(function(){
  var root=document.documentElement;
  var scale=1;
  var $=function(s){return document.querySelector(s);};
  var on=function(el,ev,fn){ if(el) el.addEventListener(ev,fn); };
  function setScale(s){
    scale=Math.min(1.2,Math.max(0.9,Math.round(s*10)/10));
    root.style.fontSize=(16*scale)+'px';
    try{ localStorage.setItem('gpt-ts',String(scale)); }catch(e){}
  }
  var saved=parseFloat((function(){try{return localStorage.getItem('gpt-ts');}catch(e){return null;}})());
  if(saved && saved>=0.9 && saved<=1.2) setScale(saved);
  on($('#minus'),'click',function(){ setScale(scale-0.1); });
  on($('#reset'),'click',function(){ setScale(1); });
  on($('#plus'),'click',function(){ setScale(scale+0.1); });
  function closeMenu(){
    var nav=$('.nav-inner'), menu=$('#menu');
    if(nav) nav.classList.remove('open');
    if(menu) menu.setAttribute('aria-expanded','false');
  }
  on($('#menu'),'click',function(){
    var nav=$('.nav-inner'), menu=$('#menu');
    if(!nav||!menu) return;
    var open=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(open));
  });
  document.querySelectorAll('.nav-inner a').forEach(function(a){ a.addEventListener('click',closeMenu); });
  document.addEventListener('keydown',function(e){
    var nav=$('.nav-inner');
    if(e.key==='Escape' && nav && nav.classList.contains('open')){ closeMenu(); var m=$('#menu'); if(m) m.focus(); }
  });
})();
