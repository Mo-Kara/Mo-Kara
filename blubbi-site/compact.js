(function(){try{
var p=location.pathname,bc=document.body.classList,home=(p==='/'&&!bc.contains('page-id-42330'))||bc.contains('page-id-42329'),kids=/^\/schwimmkurse-kinder-graz\/?$/.test(p)||bc.contains('page-id-42330');if(!home&&!kids)return;
if(document.querySelector('.bb-more'))return;
function more(nodes,before){var d=document.createElement('details');d.className='bb-more';
d.innerHTML='<summary><span>Mehr über Mo, den Schwimm-Weg &amp; häufige Fragen</span></summary>';
nodes.forEach(function(n){if(n)d.appendChild(n);});before.parentNode.insertBefore(d,before);return d;}
function kdWrap(list){var k=document.createElement('div');k.className='kd';list.forEach(function(n){if(n)k.appendChild(n);});return k;}
if(home){var hm=document.querySelector('.hm');if(!hm)return;var q=function(s){return hm.querySelector(':scope > '+s);};
 var hero=q('.hm-hero'),off=q('.hm-off'),who=q('.hm-who'),rev=q('.hm-rev'),end=q('.hm-end');if(!hero||!off||!end)return;
 hero.after.apply(hero,[off,who,rev].filter(Boolean));
 more([q('.hm-path'),q('.hm-mo'),q('.hm-care'),q('.smo'),document.getElementById('hm-rat-slot')],end);}
if(kids){var par=document.querySelector('.mo-kids-page');if(!par)return;
 var first=par.querySelector(':scope > .kd'),offKd=(par.querySelector('#angebote')||{}).parentElement,pricing=par.querySelector(':scope > .pricing'),
 rev=par.querySelector('.kd-rev'),endKd=(par.querySelector('.kd-end')||{}).parentElement;if(!first||!offKd||!endKd)return;
 var folds=par.querySelectorAll(':scope > details.mo-fold');
 var textKd=kdWrap([first.querySelector('.kd-fear'),first.querySelector('.kd-age'),first.querySelector('.kd-path')]);
 var moKd=kdWrap([par.querySelector('.kd-mo'),par.querySelector('.kd-care')]);
 var revKd=kdWrap([rev]);
 first.after.apply(first,[offKd,pricing,revKd].filter(Boolean));
 more([textKd,folds[0],moKd,folds[1],par.querySelector(':scope > .mo-faq')],endKd);}
// Links auf #faq, #lehrplan usw. öffnen die Box
function openHash(){var h=location.hash&&document.getElementById(location.hash.slice(1));if(!h)return;var d=h.closest('details.bb-more');if(d&&!d.open){d.open=true;h.scrollIntoView();}}
window.addEventListener('hashchange',openHash);openHash();
}catch(e){}})();
(function(){try{
// "Nächste Kurse" box (site snippet "Kurs-Tabelle Startseite"): kids only = Graz + Gratkorn tabs, no adults tab
var pc=document.querySelector('.hm-hero .pc');if(!pc||!(document.body.classList.contains('page-id-42329')||location.pathname==='/'))return;
function fix(){var a=pc.querySelector('.smo-ct .tab[data-w="adults"]');if(a)a.remove();var k=pc.querySelector('.smo-ct .tab[data-w="kids"]');if(k&&k.textContent!=='Graz')k.textContent='Graz';var h=pc.querySelector('.smo-ct h3');if(h&&h.textContent!=='Nächste Kinderkurse')h.textContent='Nächste Kinderkurse';}
fix();new MutationObserver(fix).observe(pc,{childList:true,subtree:true});
}catch(e){}})();
(function(){try{
// Angebote: Hauptbutton "Anmelden" (zur Buchung) + unterstrichener Link "Mehr erfahren" (Kursseite)
var BK={sonntag:'/sonntagskurse/#buchen',semester:'/semesterschwimmkurse/#anmeldung',intensiv:'/intensivwoche/#buchen',flex:'/flex-pass/#buchen',winter:'/winter-pass/#buchen'};
document.querySelectorAll('#angebote .o a[data-cta]').forEach(function(a){var k=a.getAttribute('data-cta').split('_').pop();if(!BK[k]||a.nextElementSibling&&a.nextElementSibling.classList.contains('bb-learn'))return;
 var page=a.getAttribute('href');var m=document.createElement('a');m.className='bb-learn';m.href=page;m.textContent='Mehr erfahren';
 a.setAttribute('href',BK[k]);a.textContent='Anmelden';a.after(m);});
}catch(e){}})();
(function(){try{
// Angebote: Flip-Karten (Vorderseite = Kurz-Info, Rückseite = Regeln + nächste Termine)
var cards=document.querySelectorAll('#angebote .o');if(!cards.length||document.querySelector('#angebote .bb-in'))return;
var hov=matchMedia('(hover:hover) and (pointer:fine)'),B={
probe:['<b>30 Min</b> · 1 Kind unter 7: <b>35 €</b>','<b>45 Min</b> · 1 Person ab 7 / Erwachsene: <b>50 €</b>','<b>45 Min zu zweit:</b> <b>60 €</b>','Kennenlernen & Level bestimmen – einmal pro Familie','<b>Nächster freier Termin:</b> <span data-live="flexnext">siehe Buchung</span>','Bad zur Sonne, Graz · zzgl. Badeintritt'],
sonntag:['4 Sonntage hintereinander, immer gleiche Uhrzeit (bei der Buchung wählen)','<b>4×30 Min</b> (unter 7): <b>140 €</b> · <b>4×45 Min:</b> <b>200 €</b> · <b>zu zweit:</b> <b>240 €</b>','<b>Nächster Block:</b> <span data-live="sonntag">siehe Kursseite</span>','Fixe Termine – kein Verschieben. Platz weitergeben möglich','Krank? Nachholoption bei der Buchung zubuchbar (15 € / 25 €, ärztl. Bestätigung)','Kostenlos stornieren bis 7 Tage vor dem 1. Termin','Kinder ab 3 & Erwachsene · Bad zur Sonne · zzgl. Badeintritt'],
semester:['<b>12 fixe Dienstage:</b> 30.03.–15.06.2027','Uhrzeit zwischen 14:45 und 19:00 – bleibt für alle Termine gleich','<b>12×30 Min:</b> <b>340 €</b> · <b>12×45 Min:</b> <b>535 €</b> · <b>zu zweit:</b> <b>655 €</b> – Frühbucher bis 31.01. (danach 390 / 585 / 705 €)','Anmeldung ab 01.01.2027 · Ratenzahlung mit Klarna','Kein Verschieben, kein Nachholen – auch nicht bei Krankheit. Platz weitergeben möglich','Zu zweit: ähnliches Alter, gleiches Schwimmniveau','Bad zur Sonne, Graz · zzgl. Badeintritt'],
intensiv:['5 Tage am Stück, immer gleiche Uhrzeit (bei der Buchung wählen)','<b>5×30 Min</b> (unter 7): <b>175 €</b> · <b>5×45 Min:</b> <b>250 €</b> · <b>zu zweit:</b> <b>300 €</b>','<b>Nächste Wochen:</b> <span data-live="intensiv">siehe Kursseite</span>','Fixe Termine. Krank? Nachholoption bei der Buchung zubuchbar (15 € / 25 €)','Kinder ab 3 & Erwachsene · Bad zur Sonne · zzgl. Badeintritt'],
flex:['3 oder 5 Einheiten – Termine selbst in der App buchen: Dienstag oder Sonntag','<b>30 Min</b> (unter 7): 3× <b>120 €</b> · 5× <b>185 €</b>','<b>45 Min:</b> 3× <b>180 €</b> · 5× <b>285 €</b> · <b>zu zweit:</b> 3× <b>210 €</b> · 5× <b>335 €</b>','Bis 24 h vorher selbst verschieben','3 Monate aktiv, danach pausiert – auf Wunsch wieder aktiviert','<b>Nächster freier Termin:</b> <span data-live="flexnext">siehe Buchung</span>','14 Tage Rücktrittsrecht · Bad zur Sonne · zzgl. Badeintritt'],
winter:['10 Einheiten, gültig bis 31.03.2027 – danach verfallen offene Einheiten','Nur Kinder 3–14 · nur 8 Plätze · <b>Anmeldeschluss 20.12.2026</b>','<b>10×30 Min</b> (3–6 J.): <b>340 €</b> · <b>10×45 Min</b> (7–14 J.): <b>510 €</b> · <b>zu zweit:</b> <b>590 €</b>','Termine selbst buchen: Di 13:30–14:30 & 16:30–21:00, Sa 09:00–10:30 & 12:30–15:00, So 15:00–17:00','Bis 24 h vorher in der App verschieben','14 Tage Rücktrittsrecht · Bad zur Sonne · zzgl. Badeintritt']};
cards.forEach(function(o,i){var a=o.querySelector('a[data-cta]');var k=a?a.getAttribute('data-cta').split('_').pop():'';if(!B[k])return;
var f=document.createElement('div');f.className='bb-f';while(o.firstChild)f.appendChild(o.firstChild);
var id='bbb'+i,b=document.createElement('div');b.className='bb-b';b.id=id;b.setAttribute('aria-hidden','true');
b.innerHTML='<h3>'+f.querySelector('h3').innerHTML+'</h3><ul>'+B[k].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>';
var cta=a.cloneNode(true);cta.setAttribute('tabindex','-1');b.appendChild(cta);var lm=a.nextElementSibling;if(lm&&lm.classList.contains('bb-learn')){var lc=lm.cloneNode(true);lc.setAttribute('tabindex','-1');b.appendChild(lc);}
var back=document.createElement('button');back.type='button';back.className='bb-turn';back.textContent='← zurück';back.setAttribute('tabindex','-1');b.appendChild(back);
var turn=document.createElement('button');turn.type='button';turn.className='bb-turn';turn.textContent='Details & Termine ↻';turn.setAttribute('aria-controls',id);turn.setAttribute('aria-expanded','false');a.before(turn);
var inn=document.createElement('div');inn.className='bb-in';inn.appendChild(f);inn.appendChild(b);o.appendChild(inn);o.classList.add('bb-flip');
function set(on,fx){o.classList.toggle('on',on);turn.setAttribute('aria-expanded',on);b.setAttribute('aria-hidden',!on);f.setAttribute('aria-hidden',on);
 f.querySelectorAll('a,button').forEach(function(e){e.tabIndex=on?-1:0});b.querySelectorAll('a,button').forEach(function(e){e.tabIndex=on?0:-1});if(fx)(on?back:turn).focus({preventScroll:true});}
turn.addEventListener('click',function(e){e.stopPropagation();set(true,1)});back.addEventListener('click',function(e){e.stopPropagation();set(false,1)});
o.addEventListener('click',function(e){if(e.target.closest('a'))return;set(!o.classList.contains('on'))});
o.addEventListener('mouseenter',function(){if(hov.matches)set(true)});o.addEventListener('mouseleave',function(){if(hov.matches)set(false)});});
function d(s){return s.slice(8,10)+'.'+s.slice(5,7)+'.'}
var today=new Date().toISOString().slice(0,10);
fetch('/wp-json/smo-booking/v1/catalog',{credentials:'omit'}).then(function(r){return r.json()}).then(function(c){(Array.isArray(c)?c:(c.courses||[])).forEach(function(x){
 var ss=(x.series||[]).filter(function(s){return s.status==='open'&&!s.place&&s.dates&&s.dates.length&&s.dates[s.dates.length-1]>=today});
 if(x.slug==='sonntag'&&ss[0])document.querySelectorAll('[data-live="sonntag"]').forEach(function(e){e.textContent='So '+ss[0].dates.map(d).join(' · ')});
 if(x.slug==='flex'&&x.next){var dt=new Date(x.next.replace(' ','T'));var wd=['So','Mo','Di','Mi','Do','Fr','Sa'][dt.getDay()];document.querySelectorAll('[data-live="flexnext"]').forEach(function(e){e.textContent=wd+' '+d(x.next)+', '+x.next.slice(11,16)})}
 if(x.slug==='intensiv'&&ss.length)document.querySelectorAll('[data-live="intensiv"]').forEach(function(e){e.textContent=ss.slice(0,3).map(function(s){var l=s.label||s.name||{};return (l.de||l||'').replace(/\s*\(.*\)$/,'')}).join(' · ')});
})}).catch(function(){});
}catch(e){}})();
(function(){try{
// Kinderseite: Angebots-Buttons scrollen zum Buchungs-Widget (#kurse) und öffnen den passenden Tab
if(!(document.body.classList.contains('page-id-42330')||/^\/schwimmkurse-kinder-graz\/?$/.test(location.pathname)))return;
var T={intensiv:1,sonntag:3,flex:4,probe:4,winter:5};
document.addEventListener('click',function(e){var a=e.target.closest('#angebote a[data-cta]');if(!a)return;
 var k=a.getAttribute('data-cta').split('_').pop(),tab=T[k]&&document.getElementById('mo-tab-'+T[k]);if(!tab)return;
 e.preventDefault();e.stopPropagation();tab.click();
 var tl=tab.closest('[role=tablist]')||tab;setTimeout(function(){tl.scrollIntoView({behavior:'smooth',block:'start'})},50);
},true);
}catch(e){}})();
