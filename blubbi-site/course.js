(function(){try{
// Kursseiten im Blubbi-Stil: Blubbi im Hero, Preise + Buchen zuerst, lange Texte eingeklappt (bleiben für Google im HTML)
var C=[
 {root:'.iw',h1:'.iw-hero h1',say:'Hi, ich bin <b>Blubbi</b>! 5 Tage mit Mo – und am 5. Tag gibt’s eine <b>Medaille</b>!',
  first:['#preise','#wochen','#bewertungen'],fold:['#warum','#ablauf','#mo','#faq','.iw-alt'],label:'Mehr zur Intensivwoche: Ablauf, Coach & häufige Fragen'},
 {root:'.fx',h1:'.fx-hero h1',say:'Hi, ich bin <b>Blubbi</b>! Mit dem Flex-Pass wählst <b>du</b> deine Schwimmtage selbst.',
  first:['#preise','#buchen'],fold:['.fx-trust','.fx-pil','.fx-steps','#mo-app','.fx-faq'],label:'Mehr zum Flex-Pass: So funktioniert’s, Regeln & App'},
 {root:'.st',h1:'.st-hero h1',say:'Hi, ich bin <b>Blubbi</b>! 4 Sonntage hintereinander – immer zur gleichen Zeit mit Mo.',
  first:['#preise','#termine','#bewertungen'],fold:['#warum','#ablauf','#mo','#faq','.st-alt'],label:'Mehr zum Sonntagstraining: Ablauf, Coach & häufige Fragen'}
];
C.forEach(function(c){var r=document.querySelector(c.root);if(!r||r.querySelector('.bb-hero'))return;
 var h=r.querySelector(c.h1);if(h){var d=document.createElement('div');d.className='bb-hero';d.innerHTML=SVGF+'<p class="bb-say">'+c.say+'</p>';
  var e=h.previousElementSibling&&/badge|eye/.test(h.previousElementSibling.className)?h.previousElementSibling:h;e.parentNode.insertBefore(d,e);}
 var top=function(s){var el=document.querySelector(s);while(el&&el.parentElement!==r&&el.parentElement!==r.parentElement)el=el.parentElement;return el===r?null:el;}; // auch Geschwister-Blöcke neben dem Wrapper (Flex: #buchen)
 var at=r.querySelector('section');c.first.map(top).filter(Boolean).forEach(function(s){if(s!==at){at.after(s);at=s}});
 var fold=[];c.fold.map(top).forEach(function(s){if(s&&fold.indexOf(s)<0&&c.first.map(top).indexOf(s)<0)fold.push(s)});
 if(!fold.length)return;var m=document.createElement('details');m.className='bb-more';m.innerHTML='<summary><span>'+c.label+'</span></summary>';fold.forEach(function(s){m.appendChild(s)});at.after(m);
 function openHash(){var id=location.hash.slice(1);if(id&&m.querySelector('#'+CSS.escape(id))){m.open=true;var t=document.getElementById(id);if(t)setTimeout(function(){t.scrollIntoView()},50)}}
 window.addEventListener('hashchange',openHash);openHash();
 document.addEventListener('click',function(ev){var a=ev.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href').slice(1);if(id&&m.querySelector('#'+CSS.escape(id)))m.open=true;},true);
});
document.querySelectorAll('.iw-rev .score,.iw-hero .facts,.st-rev .score,.st-hero .facts').forEach(function(b){var w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode())n.nodeValue=n.nodeValue.replace(/36 (Google-)?Bewertungen( auf Google)?/,'Bewertungen auf Google');});
}catch(x){}})();
