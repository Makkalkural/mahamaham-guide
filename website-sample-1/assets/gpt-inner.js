(function(){
 var scale=1, root=document.documentElement;
 function setScale(s){scale=Math.min(1.2,Math.max(.9,s));root.style.setProperty('--scale',scale)}
 var m=document.getElementById('minus'), r=document.getElementById('reset'), p=document.getElementById('plus');
 if(m){m.addEventListener('click',function(){setScale(scale-.1)})}
 if(r){r.addEventListener('click',function(){setScale(1)})}
 if(p){p.addEventListener('click',function(){setScale(scale+.1)})}
 var menu=document.getElementById('menu'), nav=document.querySelector('.nav-inner');
 if(menu&&nav){
  menu.addEventListener('click',function(){var open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
 }
})();
