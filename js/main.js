(function(){
  var btn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
  btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}});
  var f=document.getElementById('contactForm'),s=document.getElementById('status');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(!f.checkValidity()){s.textContent='Completá nombre, apellido, email y mensaje para continuar.';f.reportValidity&&f.reportValidity();return;}
    s.textContent='Este formulario es una demostración y todavía no envía mensajes. Escribinos a contacto@avat.com.ar.';
  });
})();
