(function(){
  var cfg=window.LOAN_RADAR_CONFIG||{};
  var KEY=cfg.BOOKMARK_STORAGE_KEY||'loanRadar.bookmarks.v1';
  var favs={};try{favs=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){}
  var items=[];
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function saveFavs(){try{localStorage.setItem(KEY,JSON.stringify(favs));}catch(e){}}
  var q=document.getElementById('q'),cat=document.getElementById('cat'),sort=document.getElementById('sort'),favOnly=document.getElementById('favOnly');
  var cards=document.getElementById('cards'),empty=document.getElementById('empty'),count=document.getElementById('resultCount');
  // URL ?q= 지원
  try{var p=new URLSearchParams(location.search);if(p.get('q'))q.value=p.get('q');}catch(e){}
  function render(){
    var kw=(q.value||'').trim().toLowerCase(),c=cat.value,fo=favOnly.getAttribute('aria-pressed')==='true';
    var list=items.filter(function(it){
      if(c&&it.cat!==c)return false;
      if(fo&&!favs[it.id])return false;
      if(kw){var hay=(it.name+' '+it.cat+' '+it.org+' '+it.target+' '+(it.tags||'')).toLowerCase();if(hay.indexOf(kw)===-1)return false;}
      return true;
    });
    if(sort.value==='rate')list=list.slice().sort(function(a,b){var x=a.rateMin==null?999:a.rateMin,y=b.rateMin==null?999:b.rateMin;return x-y;});
    if(sort.value==='limit')list=list.slice().sort(function(a,b){return (b.limitMan||0)-(a.limitMan||0);});
    if(sort.value==='name')list=list.slice().sort(function(a,b){return a.name.localeCompare(b.name,'ko');});
    count.textContent='전체 '+items.length+'건 중 '+list.length+'건 표시';
    empty.hidden=list.length>0;
    cards.innerHTML=list.map(function(it){
      var fav=!!favs[it.id];
      return '<article class="card"><div class="card-top"><span class="badge">'+esc(it.cat)+'</span>'
      +'<button type="button" class="fav-btn" data-fav="'+esc(it.id)+'" aria-pressed="'+fav+'" aria-label="'+esc(it.name)+' 찜하기">'+(fav?'⭐':'☆')+'</button></div>'
      +'<h3>'+esc(it.name)+'</h3><p class="org">'+esc(it.org)+' · '+esc(it.target)+'</p>'
      +'<p class="rate">'+esc(it.rate)+'</p>'
      +'<p class="kv"><b>한도</b>'+esc(it.limit)+'</p>'
      +'<p class="kv"><b>기간</b>'+esc(it.period)+'</p>'
      +'<p class="kv"><b>자격</b>'+esc(it.qual)+'</p>'
      +'<p class="kv"><b>신청</b>'+esc(it.apply)+'</p>'
      +'<p class="src">출처: <a href="'+esc(it.sourceUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(it.source)+'</a> · 확인일 '+esc(it.checked)+'</p></article>';
    }).join('');
    Array.prototype.forEach.call(cards.querySelectorAll('[data-fav]'),function(b){
      b.addEventListener('click',function(){var id=b.getAttribute('data-fav');if(favs[id])delete favs[id];else favs[id]=1;saveFavs();render();});
    });
  }
  function renderTable(){
    var tb=document.querySelector('#compareTable tbody');if(!tb)return;
    var list=items.slice().sort(function(a,b){var x=a.rateMin==null?999:a.rateMin,y=b.rateMin==null?999:b.rateMin;return x-y;});
    tb.innerHTML=list.map(function(it){return '<tr><td><strong>'+esc(it.name)+'</strong></td><td>'+esc(it.cat)+'</td><td>'+esc(it.rate)+'</td><td>'+esc(it.limit)+'</td><td>'+esc(it.target)+'</td></tr>';}).join('');
  }
  function renderCoupang(){
    var box=document.getElementById('coupangBox');if(!box||!cfg.COUPANG_PARTNERS_ENABLED)return;
    var tpl=cfg.COUPANG_SEARCH_TEMPLATE||'https://www.coupang.com/np/search?q={query}';
    var html='<div class="coupang-box"><h2 style="margin:0">🛒 함께 보면 좋은 준비물 <span class="badge">광고</span></h2><div class="coupang-grid">';
    (cfg.AFFILIATE_ITEMS||[]).forEach(function(it){
      var url=tpl.replace('{query}',encodeURIComponent(it.query)).replace('{tag}',encodeURIComponent(cfg.COUPANG_PARTNERS_TAG||''));
      html+='<a class="coupang-item" href="'+esc(url)+'" target="_blank" rel="noopener sponsored"><span class="emoji" aria-hidden="true">'+esc(it.emoji)+'</span><h3>'+esc(it.title)+'</h3><p>'+esc(it.desc)+'</p></a>';
    });
    html+='</div><p class="disclosure partners-disclosure">'+esc(cfg.COUPANG_DISCLOSURE_TEXT||'')+'</p></div>';
    box.innerHTML=html;
  }
  [q,cat,sort].forEach(function(el){el.addEventListener('input',render);el.addEventListener('change',render);});
  favOnly.addEventListener('click',function(){var on=favOnly.getAttribute('aria-pressed')==='true';favOnly.setAttribute('aria-pressed',on?'false':'true');render();});
  fetch(cfg.DATA_PATH||'data/loans.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(function(d){
    items=d.items||[];
    var u=document.getElementById('updatedAt');if(u&&d.updatedAt)u.textContent=d.updatedAt;
    var t=document.getElementById('totalCount');if(t)t.textContent='정책대출 '+items.length+'건';
    render();renderTable();renderCoupang();
  }).catch(function(){count.textContent='데이터를 불러오지 못했습니다. 새로고침해 주세요.';renderCoupang();});
})();
// 월 상환액 간이 계산기 (원리금균등)
(function(){
  var btn=document.getElementById('calcBtn');if(!btn)return;
  btn.addEventListener('click',function(){
    var amt=parseFloat(document.getElementById('calcAmt').value)*10000;
    var rate=parseFloat(document.getElementById('calcRate').value)/100/12;
    var n=parseFloat(document.getElementById('calcYears').value)*12;
    var out=document.getElementById('calcResult');
    if(!amt||isNaN(rate)||!n||amt<=0||n<=0){out.textContent='대출금액·금리·기간을 모두 입력해 주세요.';return;}
    var m=rate===0?amt/n:amt*rate/(1-Math.pow(1+rate,-n));
    out.textContent='월 상환액 약 '+Math.round(m).toLocaleString('ko-KR')+'원 · 총 상환액 약 '+Math.round(m*n).toLocaleString('ko-KR')+'원 (참고용)';
  });
})();
