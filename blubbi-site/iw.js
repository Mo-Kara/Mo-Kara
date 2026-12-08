(function(){try{
// Intensivwoche im Blubbi-Stil: Blubbi im Hero, Preise + Buchen zuerst, lange Texte eingeklappt (bleiben für Google im HTML)
var iw=document.querySelector('.iw');if(!iw||document.querySelector('.iw .bb-hero'))return;
var h=document.querySelector('.iw-hero h1');
if(h){var d=document.createElement('div');d.className='bb-hero';d.innerHTML=SVGF+'<p class="bb-say">Hi, ich bin <b>Blubbi</b>! 5 Tage mit Mo – und am 5. Tag gibt’s eine <b>Medaille</b>!</p>';var e=h.previousElementSibling&&/badge/.test(h.previousElementSibling.className)?h.previousElementSibling:h;e.parentNode.insertBefore(d,e);}
var hero=document.querySelector('.iw-hero'),q=function(s){return document.querySelector(s)};
var order=[q('#preise'),q('#wochen'),q('#bewertungen')].filter(Boolean);var at=hero;order.forEach(function(s){at.after(s);at=s});
var fold=[q('#warum'),q('#ablauf'),q('#mo'),q('#faq'),q('.iw-alt')].filter(Boolean);
if(fold.length){var m=document.createElement('details');m.className='bb-more';m.innerHTML='<summary><span>Mehr zur Intensivwoche: Ablauf, Coach & häufige Fragen</span></summary>';fold.forEach(function(s){m.appendChild(s)});at.after(m);
 function openHash(){var id=location.hash.slice(1);if(id&&m.querySelector('#'+CSS.escape(id))){m.open=true;var t=document.getElementById(id);if(t)setTimeout(function(){t.scrollIntoView()},50)}}
 window.addEventListener('hashchange',openHash);openHash();
 document.addEventListener('click',function(ev){var a=ev.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href').slice(1);if(id&&m.querySelector('#'+CSS.escape(id)))m.open=true;},true);}
document.querySelectorAll('.iw-rev .score small,.iw-hero .facts span').forEach(function(s){s.textContent=s.textContent.replace(/36 (Google-)?Bewertungen( auf Google)?/,'Bewertungen auf Google')});
}catch(x){}})();
