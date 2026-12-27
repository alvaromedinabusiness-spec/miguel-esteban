// Botón «Instalar» en el menú y descarga completa cuando el juego está instalado.
(()=>{if(!('serviceWorker'in navigator)||!/^https?:$/.test(location.protocol))return;
const en=()=>window.IDIOMA?.l=='en',sola=()=>matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches;
navigator.serviceWorker.register('sw.js').catch(()=>{});
let pide=null;const b=document.createElement('button');b.type='button';b.hidden=true;
b.style.cssText='position:fixed;right:22px;top:20px;z-index:99;font:800 17px system-ui,sans-serif;color:#14100d;background:#f58a1f;border:0;border-radius:14px;padding:13px 20px;cursor:pointer';
const pon=()=>{const m=[...document.querySelectorAll('nav')].some(n=>n.getClientRects().length);b.hidden=!pide||!m||!window.MODO?.inicio?.()||!!document.querySelector('#cg.ini');b.textContent=en()?'Install on this device':'Instalar en este equipo'};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pide=e;pon()});
b.onclick=async()=>{const p=pide;pide=null;pon();p.prompt();await p.userChoice};
addEventListener('appinstalled',()=>{pide=null;pon();todo()});
// Instalado: baja el resto poco a poco para poder jugar sin internet
let ya=0;async function todo(){if(ya)return;ya=1;try{await navigator.serviceWorker.ready;await navigator.storage?.persist?.();
 const c=await caches.open('miguelesteban'),L=Object.keys(await(await fetch('archivos.json')).json()),t=new Set((await c.keys()).map(r=>r.url)),f=L.filter(k=>k!='sw.js'&&!t.has(new URL(k,location.href.split(/[?#]/)[0]).href));
 let i=0;await Promise.all([0,1,2,3,4,5].map(async()=>{while(i<f.length){const k=f[i++];try{await(await fetch(k)).arrayBuffer()}catch{}}}));window.SIN_RED=1}catch{ya=0}}
window.BAJA_TODO=todo;
addEventListener('load',()=>{document.body.append(b);setInterval(pon,800);if(sola())setTimeout(todo,15000)})})();
