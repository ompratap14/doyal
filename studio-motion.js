(()=>{
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function reveal(el,delay=0){
 if(!reduced.matches&&el.animate)el.animate([{opacity:0.18,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:580,delay,easing:'cubic-bezier(.19,1,.32,1)',fill:'backwards'});
}
const gallery=document.querySelector('#work .grid');
if(gallery){
 const items=[...gallery.querySelectorAll('a')],palette=document.createElement('div');
 palette.className='palette';
 palette.setAttribute('role','group');palette.setAttribute('aria-label','Filter art by medium');
 gallery.before(palette);
 const live=document.createElement('span');live.setAttribute('role','status');
 for(const [label,test,color] of [['All works',/./,'var(--paint)'],['Charcoal & graphite',/charcoal|graphite/i,'#373449'],['Pastel',/pastel/i,'#e34885'],['Acrylic',/acrylic/i,'#fb8b1d'],['Watercolour',/watercolour/i,'#009ba9']]){
 const b=document.createElement('button');b.textContent=label;b.style.setProperty('--swatch',color);
 b.setAttribute('aria-pressed',String(label==='All works'));palette.append(b);
 b.onclick=()=>{
 for(const other of palette.querySelectorAll('button'))other.setAttribute('aria-pressed',String(other===b));
 let count=0;
 for(const item of items){
 item.hidden=!test.test(item.lastChild.textContent);
 if(!item.hidden)reveal(item,Math.min(count++,5)*50);
 }
 live.textContent=count+(count===1?' artwork':' artworks');
 };
 }
 live.textContent=items.length+' artworks';palette.append(live);
}
const original=document.querySelector('.art main .split > a[href$=".jpg"]');
if(original&&window.HTMLDialogElement){
 const dlg=document.createElement('dialog');dlg.className='viewer';
 dlg.setAttribute('aria-label','Artwork viewer');
 dlg.innerHTML='<div class="tools"><strong></strong><button class="zoom">Zoom in</button><button class="close">Close ×</button></div><div class="canvas" tabindex="0"></div>';
 document.body.append(dlg);
 const stage=dlg.querySelector('.canvas'),zoom=dlg.querySelector('.zoom'),photo=original.querySelector('img').cloneNode();
 stage.append(photo);dlg.querySelector('strong').textContent=document.querySelector('h1').textContent;
 original.insertAdjacentHTML('beforeend','<span class="expand">⤢ &nbsp; View full artwork</span>');
 original.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();dlg.showModal();document.documentElement.classList.add('viewing');reveal(photo);
 };
 function scale(on){stage.classList.toggle('large',on);zoom.textContent=on?'Fit image':'Zoom in';stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2}
 zoom.onclick=photo.onclick=()=>scale(!stage.classList.contains('large'));
 dlg.querySelector('.close').onclick=()=>dlg.close();
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
 dlg.onclose=()=>{document.documentElement.classList.remove('viewing');scale(false)};
}
if('IntersectionObserver' in window){
 const ob=new IntersectionObserver(entries=>{let delay=0;for(const entry of entries)if(entry.isIntersecting){ob.unobserve(entry.target);reveal(entry.target,Math.min(delay++,4)*65)}},{threshold:.06});
 for(const el of document.querySelectorAll('.grid>a,main a.row,.story,.vision,article figure,section>h2,form,details,.art main>.split'))if(el.getBoundingClientRect().top>=innerHeight)ob.observe(el);
}
for(const el of document.querySelectorAll('details'))el.addEventListener('toggle',()=>{if(el.open&&el.querySelector('p'))reveal(el.querySelector('p'))});
reduced.addEventListener('change',()=>{if(reduced.matches)document.getAnimations().forEach(a=>a.cancel())});
})();