<?php
// Geschenk-Box (Advent-Snippet #smo-gift) als kleiner Tag am Rand (Mo 09.12.2026): nur 🎁 sichtbar, Tippen klappt die Box auf, 2. Tippen öffnet den Gutschein. Undo = Snippet deaktivieren.
add_action( 'wp_footer', function () {
	echo <<<'GIFTTAG'
<style id="mo-gift-tag">
html body #smo-gift.on{transform:translateX(calc(100% - 60px))!important}
html body #smo-gift.on.bb-open{transform:translateX(0)!important}
html body #smo-gift{top:auto!important;bottom:120px!important}
html body #smo-gift:not(.bb-open) button.x{display:none!important}
html body #smo-gift:not(.bb-open) a.card{padding:10px 12px!important;cursor:pointer}
html body #smo-gift:not(.bb-open) a.card :is(.bg,.sb,.ct){display:none!important}
html body #smo-gift:not(.bb-open) .ic{margin:0!important}
</style>
<script id="mo-gift-tag-js">(function(){
window.addEventListener('click',function(e){var g=document.getElementById('smo-gift');if(!g)return;
 if(g.contains(e.target)){if(!g.classList.contains('bb-open')&&e.target.closest('a.card')){e.preventDefault();e.stopImmediatePropagation();g.classList.add('bb-open');}return;}
 g.classList.remove('bb-open');},true);
})();</script>
GIFTTAG;
}, 99 );
