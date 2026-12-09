/* UGT FeSMC Canarias · Comunicación digital 2027 · JavaScript del sitio (sin dependencias) */
(function(){'use strict';
var doc=document.documentElement;doc.classList.remove('nojs');doc.classList.add('js');
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Menú: panel accesible (aria-expanded, Esc, foco atrapado y devuelto) */
(function(){var btn=document.getElementById('menu-btn'),menu=document.getElementById('menu');if(!btn||!menu){return}
var closeBtn=menu.querySelector('.menu-close'),last=null;
function focusables(){return [].slice.call(menu.querySelectorAll('a[href],button:not([disabled])')).filter(function(el){return el.offsetParent!==null})}
function open(){last=document.activeElement;menu.hidden=false;btn.setAttribute('aria-expanded','true');document.body.classList.add('menu-open');var cur=menu.querySelector('a[aria-current="true"]');(cur||closeBtn).focus();document.addEventListener('keydown',onKey)}
function close(restore){menu.hidden=true;btn.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open');document.removeEventListener('keydown',onKey);if(restore!==false){(last&&last.focus?last:btn).focus()}}
function onKey(e){if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='Tab'){var f=focusables();if(!f.length){return}var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}}
btn.addEventListener('click',function(){btn.getAttribute('aria-expanded')==='true'?close():open()});
closeBtn.addEventListener('click',function(){close()});
menu.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(a){close(false);var t=document.getElementById(a.getAttribute('href').slice(1));if(t){setTimeout(function(){if(!t.hasAttribute('tabindex')){t.setAttribute('tabindex','-1')}t.focus({preventScroll:true})},reduce?0:350)}}});
})();

/* Indicador de sección activa, barra de progreso y botón «volver arriba» */
(function(){var links=[].slice.call(document.querySelectorAll('[data-spy]'));var secs=[].slice.call(document.querySelectorAll('main [data-group]'));
if('IntersectionObserver' in window&&secs.length){var act=[],lock=0;function mark(t){var g=t.getAttribute('data-group'),id=t.id;links.forEach(function(l){var on=l.getAttribute('data-spy')===g||l.getAttribute('href')==='#'+id;if(on){l.setAttribute('aria-current','true')}else{l.removeAttribute('aria-current')}})}function last(a){return a.reduce(function(x,y){return (x.compareDocumentPosition(y)&4)?y:x})}function bottom(){var d=document.documentElement;return innerHeight+(window.scrollY||d.scrollTop)>=d.scrollHeight-4}var io=new IntersectionObserver(function(es){es.forEach(function(e){var i=act.indexOf(e.target);if(e.isIntersecting){if(i<0){act.push(e.target)}}else if(i>=0){act.splice(i,1)}});if(act.length&&!bottom()&&Date.now()>lock){mark(last(act))}},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(function(s){io.observe(s)});var bt=false;addEventListener('scroll',function(){if(Date.now()<lock){lock=Math.max(lock,Date.now()+300);return}if(bt){return}bt=true;requestAnimationFrame(function(){bt=false;if(!bottom()){return}var v=secs.filter(function(s){return s.getBoundingClientRect().top<innerHeight});if(v.length){mark(last(v))}})},{passive:true});document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a[href^="#"]'):null;if(!a){return}var t=document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));var g=t?(t.matches('main [data-group]')?t:t.closest('main [data-group]')):null;if(!g){return}lock=Date.now()+700;mark(g)})}
var bar=document.querySelector('.progress'),top=document.querySelector('.to-top'),tick=false;
function upd(){tick=false;var h=doc.scrollHeight-innerHeight,y=window.scrollY||doc.scrollTop;if(bar){bar.style.setProperty('--p',h>0?Math.min(y/h,1).toFixed(4):0)}if(top){top.classList.toggle('on',y>innerHeight*1.2)}}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
})();

/* Metodología: timeline con explicación desplegable (una fase abierta cada vez) */
(function(){var tl=document.querySelector('.tl');if(!tl){return}var items=[].slice.call(tl.querySelectorAll('.tl-i')),btns=items.map(function(i){return i.querySelector('.tl-b')});
function sel(n,focus){btns.forEach(function(b,i){var on=i===n;b.setAttribute('aria-expanded',on?'true':'false');document.getElementById(b.getAttribute('aria-controls')).hidden=!on;items[i].classList.toggle('done',i<=n)});tl.style.setProperty('--done',n);if(focus){btns[n].focus()}}
btns.forEach(function(b,i){b.addEventListener('click',function(){sel(i)});b.addEventListener('keydown',function(e){var k=e.key,n=null;if(k==='ArrowRight'||k==='ArrowDown'){n=(i+1)%btns.length}else if(k==='ArrowLeft'||k==='ArrowUp'){n=(i-1+btns.length)%btns.length}else if(k==='Home'){n=0}else if(k==='End'){n=btns.length-1}if(n!==null){e.preventDefault();sel(n,true)}})});
sel(0);})();

/* Cartel ampliado (dialog nativo) */
(function(){var d=document.getElementById('av-cartel'),b=document.querySelector('[data-av-open]');if(!d||!b||typeof d.showModal!=='function'){return}
b.addEventListener('click',function(){d.showModal()});
d.addEventListener('click',function(e){if(e.target===d||e.target.hasAttribute('data-av-close')){d.close()}});
d.addEventListener('close',function(){b.focus()});})();


/* Portadas de vídeo diferidas (de la rama de integración) */
(function(){var v=document.querySelectorAll('video[data-poster]');function set(x){if(!x.getAttribute('poster')){x.setAttribute('poster',x.getAttribute('data-poster'))}}if(!('IntersectionObserver' in window)){for(var i=0;i<v.length;i++){set(v[i])}return}var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){set(e.target);o.unobserve(e.target)}})},{rootMargin:'800px 0px'});for(var j=0;j<v.length;j++){o.observe(v[j])}})();

