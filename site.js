const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
menuButton?.addEventListener('click',()=>{
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('is-open',open);
});
nav?.addEventListener('click',event=>{
  if(event.target.closest('a')) {menuButton.setAttribute('aria-expanded','false');nav.classList.remove('is-open');}
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && menuButton?.getAttribute('aria-expanded')==='true') {
    menuButton.setAttribute('aria-expanded','false');nav.classList.remove('is-open');menuButton.focus();
  }
});
const search = document.querySelector('#publication-search');
const topic = document.querySelector('#publication-topic');
const year = document.querySelector('#publication-year');
const rows = [...document.querySelectorAll('#publication-results .paper')];
if(search) {
  const filter = ()=>{
    const query=search.value.trim().toLocaleLowerCase();
    let count=0;
    for(const row of rows) {
      const visible=(!query || row.textContent.toLocaleLowerCase().includes(query)) && (topic.value==='all'||row.dataset.topic===topic.value) && (year.value==='all'||row.dataset.year===year.value);
      row.hidden=!visible;if(visible)count++;
    }
    document.querySelector('#results-count').textContent=`Showing ${count} publication${count===1?'':'s'}`;
    document.querySelector('.empty-results').hidden=count>0;
  };
  search.addEventListener('input',filter);topic.addEventListener('change',filter);year.addEventListener('change',filter);
  document.querySelector('.publication-tools').addEventListener('submit',event=>event.preventDefault());
  document.querySelector('.reset-filters').addEventListener('click',()=>{search.value='';topic.value='all';year.value='all';filter();search.focus();});
}

document.querySelectorAll('[data-figure-dialog]').forEach(trigger=>{
  const dialog=document.getElementById(trigger.dataset.figureDialog);
  if(!dialog || typeof dialog.showModal!=='function')return;
  const zoom=dialog.querySelector('.figure-zoom');
  const stage=dialog.querySelector('.figure-stage');
  trigger.addEventListener('click',event=>{
    // Preserve opening the original image in a new tab with modifier keys.
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    dialog.showModal();
    dialog.scrollTop=0;
    document.body.classList.add('figure-open');
  });
  dialog.querySelector('.figure-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  zoom.addEventListener('click',()=>{
    const enlarged=!dialog.classList.contains('is-zoomed');
    dialog.classList.toggle('is-zoomed',enlarged);
    zoom.setAttribute('aria-pressed',String(enlarged));
    zoom.textContent=enlarged?'Fit to screen':'Zoom in';
    stage.scrollTop=0;stage.scrollLeft=0;
  });
  dialog.addEventListener('close',()=>{
    document.body.classList.remove('figure-open');
    dialog.classList.remove('is-zoomed');
    zoom.setAttribute('aria-pressed','false');
    zoom.textContent='Zoom in';
    stage.scrollTop=0;stage.scrollLeft=0;
    trigger.focus({preventScroll:true});
  });
});
