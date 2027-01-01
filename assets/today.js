
/* 오늘 기준 스트립 + 사이트 공유/링크 복사 (2027-01-01 완성도 작업) */
(function(){
"use strict";
var CFG=window.__TODAY_CFG||{};
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function kstToday(){var n=new Date();var k=new Date(n.getTime()+(9*60+n.getTimezoneOffset())*60000);return k.getFullYear()+"-"+String(k.getMonth()+1).padStart(2,"0")+"-"+String(k.getDate()).padStart(2,"0")}
function dayDiff(dateStr){if(!dateStr)return null;var d=String(dateStr).slice(0,10).split("-");var t=kstToday().split("-");return Math.round((Date.UTC(+d[0],+d[1]-1,+d[2])-Date.UTC(+t[0],+t[1]-1,+t[2]))/86400000)}
function copyText(text){
  function legacy(){var ta=document.createElement("textarea");ta.value=text;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;top:-1000px;opacity:0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(e){}document.body.removeChild(ta);return Promise.resolve()}
  if(navigator.clipboard&&navigator.clipboard.writeText){return navigator.clipboard.writeText(text).catch(legacy)}
  return legacy();
}
function feedback(msg){var el=document.getElementById("shareFeedback");if(el){el.textContent=msg;setTimeout(function(){el.textContent=""},2600)}}
var shareBtn=document.getElementById("siteShareBtn"),copyBtn=document.getElementById("siteCopyBtn");
if(shareBtn)shareBtn.addEventListener("click",function(){
  var url=location.href.split("#")[0];
  if(navigator.share){navigator.share({title:document.title,text:CFG.shareText||document.title,url:url}).catch(function(){})}
  else{copyText(url).then(function(){feedback("링크가 복사됐어요. 원하는 곳에 붙여넣어 공유하세요.")})}
});
if(copyBtn)copyBtn.addEventListener("click",function(){
  copyText(location.href.split("#")[0]).then(function(){feedback("링크가 복사됐어요.")});
});
var quick=document.getElementById("todayQuickBtn");
if(quick)quick.addEventListener("click",function(){
  if(CFG.quick==="newToday"){var t=document.getElementById("onlyNewToday");if(t&&!t.checked){t.checked=true;t.dispatchEvent(new Event("change",{bubbles:true}))}}
  else if(CFG.quickSort){var s=document.getElementById(CFG.sortId||"sortSelect");if(s){s.value=CFG.quickSort;s.dispatchEvent(new Event("change",{bubbles:true}))}}
  var target=document.getElementById(CFG.scrollId);if(target)target.scrollIntoView({behavior:"smooth",block:"start"});
});
function itemLink(it,label){
  var href=CFG.linkType==="grant"?("?grant="+encodeURIComponent(it.id)):it[CFG.urlField];
  var ext=CFG.linkType!=="grant";
  return '<a class="today-item" href="'+esc(href)+'"'+(ext?' target="_blank" rel="noopener noreferrer"':"")+'><span class="today-badge">'+esc(label)+'</span><span class="today-name">'+esc(it[CFG.nameField])+'</span></a>';
}
function render(html){var el=document.getElementById("todayStripBody");if(el)el.innerHTML=html}
fetch(CFG.dataPath).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(data){
  var items=data[CFG.itemsKey]||[];var today=kstToday();var html="";
  if(CFG.type==="loan"){
    var checked=items.filter(function(x){return x.checked===today}).length;
    var low=items.filter(function(x){return x.rateMin!=null}).sort(function(a,b){return a.rateMin-b.rateMin}).slice(0,3);
    html='<p class="today-counts"><b>오늘('+esc(today)+') 확인 '+checked+'건</b> · 전체 '+items.length+'건 · 금리 낮은 순 먼저 보기</p>'
      +low.map(function(x){return itemLink(x,x.rate)}).join("");
  }else if(CFG.type==="exam"){
    var open=items.filter(function(x){return dayDiff(x.applyStart)<=0&&dayDiff(x.applyEnd)>=0});
    var urgent=items.filter(function(x){var d=dayDiff(x.applyEnd);return d>=0&&d<=14}).sort(function(a,b){return a.applyEnd<b.applyEnd?-1:1});
    var nextStart=items.filter(function(x){return dayDiff(x.applyStart)>0}).sort(function(a,b){return a.applyStart<b.applyStart?-1:1}).slice(0,3);
    var checkedToday=items.filter(function(x){return x.checkedAt===today}).length;
    html='<p class="today-counts"><b>지금 접수 중 '+open.length+'건</b> · 14일 이내 접수 마감 '+urgent.length+'건 · 오늘 확인 '+checkedToday+'건</p>'
      +(urgent.length?urgent.slice(0,3).map(function(x){return itemLink(x,"접수 마감 D-"+dayDiff(x.applyEnd))}).join("")
                     :nextStart.map(function(x){return itemLink(x,"접수 시작 D-"+dayDiff(x.applyStart))}).join(""));
  }else{
    var alive=items.filter(function(x){return !x.deadline||dayDiff(x.deadline)>=0});
    var todayDl=alive.filter(function(x){return dayDiff(x.deadline)===0});
    var soon=alive.filter(function(x){var d=dayDiff(x.deadline);return d>0&&d<=CFG.soonDays}).sort(function(a,b){return a.deadline<b.deadline?-1:1});
    var added=items.filter(function(x){return String(x.addedAt||"").slice(0,10)===today});
    html='<p class="today-counts"><b>오늘 마감 '+todayDl.length+'건</b> · '+CFG.soonDays+'일 이내 마감 '+soon.length+'건 · 오늘 새로 추가 '+added.length+'건</p>'
      +todayDl.slice(0,3).map(function(x){return itemLink(x,"오늘 마감")}).join("")
      +soon.slice(0,Math.max(0,3-todayDl.length)).map(function(x){return itemLink(x,"D-"+dayDiff(x.deadline))}).join("");
    if(!todayDl.length&&!soon.length)html+='<p class="today-counts">임박한 마감이 없어요. 아래 전체 목록을 확인하세요.</p>';
  }
  render(html);
}).catch(function(){render('<p class="today-counts">오늘 정보를 불러오지 못했어요. 아래 전체 목록을 확인하세요.</p>')});
})();
