const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
