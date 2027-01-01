(function(){
  var btn=document.getElementById('themeToggle');
  function sync(){var d=document.documentElement.getAttribute('data-theme')==='dark';if(btn){btn.textContent=d?'☀️':'🌙';btn.setAttribute('aria-pressed',d?'true':'false');btn.setAttribute('aria-label',d?'라이트 모드로 전환':'다크 모드로 전환');}}
  if(btn){btn.addEventListener('click',function(){var d=document.documentElement.getAttribute('data-theme')==='dark';var next=d?'light':'dark';document.documentElement.setAttribute('data-theme',next);try{localStorage.setItem('loanRadar.theme',next);}catch(e){}sync();});}
  sync();
  var cfg=window.LOAN_RADAR_CONFIG||{};
  var box=document.getElementById('contactBox');
  if(box&&cfg.CONTACT_EMAIL){box.innerHTML='<p>문의 이메일: <a href="mailto:'+cfg.CONTACT_EMAIL+'">'+cfg.CONTACT_EMAIL+'</a></p>';}
})();

/* 광고 슬롯: 설정값이 비어 있으면 박스 자체를 제거하고, 채워졌을 때만 실제 광고를 마운트합니다. */
(function () {
  var cfg = window.LOAN_RADAR_CONFIG || {};
  var slots = cfg.ADSENSE_SLOTS || {};
  var els = document.querySelectorAll('.ad-slot[data-ad-slot]');
  Array.prototype.forEach.call(els, function (el) {
    var slot = slots[el.getAttribute('data-ad-slot')];
    if (!cfg.ADSENSE_CLIENT_ID || !slot) { el.remove(); return; }
    if (!window.__radarAdsenseLoaded) {
      window.__radarAdsenseLoaded = true;
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(cfg.ADSENSE_CLIENT_ID);
      s.crossOrigin = 'anonymous';
      document.head.appendChild(s);
    }
    var ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.display = 'block';
    ins.setAttribute('data-ad-client', cfg.ADSENSE_CLIENT_ID);
    ins.setAttribute('data-ad-slot', slot);
    ins.setAttribute('data-ad-format', 'auto');
    ins.setAttribute('data-full-width-responsive', 'true');
    el.textContent = '';
    el.appendChild(ins);
    el.hidden = false;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* noop */ }
  });
})();