/* Aparición progresiva */
(function(){if(!('IntersectionObserver' in window)||reduce){document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')});return}var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('.rv').forEach(function(el){o.observe(el)});})();
})();

/* Reproductor «Mil Voces, Un Corazón» (de PR #2, sin cambios de comportamiento) */
(function(){var au=document.getElementById('himno-audio'),box=document.getElementById('himno-player');if(!au||!box||typeof au.play!=='function'){return}
var ui=box.querySelector('.hm-ui'),sec=document.getElementById('himno'),btn=box.querySelector('.hm-play'),seek=box.querySelector('.hm-seek'),vol=box.querySelector('.hm-volume'),mute=box.querySelector('.hm-mute'),now=document.getElementById('himno-t-ahora'),tot=document.getElementById('himno-t-total'),st=document.getElementById('himno-estado'),DUR=249,dragging=false,TITLE='Mil Voces, Un Corazón';
ui.hidden=false;
function fmt(s){s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2)}
function dur(){return isFinite(au.duration)&&au.duration>0?au.duration:DUR}function fd(d){return fmt(Math.round(d))}
function say(t,err){st.textContent=t||'';st.className='hm-state'+(err?' err':'')}
function paint(){var d=dur(),c=dragging?+seek.value:au.currentTime;seek.style.setProperty('--p',(Math.min(c/d,1)*100)+'%');now.textContent=fmt(c);seek.setAttribute('aria-valuetext',fmt(c)+' de '+fd(d))}
function setSeek(){if(!dragging){seek.value=au.currentTime}paint()}
au.addEventListener('loadedmetadata',function(){seek.max=au.duration;tot.textContent=fd(au.duration);paint()});
au.addEventListener('timeupdate',setSeek);au.addEventListener('seeked',setSeek);
au.addEventListener('play',function(){st.dataset.keep='';btn.setAttribute('aria-pressed','true');sec.classList.add('is-playing');say('Reproduciendo.');pauseVideos()});
au.addEventListener('pause',function(){btn.setAttribute('aria-pressed','false');sec.classList.remove('is-playing');if(!st.dataset.keep){say(au.ended?'':'En pausa.')}});
au.addEventListener('ended',function(){au.currentTime=0;setSeek();say('Fin de la canción.')});
au.addEventListener('waiting',function(){say('Cargando…')});au.addEventListener('playing',function(){say('Reproduciendo.')});
au.addEventListener('error',function(){sec.classList.remove('is-playing');btn.setAttribute('aria-pressed','false');say('No se ha podido cargar el audio. Inténtalo de nuevo más tarde.',true)});
btn.addEventListener('click',function(){if(au.paused){st.dataset.keep='';var p=au.play();if(p&&p.catch){p.catch(function(e){if(e&&e.name==='NotAllowedError'){say('El navegador ha bloqueado la reproducción. Pulsa de nuevo.',true)}else if(e&&e.name!=='AbortError'){say('No se ha podido reproducir el audio.',true)}})}}else{au.pause()}});
seek.addEventListener('input',function(){dragging=true;paint()});
seek.addEventListener('change',function(){dragging=false;try{au.currentTime=+seek.value}catch(e){}paint()});
var canVol=(function(){try{var a=new Audio();a.volume=.5;return a.volume===.5}catch(e){return false}})();
if(!canVol){vol.hidden=true}else{vol.addEventListener('input',function(){au.volume=+vol.value;au.muted=au.volume===0})}
mute.addEventListener('click',function(){au.muted=!au.muted;if(!au.muted&&canVol&&au.volume===0){au.volume=.5}});
au.addEventListener('volumechange',function(){mute.setAttribute('aria-pressed',au.muted||au.volume===0?'true':'false');mute.setAttribute('aria-label',au.muted||au.volume===0?'Activar el sonido':'Silenciar el sonido');if(canVol){vol.value=au.muted?0:au.volume}});
function pauseVideos(){var v=document.querySelectorAll('video');for(var i=0;i<v.length;i++){if(!v[i].paused&&!v[i].muted&&v[i].volume>0){v[i].pause()}}}
function musicOff(v){if(!au.paused&&!v.muted&&v.volume>0){st.dataset.keep='1';au.pause();say('Música en pausa: se está reproduciendo un vídeo.')}}
document.addEventListener('play',function(e){if(e.target&&e.target.tagName==='VIDEO'){musicOff(e.target)}},true);
document.addEventListener('volumechange',function(e){var v=e.target;if(v&&v.tagName==='VIDEO'&&!v.paused){musicOff(v)}},true);
if('mediaSession' in navigator&&window.MediaMetadata){try{navigator.mediaSession.metadata=new MediaMetadata({title:TITLE,artist:'Propuesta de identidad sonora · UGT FeSMC Canarias'});navigator.mediaSession.setActionHandler('play',function(){au.play()});navigator.mediaSession.setActionHandler('pause',function(){au.pause()})}catch(e){}}
paint();})();

