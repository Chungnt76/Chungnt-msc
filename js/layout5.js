/* Layout 5 · dải tab viên thuốc nhiều màu (đọc từ ma trận điều hướng sẵn có, không đổi dữ liệu) */
(function(){
  var GROUPS=['ov','on7','hs','pc','nv5','t11','so','cat','ap','spt','tb','r360','gr','hv','hvt','combo','tds'];
  var COL=[['#db2777','#9a1b53'],['#16a34a','#0f7334'],['#ea580c','#a43d08'],['#7c3aed','#5729a6'],['#0891b2','#066579'],['#c026d3','#861a94'],['#65a30d','#467209'],['#d97706','#985404'],['#0d9488','#09675f'],['#dc2626','#9a1b1b'],['#0f766e','#0a5249'],['#2563eb','#1a45a5']];
  function $(s,r){return (r||document).querySelector(s)}
  function build(){
    var mx=$('#mx'),nav=$('#nav2');if(!mx||!nav||!window.v2go||!$('#mxp button[data-row]')){setTimeout(build,200);return;}
    if($('#l5tabs'))return;
    var info={};[].forEach.call(nav.querySelectorAll('button[data-k]'),function(b){info[b.dataset.k]=b.textContent.trim();});
    var w=document.createElement('div');w.id='l5tabs';w.setAttribute('role','tablist');
    var i=0;GROUPS.forEach(function(k){if(!info[k])return;var c=COL[i++%COL.length],b=document.createElement('button');b.type='button';b.dataset.k=k;b.textContent=info[k];b.style.setProperty('--tc',c[0]);b.style.setProperty('--td',c[1]);b.setAttribute('role','tab');w.appendChild(b);});
    mx.insertBefore(w,mx.firstChild);
    w.addEventListener('click',function(e){var b=e.target.closest('button[data-k]');if(!b)return;var r=$('#mxp button[data-row="'+b.dataset.k+'"]');if(r)r.click();});
    function sync(){var on=$('#nav2 button.on'),k=on?on.dataset.k:'';[].forEach.call(w.children,function(x){x.classList.toggle('on',x.dataset.k===k);});}
    new MutationObserver(sync).observe(nav,{attributes:true,subtree:true,attributeFilter:['class']});sync();
  }
  if(document.readyState!=='loading')build();else document.addEventListener('DOMContentLoaded',build);
})();
/* đo chiều cao thanh ghim để đặt bộ lọc trong tab ngay dưới nó */
(function(){
  function go(){var s=document.getElementById('v3sticky');if(!s){setTimeout(go,200);return;}
    var f=function(){document.documentElement.style.setProperty('--l5sh',Math.ceil(s.getBoundingClientRect().height)+'px');};
    f();if(window.ResizeObserver)new ResizeObserver(f).observe(s);window.addEventListener('resize',f);}
  go();
})();
/* Thanh lọc ASM/NPP/SS/ĐDKD của tab Hội viên Masan · Combo · Tăng DS: khi cuộn qua, hiện bản sao ghim dưới thanh trên;
   thao tác trên bản sao được chuyển nguyên sang bộ lọc gốc (không đổi dữ liệu, không đổi DOM gốc) */
(function(){
  var bar=null,src=null,last='';
  function mk(){bar=document.createElement('div');bar.id='l5mirror';bar.hidden=true;document.body.appendChild(bar);
    bar.addEventListener('change',function(e){var t=e.target;if(t.tagName!=='SELECT'||!src)return;var a=[].slice.call(bar.querySelectorAll('select')),o=[].slice.call(src.querySelectorAll('select'))[a.indexOf(t)];if(o){o.value=t.value;o.dispatchEvent(new Event('change',{bubbles:true}));}});
    bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!src)return;var a=[].slice.call(bar.querySelectorAll('button')),o=[].slice.call(src.querySelectorAll('button'))[a.indexOf(b)];if(o)o.click();});}
  function pick(){var f=[].slice.call(document.querySelectorAll('#cbv11 .flt,#hvv11 .flt,#tdsv11 .flt')).filter(function(x){return x.offsetParent;});return f[0]||null;}
  function upd(){if(!bar)mk();var st=document.getElementById('v3sticky'),f=pick();src=f;
    if(!f||!st){bar.hidden=true;return;}
    var sh=st.getBoundingClientRect().height,r=f.getBoundingClientRect();
    if(r.bottom>sh+4){bar.hidden=true;return;}
    var h=f.outerHTML;if(h!==last){bar.innerHTML=h;last=h;}
    var sr=st.getBoundingClientRect();bar.style.top=Math.ceil(sh)+'px';bar.style.left=(sr.left+4)+'px';bar.style.width=(sr.width-8)+'px';bar.hidden=false;}
  var t;function q(){cancelAnimationFrame(t);t=requestAnimationFrame(upd);}
  window.addEventListener('scroll',q,{passive:true});window.addEventListener('resize',q);
  new MutationObserver(function(){last='';q();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden','selected']});
  q();
})();
