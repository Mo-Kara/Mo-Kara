<?php
// Geschenk-Box (Advent-Snippet #smo-gift) als kleiner Tag am Rand (Mo 09.12.2026): nur 🎁 sichtbar, Tippen klappt die Box auf, 2. Tippen öffnet den Gutschein. Undo = Snippet deaktivieren.
add_action( 'wp_footer', function () {
	echo <<<'GIFTTAG'
<style id="mo-gift-tag">
#smo-gift.on{transform:translateX(calc(100% - 50px))}
#smo-gift.on.bb-open{transform:translateX(0)}
#smo-gift{top:auto!important;bottom:120px}
#smo-gift:not(.bb-open) button.x{display:none}
#smo-gift:not(.bb-open) a.card{padding-left:12px;cursor:pointer}
</style>
<script id="mo-gift-tag-js">(function(){
document.addEventListener('click',function(e){var g=document.getElementById('smo-gift');if(!g)return;
 if(g.contains(e.target)){if(!g.classList.contains('bb-open')&&e.target.closest('a.card')){e.preventDefault();g.classList.add('bb-open');}return;}
 g.classList.remove('bb-open');},true);
})();</script>
GIFTTAG;
}, 99 );
