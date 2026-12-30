/* T12 — Tổng quan theo bố cục Tổng quan T11: Kết luận điều hành · 6 thẻ KPI · Bảng điểm ASM · Bức tranh 2 tháng × kênh · biểu đồ Active/Nhóm KH/ASM.
   T12 lấy từ cây ASM→NPP→SS→ĐDKD của t12x (SO12, TARGETACTUAL, MCP12); T11 cùng kỳ từ T11S (a11, q11, nb11) + T11 (SO). */
(function(){
var X=function(){return window.T12X&&window.T12X.agg&&window.T12X.agg()};
var fi=function(n){return Math.round(n).toLocaleString('vi-VN')},f1=function(n){return n.toLocaleString('vi-VN',{minimumFractionDigits:1,maximumFractionDigits:1})};
var fp=function(v){return isFinite(v)?f1(v*100)+'%':'–'},sg=function(v,d){return (v>=0?'+':'−')+Math.abs(v).toFixed(d==null?1:d).replace('.',',')};
var ty=function(v){return f1(v/1e9)+' tỷ'};
var STX={ok:'Ổn',warn:'Cần theo dõi',bad:'Cần can thiệp',n:''},badge=function(s){return s==='n'?'':'<span class="badge '+s+'">'+STX[s]+'</span>'};
var stOf=function(v){return !isFinite(v)?'n':v>=1?'ok':v>=.8?'warn':'bad'};
var KVN={"Nguyễn Thanh Hải":"T. Gia Lai","Nguyễn Văn Quyền":"T. Đắk Lắk","Nguyễn Thành Nhuận":"TP. Đà Nẵng","Lê Nguyễn Thành Vinh":"T. Khánh Hòa","Đặng Quang Vinh":"T. Quảng Ngãi"};
/* T11 cùng kỳ (đủ 25 ngày LV) theo ASM, lọc theo kênh / nhóm KH */
function p11(F){var a2s={};T11.forEach(function(x){a2s[x.ss]=x.asm});try{DATA.forEach(function(x){if(!a2s[x.ss])a2s[x.ss]=x.asm})}catch(e){}var out={},tot={q:[0,0],a:[0,0],s:0,nb:0};
  (T11S.DATA||[]).forEach(function(r){var asm=a2s[r.ss];if(!asm)return;if(F.vip!=='all'&&r.vip!==F.vip)return;var c=r.oo==='ON'?1:0;if(F.oo!=='all'&&(F.oo==='ON'?1:0)!==c)return;
    var o=out[asm]||(out[asm]={q:[0,0],a:[0,0],s:0,nb:0});o.q[c]+=r.q11;o.a[c]+=r.a11;o.s+=F.ex?r.xs11:r.s11;o.nb+=r.nb11;
    tot.q[c]+=r.q11;tot.a[c]+=r.a11;tot.s+=F.ex?r.xs11:r.s11;tot.nb+=r.nb11;});
  out.__t=tot;return out;}
function pct(a,q){return q?a/q:NaN}
function html(){
  var x=X();if(!x)return '';var B=x.B,root=x.root,F=B.F,P=p11(F),md=B.md,tot=B.tot,tgp=md/tot;
  var days11=25,A=root.ch.slice();
  var so=root.so,tg=root.tg,dat=tg?so/tg:NaN,okT=B.tgOK;
  var q=root.mcp0+root.mcp1,a=root.aso0+root.aso1,T=P.__t,q11=T.q[0]+T.q[1],a11=T.a[0]+T.a[1];
  var sc=A.map(function(n){var p=P[n.name]||{q:[0,0],a:[0,0],s:0,nb:0};return {n:n,d:n.tg?n.so/n.tg:NaN,sd:p.s?(n.so/md)/(p.s/days11)-1:NaN,ac:pct(n.aso0+n.aso1,n.mcp0+n.mcp1),ac11:pct(p.a[0]+p.a[1],p.q[0]+p.q[1]),p:p};});
  sc.sort(function(u,v){return (isFinite(v.d)?v.d:-9)-(isFinite(u.d)?u.d:-9)});
  var items=[];
  if(okT){var gap=dat-tgp;items.push({st:stOf(dat/tgp),h:'<b>'+(F.asm==='all'?'Toàn Miền':F.asm)+'</b> đạt <b>'+fp(dat)+'</b> chỉ tiêu SO T12 (MTD), '+(gap>=0?'<span class="pos">vượt nhịp '+f1(gap*100)+' điểm</span>':'<span class="neg">chậm nhịp '+f1(-gap*100)+' điểm</span>')+' so với Time gone <b>'+fp(tgp)+'</b> ('+md+'/'+tot+' ngày LV).'+(so>=tg?' Đã vượt chỉ tiêu cả tháng '+f1((so-tg)/1e9)+' tỷ, còn '+(tot-md)+' ngày LV.':' Cần <b>'+f1((tg-so)/(tot-md)/1e6)+' tr/ngày</b> cho '+(tot-md)+' ngày còn lại.')});
    var w=sc.filter(function(s){return isFinite(s.d)}).slice().reverse()[0];if(w){var np=w.n.ch.filter(function(c){return c.tg}).sort(function(u,v){return (u.tg-u.so)-(v.tg-v.so)}).reverse()[0];items.push({st:stOf(w.d/tgp),h:'ASM chậm nhất: <b>'+w.n.name+'</b> ('+KVN[w.n.name]+') đạt '+fp(w.d)+' chỉ tiêu.'+(np?' NPP kéo lùi nhiều nhất: <b>'+np.name+'</b>, thiếu '+f1((np.tg-np.so)/1e9)+' tỷ so với chỉ tiêu.':'')});}}
  else items.push({st:'n',h:'Đang lọc theo kênh / nhóm KH / phạm vi SO: chỉ tiêu không tách theo các chiều này nên không tính %Đạt, các chỉ số SO, Active, PC bên dưới vẫn theo bộ lọc.'});
  var c1=B.F.oo!=='OFF'?(root.mcp1?root.aso1/root.mcp1:NaN):NaN,c11=T.q[1]?T.a[1]/T.q[1]:NaN;
  var c0=root.mcp0?root.aso0/root.mcp0:NaN,c011=T.q[0]?T.a[0]/T.q[0]:NaN;
  var it3=[];if(isFinite(c1)&&isFinite(c11))it3.push('Kênh On <b>'+fp(c1)+'</b> quầy active ('+(c1<c11?'<span class="neg">thấp hơn':'<span class="pos">cao hơn')+' T11 '+f1(Math.abs(c1-c11)*100)+' điểm</span>, T11 '+fp(c11)+')');
  if(isFinite(c0)&&isFinite(c011))it3.push('Kênh Off <b>'+fp(c0)+'</b> ('+(c0<c011?'<span class="neg">−':'<span class="pos">+')+f1(Math.abs(c0-c011)*100)+' điểm</span> so với T11 '+fp(c011)+'), mục tiêu ≥95%');
  if(it3.length)items.push({st:(c1<.7||c0<.95)?'bad':'ok',h:it3.join(' · ')+'. Còn <b>'+fi(q-a)+'</b> quầy chưa phát sinh đơn tháng này.'});
  var ov=items.some(function(i){return i.st==='bad'})?'bad':items.some(function(i){return i.st==='warn'})?'warn':'ok';
  var h='<section class="v3card v3exec" data-st="'+ov+'" style="margin:10px 0"><header><span class="t">Kết luận điều hành</span><span class="m">'+(F.asm==='all'?'Toàn Miền':F.asm)+' · '+fi(q)+' quầy MCP trong phạm vi lọc · T12 MTD đến '+SO12.meta.asof+' ('+md+'/'+tot+' ngày làm việc)</span>'+badge(ov)+'</header><ul class="v3items">'+items.map(function(i){return '<li><span>'+i.h+'</span>'+badge(i.st)+'</li>'}).join('')+'</ul></section>';
  /* KPI */
  var vpo=a?so/a:NaN,vpo11=a11?T.s/a11:NaN;
  var k=function(st,l,v,s){return '<div class="v3k '+st+'"><div class="l">'+l+'</div><div class="v">'+v+'</div><div class="s" style="font-size:12px;color:var(--muted);margin-top:4px">'+s+'</div></div>'};
  var cards=[k(okT?stOf(dat/tgp):'brand','% Đạt chỉ tiêu tháng 12',okT?fp(dat):'–',okT?'SO '+f1(so/1e9)+' tỷ / CT '+f1(tg/1e9)+' tỷ · vs Time gone '+fp(tgp)+': '+sg((dat-tgp)*100)+' điểm':'chỉ tiêu không tách theo bộ lọc'),
   k('brand','SO tháng 12',ty(so),'MTD đến '+SO12.meta.asof+' · '+md+'/'+tot+' ngày LV · SO/ngày '+f1(so/md/1e9)+' tỷ'+(P.__t.s?' ('+sg(((so/md)/(T.s/days11)-1)*100)+'% vs T11)':'')),
   k('brand','Active tháng 12',fi(a),(a11?(a>=a11?'▲ ':'▼ ')+fi(Math.abs(a-a11))+' ('+f1(Math.abs(a/a11-1)*100)+'%) so với T11 cùng kỳ':'')),
   k('brand','% Quầy active',fp(pct(a,q)),'active / tổng quầy MCP · T11 '+fp(pct(a11,q11))),
   k('brand','Quầy chưa phát sinh T12',fi(q-a),f1((q-a)/q*100)+'% tổng quầy · T11 cùng kỳ '+fi(q11-a11)),
   k('brand','VPO',f1(vpo/1e6)+' tr','SO / quầy active · T11 '+(isFinite(vpo11)?f1(vpo11/1e6)+' tr':'–'))].join('');
  h+='<div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin:10px 0">'+cards+'</div>';
  /* Bảng điểm ASM */
  var tr=sc.map(function(s,i){var n=s.n,st=stOf(s.d/tgp);return '<tr><td><span class="rk '+(i<3?'r'+(i+1):'')+'">'+(i+1)+'</span></td><td><span class="nm">'+n.name+'</span><span class="kvs">'+(KVN[n.name]||'')+'</span></td>'+
    '<td>'+(isFinite(s.d)?'<div class="v3pct"><b>'+fp(s.d)+'</b><div class="v3bar '+st+'"><i style="width:'+Math.max(0,Math.min(100,s.d*100))+'%"></i><u style="left:'+Math.min(100,tgp*100)+'%"></u></div></div>':'<span class="v3d flat">–</span>')+'</td>'+
    '<td>'+(isFinite(s.d)?'<span class="v3d '+(s.d>=tgp?'pos':'neg')+'">'+sg((s.d-tgp)*100)+' điểm</span>':'–')+'</td>'+
    '<td>'+(isFinite(s.sd)?'<span class="v3d '+(s.sd>=0?'pos':'neg')+'">'+(s.sd>=0?'▲':'▼')+' '+f1(Math.abs(s.sd*100))+'%</span>':'–')+'</td>'+
    '<td>'+fp(s.ac)+' '+(isFinite(s.ac11)?'<span class="v3d '+(s.ac>=s.ac11?'pos':'neg')+'">'+(s.ac>=s.ac11?'▲':'▼')+' '+f1(Math.abs(s.ac-s.ac11)*100)+' điểm</span>':'')+'</td><td>'+badge(st)+'</td></tr>';}).join('');
  var ft='<tr><td></td><td>Toàn Miền</td><td>'+(okT?fp(dat):'–')+'</td><td>'+(okT?sg((dat-tgp)*100)+' điểm':'–')+'</td><td>'+(T.s?sg(((so/md)/(T.s/days11)-1)*100)+'%':'–')+'</td><td>'+fp(pct(a,q))+'</td><td>'+badge(okT?stOf(dat/tgp):'n')+'</td></tr>';
  h+='<section class="v3card v3score" style="margin:10px 0"><div class="hd"><h3>Bảng điểm ASM</h3><span class="pnote">Xếp theo %Đạt chỉ tiêu · mốc Time gone '+fp(tgp)+' · SO/ngày và Active so với T11 cùng kỳ (25 ngày LV)</span></div><div style="overflow-x:auto"><table class="v3sc"><thead><tr><th>#</th><th>ASM</th><th>% Đạt chỉ tiêu SO</th><th>vs Time gone</th><th>SO/ngày vs T11</th><th>Active % (vs T11)</th><th>Trạng thái</th></tr></thead><tbody>'+tr+'</tbody><tfoot>'+ft+'</tfoot></table></div></section>';
  /* Bức tranh 2 tháng × kênh */
  function card(nm,sub,qq,aa,tot){var p=pct(aa,qq);return '<div class="ovc '+(tot?'tot':'')+'"><div class="ovc-l"><div class="ovc-h">'+nm+'</div><div class="ovc-sub">'+sub+'</div></div><div class="ovc-p" style="color:'+(tot?'#fff':(p>=.9?'var(--ok)':p>=.7?'var(--warn)':'var(--bad)'))+'">'+fp(p)+'</div><div class="ovc-r"><b>'+fi(qq)+' quầy</b>'+fi(aa)+' active<br>'+fi(qq-aa)+' chưa PS</div></div>';}
  function blk(lab,q0,a0,q1,a1){return '<div class="ov-lab">'+lab+'</div><div class="ov-cards">'+(F.oo!=='ON'?card('Off Premise','Bán lẻ / tại điểm',q0,a0):'')+(F.oo!=='OFF'?card('On Premise','Quán / tại chỗ',q1,a1):'')+(F.oo==='all'?card('Tổng','Toàn kênh',q0+q1,a0+a1,true):'')+'</div>';}
  h+='<section class="v3card" style="padding:14px 18px;margin:10px 0"><h3 style="margin:0 0 4px">Bức tranh tổng quan — 2 tháng × kênh <small style="color:var(--muted);font-weight:500">'+(F.asm==='all'?'toàn Miền':F.asm)+'</small></h3>'+
    blk('THÁNG 12 (MTD '+SO12.meta.asof+')',root.mcp0,root.aso0,root.mcp1,root.aso1)+blk('THÁNG 11 cùng kỳ (25 ngày LV)',T.q[0],T.a[0],T.q[1],T.a[1])+
    '<div class="ov-nb" style="margin-top:10px;padding:10px 14px;background:var(--chip)"><b>'+fi(q-a)+'</b> quầy chưa phát sinh đơn trong T12 (MTD) — Off '+fi(root.mcp0-root.aso0)+' · On '+fi(root.mcp1-root.aso1)+'. <small style="color:var(--muted)">Quầy 2 tháng liền không mua (T11–T12) cần danh sách quầy T11 theo từng ĐDKD, em sẽ bổ sung khi có RAW_DATA T11.</small></div></section>';
  /* biểu đồ: % active theo ASM (Off / On / Tổng) và Active T11 vs T12 */
  var bars=function(rows,series,maxv){return '<div style="display:flex;gap:18px;align-items:flex-end;height:190px;padding:8px 4px;border-bottom:1px solid var(--line)">'+rows.map(function(r){return '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0"><div style="display:flex;gap:4px;align-items:flex-end;height:160px">'+series.map(function(s,i){var v=r.v[i];return '<div title="'+s.n+': '+s.f(v)+'" style="width:34px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%"><small style="font-size:9.5px;color:var(--muted);white-space:nowrap">'+s.f(v)+'</small><div style="width:100%;background:'+s.c+';height:'+(isFinite(v)?Math.max(2,v/maxv*130):0)+'px;border-radius:3px 3px 0 0"></div></div>';}).join('')+'</div><small style="text-align:center;font-size:11px;line-height:1.2">'+r.l+'</small></div>';}).join('')+'</div><div style="display:flex;gap:14px;font-size:11.5px;margin-top:6px">'+series.map(function(s){return '<span><i style="display:inline-block;width:10px;height:10px;background:'+s.c+';border-radius:2px;margin-right:4px"></i>'+s.n+'</span>'}).join('')+'</div>';};
  var order=sc.map(function(s){return s.n});
  var ch1=bars(order.map(function(n){return {l:n.name.split(' ').slice(-2).join(' ')+'<br>'+KVN[n.name],v:[pct(n.aso0,n.mcp0),pct(n.aso1,n.mcp1),pct(n.aso0+n.aso1,n.mcp0+n.mcp1)]}}),[{n:'Off Premise',c:'#0369a1',f:fp},{n:'On Premise',c:'#38bdf8',f:fp},{n:'Tổng',c:'#94a3b8',f:fp}],1);
  var mx=Math.max.apply(null,order.map(function(n){var p=P[n.name]||{a:[0,0]};return Math.max(n.aso0+n.aso1,p.a[0]+p.a[1])}));
  var ch3=bars(order.map(function(n){var p=P[n.name]||{a:[0,0]};return {l:n.name.split(' ').slice(-2).join(' ')+'<br>'+KVN[n.name],v:[p.a[0]+p.a[1],n.aso0+n.aso1]}}),[{n:'Active T11 (cùng kỳ)',c:'#94a3b8',f:fi},{n:'Active T12 (MTD)',c:'#0369a1',f:fi}],mx);
  /* cơ cấu nhóm KH */
  var D=SO12,M=window.T12H.mc(),vq=[0,0,0,0],va=[0,0,0,0],vs=[0,0,0,0];
  M.R.forEach(function(r){if(F.oo!=='all'&&(r[5]?1:0)!==(F.oo==='ON'?1:0))return;vq[r[6]]+=r[8]});
  /* ASO/SO theo nhóm KH theo bộ lọc ASM/kênh */
  D.r.forEach(function(r){var asm=D.asm[D.sm[r[0]][0]];if(F.asm!=='all'&&asm!==F.asm)return;if(F.oo!=='all'&&r[1]!==(F.oo==='ON'?1:0))return;va[r[2]]+=r[4+(F.ex?4:0)];vs[r[2]]+=r[3+(F.ex?4:0)]});
  var VN=['Lẻ','VIP 3','VIP 5','VIP Si'];
  var vrows=VN.map(function(nm,i){var p=pct(va[i],vq[i]);return '<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;font-size:13px"><span><b>'+nm+'</b> <small style="color:var(--muted)">'+fi(vq[i])+' quầy · '+fp(p)+' đạt</small></span><b>'+fi(va[i])+'</b></div><div style="height:14px;background:var(--chip);border-radius:7px;overflow:hidden"><i style="display:block;height:100%;width:'+(isFinite(p)?Math.min(100,p*100):0)+'%;background:'+['#0369a1','#38bdf8','#f59e0b','#94a3b8'][i]+'"></i></div></div>';}).join('');
  h+='<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:10px 0"><section class="v3card" style="padding:14px 18px"><h3 style="margin:0">% Đạt activation theo ASM</h3><small style="color:var(--muted)">Tỷ lệ quầy có phát sinh, tách theo kênh Off / On / Tổng</small>'+ch1+'</section><section class="v3card" style="padding:14px 18px"><h3 style="margin:0">Cơ cấu theo nhóm khách hàng</h3><small style="color:var(--muted)">Số quầy MCP · % quầy active · số quầy active (theo bộ lọc ASM / kênh)</small>'+vrows+'</section></div>'+
   '<section class="v3card" style="padding:14px 18px;margin:10px 0"><h3 style="margin:0">Active tháng 11 cùng kỳ so với tháng 12 theo ASM</h3><small style="color:var(--muted)">Số quầy có phát sinh, 25 ngày làm việc mỗi tháng</small>'+ch3+'</section>';
  return h;}
window.T12OV={html:html};
})();
