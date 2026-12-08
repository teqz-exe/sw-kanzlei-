/* "Termin vereinbaren": Auswahlfenster mit Anrufen / E-Mail (wie ein Aktionsmenü) */
(function(){
  var TEL='+493621700444', TEL_TXT='03621 – 70 04 44', MAIL='info@sauerwald-heyn.de';
  var d=document.createElement('dialog');
  d.className='sheet';
  d.innerHTML=
    '<p class="sheet-title">Termin vereinbaren</p>'+
    '<p class="sheet-sub">Unser Sekretariat freut sich auf Ihre Anfrage.</p>'+
    '<a class="sheet-opt" href="tel:'+TEL+'"><span class="ico">✆</span><span><b>Anrufen</b><small>'+TEL_TXT+'</small></span></a>'+
    '<a class="sheet-opt" href="mailto:'+MAIL+'?subject='+encodeURIComponent('Terminanfrage')+'"><span class="ico">✉</span><span><b>E-Mail schreiben</b><small>'+MAIL+'</small></span></a>'+
    '<button class="sheet-cancel" type="button">Abbrechen</button>';
  document.body.appendChild(d);
  d.querySelector('.sheet-cancel').onclick=function(){d.close()};
  d.addEventListener('click',function(e){if(e.target===d)d.close()}); /* Klick daneben schließt */
  document.querySelectorAll('[data-termin]').forEach(function(b){
    b.addEventListener('click',function(e){
      if(typeof d.showModal!=='function')return; /* sehr alte Browser: normaler Link */
      e.preventDefault();d.showModal();
    });
  });
})();

// Schalter Verkehrsrecht: Heyn-Kühn / Sauerwald
document.querySelectorAll('.switch').forEach(sw=>{
  const card=sw.closest('.area');
  sw.addEventListener('click',e=>{
    const b=e.target.closest('button'); if(!b) return;
    sw.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));
    card.querySelectorAll('.vk').forEach(p=>p.hidden=p.dataset.p!==b.dataset.p);
  });
});

// Seite beim Öffnen immer oben starten (nicht an gespeicherter Position/Anker)
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
(function(){
  var intern = document.referrer && document.referrer.indexOf(location.origin) === 0;
  if (location.hash && !intern) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  if (!location.hash) window.scrollTo(0, 0);
  window.addEventListener('pageshow', function(e){ if (e.persisted && !intern) window.scrollTo(0, 0); });
})();
