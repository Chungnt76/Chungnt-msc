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
