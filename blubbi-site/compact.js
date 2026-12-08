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
