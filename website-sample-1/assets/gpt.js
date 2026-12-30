const root=document.documentElement;
let scale=1, lang='en', activeQuery='';
const $=s=>document.querySelector(s);
const renderSearch=()=>{
 const cards=[...document.querySelectorAll('.service-card')];
 const q=activeQuery.toLowerCase().trim();
 let n=0;
 for(const card of cards){const hay=(card.dataset.key+' '+card.innerText).toLowerCase();const matches=!q||q.split(/\s+/).every(w=>hay.includes(w));card.hidden=!matches;if(matches)n++}
 const status=$('#result-status');status.replaceChildren();
 if(q){const label=document.createElement('span');label.textContent=lang==='ta'?(n?n+' சேவைகள் கண்டறியப்பட்டன':'சேவை கிடைக்கவில்லை. மற்றொரு தேடலை முயற்சிக்கவும்.'):(n?n+' matching service'+(n===1?'':'s'):'No matching services. Try another search.');const clear=document.createElement('button');clear.type='button';clear.textContent=lang==='ta'?'அனைத்தையும் காட்டு':'Show all';clear.onclick=()=>{activeQuery='';$('#query').value='';renderSearch()};status.append(label,clear)}
}
function search(q){activeQuery=q.trim();$('#query').value=q;renderSearch();$('#services').scrollIntoView({behavior:'smooth',block:'start'})}
$('#service-search').addEventListener('submit',e=>{e.preventDefault();search($('#query').value)});
document.querySelectorAll('[data-search]').forEach(b=>b.addEventListener('click',()=>search(b.dataset.search)));
$('#language').addEventListener('click',()=>{lang=lang==='en'?'ta':'en';root.lang=lang;document.body.classList.toggle('is-ta',lang==='ta');document.querySelectorAll('[data-en][data-ta]').forEach(el=>{if(el.tagName==='H1'&&lang==='en'){el.replaceChildren(document.createTextNode('Our Kumbakonam.'),document.createElement('br'));const em=document.createElement('em');em.textContent='Here for you.';el.append(em)}else{el.textContent=el.dataset[lang]}});$('#language span').textContent=lang==='ta'?'English':'தமிழ்';$('#language').setAttribute('aria-label',lang==='ta'?'Switch language to English':'Switch language to Tamil');$('#query').placeholder=lang==='ta'?'சேவையைத் தேடுங்கள்':'Search for a service';renderSearch()});
const setScale=(s)=>{scale=Math.min(1.2,Math.max(.9,s));root.style.setProperty('--scale',scale)};
$('#minus').addEventListener('click',()=>setScale(scale-.1));$('#reset').addEventListener('click',()=>setScale(1));$('#plus').addEventListener('click',()=>setScale(scale+.1));
$('#menu').addEventListener('click',()=>{let open=$('.nav-inner').classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(open))});
document.querySelectorAll('.nav-inner a').forEach(a=>a.addEventListener('click',()=>{$('.nav-inner').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}));
