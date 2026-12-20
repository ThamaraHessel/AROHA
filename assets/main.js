const menu = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
function closeMenu(){nav.classList.remove('open'); menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();}});
const dialog = document.getElementById('lightbox');
const picture = document.getElementById('lightbox-image');
const caption = document.getElementById('lightbox-caption');
let trigger;
document.querySelectorAll('.photo-open').forEach(button=>button.addEventListener('click',()=>{trigger=button; picture.src=button.dataset.photo;picture.alt=button.dataset.caption;caption.textContent=button.dataset.caption;dialog.showModal();}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>trigger?.focus());
document.getElementById('year').textContent=new Date().getFullYear();
