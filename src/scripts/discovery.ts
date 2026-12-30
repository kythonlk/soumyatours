const photoDialog=document.querySelector<HTMLDialogElement>('#travel-photo-dialog');
const photoButtons=[...document.querySelectorAll<HTMLButtonElement>('[data-travel-photo]')];
let currentPhoto=0;
let photoTrigger:HTMLButtonElement|undefined;
function showPhoto(index:number){
 const visible=photoButtons.filter(b=>!b.closest<HTMLElement>('[data-photo-theme]')?.hidden);
 if(!visible.length)return;
 currentPhoto=(index+visible.length)%visible.length;
 const item=visible[currentPhoto];const image=document.querySelector<HTMLImageElement>('#travel-photo-full');
 if(image){image.src=item.dataset.travelPhoto!;image.alt=item.dataset.travelAlt||'';}
 const caption=document.querySelector('#travel-photo-caption');if(caption)caption.textContent=`${currentPhoto+1} / ${visible.length} — ${item.dataset.travelCaption}`;
}
photoButtons.forEach(button=>button.addEventListener('click',()=>{
 if(!photoDialog)return;
 const visible=photoButtons.filter(b=>!b.closest<HTMLElement>('[data-photo-theme]')?.hidden);
 photoTrigger=button;showPhoto(visible.indexOf(button));photoDialog.showModal();document.body.classList.add('photo-modal-open');
}));
photoDialog?.querySelector('[data-photo-close]')?.addEventListener('click',()=>photoDialog.close());
photoDialog?.querySelector('[data-photo-prev]')?.addEventListener('click',()=>showPhoto(currentPhoto-1));
photoDialog?.querySelector('[data-photo-next]')?.addEventListener('click',()=>showPhoto(currentPhoto+1));
photoDialog?.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();showPhoto(currentPhoto+1);}if(e.key==='ArrowLeft'){e.preventDefault();showPhoto(currentPhoto-1);}});
photoDialog?.addEventListener('close',()=>{document.body.classList.remove('photo-modal-open');photoTrigger?.focus();});
photoDialog?.addEventListener('click',e=>{if(e.target===photoDialog){const r=photoDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)photoDialog.close();}});
document.querySelectorAll<HTMLButtonElement>('[data-photo-filter]').forEach(button=>button.addEventListener('click',()=>{
 let count=0;const theme=button.dataset.photoFilter;
 document.querySelectorAll<HTMLElement>('[data-photo-theme]').forEach(item=>{item.hidden=theme!=='all'&&item.dataset.photoTheme!==theme;if(!item.hidden)count++;});
 document.querySelectorAll('[data-photo-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 const status=document.querySelector('#photo-count');if(status)status.textContent=`${count} ${count===1?'photo':'photos'}`;
}));
document.querySelectorAll<HTMLButtonElement>('[data-route-filter]').forEach(button=>button.addEventListener('click',()=>{
 let count=0;const theme=button.dataset.routeFilter;
 document.querySelectorAll<HTMLElement>('[data-route-theme]').forEach(item=>{item.hidden=theme!=='all'&&item.dataset.routeTheme!==theme;if(!item.hidden)count++;});
 document.querySelectorAll('[data-route-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 const status=document.querySelector('#route-count');if(status)status.textContent=`${count} itinerary ${count===1?'idea':'ideas'}`;
}));
