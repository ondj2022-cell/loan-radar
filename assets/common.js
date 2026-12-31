(function(){
  var btn=document.getElementById('themeToggle');
  function sync(){var d=document.documentElement.getAttribute('data-theme')==='dark';if(btn){btn.textContent=d?'☀️':'🌙';btn.setAttribute('aria-pressed',d?'true':'false');btn.setAttribute('aria-label',d?'라이트 모드로 전환':'다크 모드로 전환');}}
  if(btn){btn.addEventListener('click',function(){var d=document.documentElement.getAttribute('data-theme')==='dark';var next=d?'light':'dark';document.documentElement.setAttribute('data-theme',next);try{localStorage.setItem('loanRadar.theme',next);}catch(e){}sync();});}
  sync();
  var cfg=window.LOAN_RADAR_CONFIG||{};
  var box=document.getElementById('contactBox');
  if(box&&cfg.CONTACT_EMAIL){box.innerHTML='<p>문의 이메일: <a href="mailto:'+cfg.CONTACT_EMAIL+'">'+cfg.CONTACT_EMAIL+'</a></p>';}
})();
