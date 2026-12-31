(function(){
  var root=document.documentElement;
  var scale=1, lang='en', activeQuery='';
  var $=function(s){return document.querySelector(s);};
  var on=function(el,ev,fn){ if(el) el.addEventListener(ev,fn); };
  var reduce=function(){ return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); };

  function setScale(s){
    scale=Math.min(1.2,Math.max(0.9,Math.round(s*10)/10));
    root.style.setProperty('--scale',scale);
    root.style.fontSize=(16*scale)+'px';
    try{ localStorage.setItem('gpt-ts',String(scale)); }catch(e){}
  }
  var saved=parseFloat((function(){try{return localStorage.getItem('gpt-ts');}catch(e){return null;}})());
  if(saved && saved>=0.9 && saved<=1.2) setScale(saved);

  function renderSearch(){
    var cards=[].slice.call(document.querySelectorAll('.service-card'));
    var q=activeQuery.toLowerCase().trim();
    var n=0;
    cards.forEach(function(card){
      var hay=((card.getAttribute('data-key')||'')+' '+card.innerText).toLowerCase();
      var m=!q || q.split(/\s+/).every(function(w){return hay.indexOf(w)!==-1;});
      card.hidden=!m; if(m) n++;
    });
    var status=$('#result-status');
    if(!status) return;
    status.replaceChildren();
    if(q){
      var label=document.createElement('span');
      label.textContent = lang==='ta'
        ? (n? n+' சேவைகள் கண்டறியப்பட்டன' : 'சேவை கிடைக்கவில்லை. மற்றொரு தேடலை முயற்சிக்கவும்.')
        : (n? n+' matching service'+(n===1?'':'s') : 'No matching services. Try another search.');
      var clear=document.createElement('button');
      clear.type='button';
      clear.textContent = lang==='ta' ? 'அனைத்தையும் காட்டு' : 'Show all';
      clear.onclick=function(){ activeQuery=''; var qi=$('#query'); if(qi) qi.value=''; renderSearch(); };
      status.appendChild(label); status.appendChild(clear);
    }
  }
  function search(q){
    activeQuery=(q||'').trim();
    var qi=$('#query'); if(qi) qi.value=q||'';
    renderSearch();
    var s=$('#services');
    if(s) s.scrollIntoView({behavior: reduce()?'auto':'smooth', block:'start'});
  }
  on($('#service-search'),'submit',function(e){ e.preventDefault(); search(($('#query')||{}).value); });
  on($('#query'),'input',function(e){ if(!e.target.value.trim() && activeQuery){ activeQuery=''; renderSearch(); } });
  document.querySelectorAll('[data-search]').forEach(function(b){ b.addEventListener('click',function(){ search(b.getAttribute('data-search')); }); });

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

  on($('#minus'),'click',function(){ setScale(scale-0.1); });
  on($('#reset'),'click',function(){ setScale(1); });
  on($('#plus'),'click',function(){ setScale(scale+0.1); });

  on($('#language'),'click',function(){
    lang = lang==='en' ? 'ta' : 'en';
    root.lang=lang;
    document.body.classList.toggle('is-ta', lang==='ta');
    document.querySelectorAll('[data-en][data-ta]').forEach(function(el){
      if(el.tagName==='H1'){
        if(lang==='en'){ el.innerHTML=el.getAttribute('data-en-html'); }
        else { el.textContent=el.getAttribute('data-ta'); }
      } else {
        el.textContent=el.getAttribute('data-'+lang);
      }
      el.lang = lang;
    });
    document.querySelectorAll('[data-aria-en][data-aria-ta]').forEach(function(el){
      el.setAttribute('aria-label', el.getAttribute(lang==='ta'?'data-aria-ta':'data-aria-en'));
    });
    var qi=$('#query');
    if(qi) qi.placeholder = qi.getAttribute(lang==='ta'?'data-ph-ta':'data-ph-en');
    var lb=$('#language span');
    if(lb) lb.textContent = lang==='ta' ? 'English' : 'தமிழ்';
    renderSearch();
  });
})();