/* Un solo contenido audiovisual a la vez (se registra después del reproductor para que este muestre su propio aviso) */
(function(){document.addEventListener('play',function(e){var t=e.target;if(!t||(t.tagName!=='VIDEO'&&t.tagName!=='AUDIO')){return}var m=document.querySelectorAll('video,audio');for(var i=0;i<m.length;i++){if(m[i]!==t&&!m[i].paused){m[i].pause()}}},true);})();

/* Si un vídeo no se puede cargar, se sustituye por un mensaje visible con enlace de descarga (todos los reproductores: Sindi y Cato, Servatur e institucional) */
(function(){var vs=document.querySelectorAll('video');function fail(v){if(v.getAttribute('data-failed')){return}v.setAttribute('data-failed','1');var s=v.querySelector('source'),u=s?s.getAttribute('src'):v.getAttribute('src')||'';var m=document.createElement('p');m.className='av-error';m.setAttribute('role','alert');m.appendChild(document.createTextNode('No se ha podido cargar el vídeo. '));if(u){var a=document.createElement('a');a.href=u;a.setAttribute('download','');a.textContent='Descargar el vídeo (MP4)';m.appendChild(a)}v.style.display='none';v.parentNode.appendChild(m)}for(var i=0;i<vs.length;i++){(function(v){v.addEventListener('error',function(){fail(v)});var s=v.querySelector('source');if(s){s.addEventListener('error',function(){fail(v)})}if(v.error){fail(v)}})(vs[i])}})();
