/* script.js
 - toggle dark mode (simple)
 - lazy loading for reader images (native lazyloading)
 - small helper to open chapter with query param ?chapter=1
*/

function toggleTheme(){
  document.documentElement.classList.toggle('light-mode');
  // optional: persist in localStorage
  const isLight = document.documentElement.classList.contains('light-mode');
  localStorage.setItem('manga_light', isLight ? '1' : '0');
}

function initTheme(){
  const pref = localStorage.getItem('manga_light');
  if(pref === '1'){
    document.documentElement.classList.add('light-mode');
  }
}

function openChapter(chapter){
  // try to open chapter.html with query param
  window.location.href = `chapter.html?chapter=${encodeURIComponent(chapter)}`;
}

function getQueryParam(name){
  const params = new URLSearchParams(location.search);
  return params.get(name);
}

function initReader(){
  const chapter = getQueryParam('chapter') || '1';
  const readerContainer = document.getElementById('reader-pages');
  if(!readerContainer) return;

  // In real site: you would generate page image list dynamically server-side or via JSON.
  // For this template we assume images named page1.svg, page2.svg, ...
  const images = [];
  for(let i=1;i<=5;i++){
    images.push(`images/page${i}.svg`);
  }

  images.forEach(src => {
    const div = document.createElement('div');
    div.className = 'page';
    const img = document.createElement('img');
    img.loading = 'lazy';
    img.src = src;
    img.alt = `Chapter ${chapter} - page`;
    div.appendChild(img);
    readerContainer.appendChild(div);
  });

  // Simple next/prev navigation (scroll)
  document.getElementById('btn-prev')?.addEventListener('click', ()=>{ window.scrollBy({top:-window.innerHeight, behavior:'smooth'}); });
  document.getElementById('btn-next')?.addEventListener('click', ()=>{ window.scrollBy({top:window.innerHeight, behavior:'smooth'}); });
}

document.addEventListener('DOMContentLoaded', ()=>{
  initTheme();
  initReader();
});