// scripts.js - optional helpers (lightbox, simple validation)
document.addEventListener('click', function(e){
  if(e.target.matches('.gallery-grid img')){
    window.open(e.target.closest('a').href, '_blank');
  }
});