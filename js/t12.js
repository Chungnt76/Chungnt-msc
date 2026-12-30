/* THÁNG 12 — khung báo cáo (chưa có data). Các mục và nguồn dữ liệu giống Tháng 11.
   Hiện ở ma trận (cột T12): bấm chấm T12 của 1 tab → hiện khung các mục của tab đó + nguồn file cần nạp.
   Khi có file T12: chạy pipeline như T11 (RAW_DATA SO, Target, Hội viên, Combo, Tăng DS…) rồi thay khung bằng số liệu thật. */
(function(){
var SEC={"ov": ["Tổng quan", "Bảng điểm ASM", "Bức tranh tổng quan — 2 tháng × kênh", "% Đạt activation theo ASM", "Cơ cấu theo nhóm khách hàng", "Active tháng 10 cùng kỳ so với tháng 11 theo ASM", "Active & độ phủ theo ASM → NPP → SS → ĐDKD", "Tách kênh Off Premise vs On Premise — Chỉ tiêu / Thực hiện", "Khoan sâu theo ASM → NPP → SS → ĐDKD — Tháng 11"], "on7": ["Kênh On 7 loại hình", "Tracking kênh On — 7 loại hình trọng tâm", "%ASO / MCP theo loại hình kênh On", "Khoan sâu ASM → NPP → SS → ĐDKD"], "hs": ["Hiệu suất bán hàng", "1. Theo ngày: call plan, PC, hiệu suất", "2. Theo ASM", "3. Khoan sâu ASM → NPP → SS → ĐDKD"], "pc": ["PC & LPPC", "PC bình quân/ngày theo ASM", "LPPC theo ASM", "PC/ngày & LPPC theo ASM → NPP → SS → ĐDKD", "PC & LPPC có / không P.Meat & Bia theo ASM → NPP → SS → ĐDKD"], "nv5": ["Giải pháp T11–12", "1. Mục tiêu tháng 11–12", "2. 7 mục tiêu T11: thực đạt vs mục tiêu và SO thêm", "3. GAP và mức lấp theo ASM", "4. Từng mục tiêu: ASM → NPP → SS", "5. Khả thi 7 mục tiêu theo ASM › SS: phải tăng bao nhiêu và đem về bao nhiêu SO", "6. Phiếu giao việc theo SS (có tên quầy, hội viên, ĐDKD)", "7. Mốc kiểm soát 14/11 · 21/11 · 28/11 · 30/11", "8. Tháng 12: giữ nhịp sau T11"], "t11": ["Tháng 11", "Số liệu Tháng 11 đã có (MTD)", "Tháng 11/2026 — so sánh với Tháng 10 & Tháng 9", "SO bình quân/ngày (tỷ đồng) theo ASM", "Chi tiết theo ASM → NPP → SS", "Tách kênh Off Premise vs On Premise — T11 so với T10"], "so": ["SO & Chỉ tiêu", "Bảng điểm ASM", "SO Tháng 11 so với Tháng 10 cùng kỳ", "SO bình quân/ngày làm việc (tỷ đồng) theo ASM", "Chỉ tiêu & thực hiện từng tháng (T8 → T11)", "Chi tiết ASM → NPP → SS"], "cat": ["Ngành hàng", "SO bình quân/ngày theo ngành hàng", "Chi tiết theo ngành hàng"], "ap": ["Chỉ tiêu AP Quý 4/2026 — E · HE · O", "Chỉ tiêu AP theo ASM → NPP → SS → ĐDKD", "Phân bổ chỉ tiêu Q4 theo tháng · theo ASM"], "spt": ["SP tập trung T11", "Sản phẩm tập trung Tháng 11", "1. Theo chương trình: KH áp dụng, đã mua, đạt ngưỡng, thưởng", "2. Chương trình × ASM › NPP › SS › ĐDKD", "3. SS cần chốt KH gần đạt"], "tb": ["Trưng bày T11", "Trưng bày Tháng 11", "1. Theo ASM › NPP › SS: KH tham gia, hình chụp, thưởng", "2. Theo từng chương trình: số KH tham gia", "3. Chương trình × ASM › NPP › SS › ĐDKD"], "r360": ["Review 360", "SO T11 so với Time gone theo ASM", "Điểm mạnh · Cần cải thiện · Hành động", "Xem chi tiết ở tab gốc", "Xếp hạng 5 ASM"], "hvt": ["Hội viên Masan", "VIP Đại sứ theo nhãn còn thiếu(KH đã đạt NV1 · nhãn dưới 150k)", "KH đạt NV1 chưa NV2 có doanh số lớn nhất(cần bổ sung nhãn)", "Hội viên Masan theo ASM / NPP / SS / ĐDKD(Triệu, sau chiết khấu)"], "combo": ["Combo", "Summary combo theo ASM / NPP / SS / ĐDKD(Triệu)", "Số đơn combo bán mỗi ngày(xanh = có bán, đỏ = chưa bán · tính đến 30/11 · tất cả", "Top 30 KH nhận combo nhiều nhất(tất cả chương trình · đến 30/11/2026)"], "tds": ["Tăng doanh số", "A · GẮN KẾT – TĂNG DOANH SỐChỉ tiêu theo từng KH · 4 chương trình", "Gắn kết theo ASM / NPP / SS / ĐDKD · Tất cả chương trình(Triệu, sau chiết khấu)", "Gắn kết theo chương trình · Toàn Miền(Triệu)"]};
var SRC={
 mcp:['Visit Schedule Report by Distributor – Sales Rep – Customer (MCP T12)','Danh sách quầy MCP, lịch viếng thăm T2–T7, tần suất','ok'],
 so:[['RAW_DATA SO theo tỉnh (Power BI, 5 file)','SO, kênh, ngành hàng, khoan sâu ASM→NPP→SS→ĐDKD'],['TARGETACTUAL BY STD SKU – BY SM (bản final)','Chỉ tiêu + SO tháng 12 theo ASM/NPP/SS/ĐDKD × ngành hàng','tg']],
 tgt:[['TARGETACTUAL BY STD SKU – BY SM (bản final)','Chỉ tiêu + SO tháng 12 theo ASM/NPP/SS/ĐDKD × ngành hàng','tg']]
};
var TAB={
 ov:['mcp','so','tgt'],on7:['mcp','so'],hs:['mcp','so',['Visit Schedule Report by Distributor – Sales Rep – Customer','Call plan / lịch viếng thăm']],pc:['mcp','so'],
 nv5:['so','tgt',['Hội viên Masan · Combo · Tăng DS · SP tập trung · Trưng bày T12','7 mục tiêu và GAP lấy từ các nguồn này']],
 t11:['mcp','so','tgt'],so:['mcp','so','tgt'],cat:['mcp','so'],r360:['mcp','so','tgt'],
 ap:[['Chỉ tiêu AP Quý 4 (E · HE · O) — đã có chỉ tiêu tháng 12','Thực hiện T12 lấy từ RAW_DATA SO'],'so'],
 spt:[['File chương trình Sản phẩm tập trung T12','KH áp dụng, ngưỡng, thưởng'],'so'],
 tb:[['File chương trình Trưng bày T12','KH tham gia, hình chụp, thưởng'],'so'],
 hvt:[['PERFORMANCE chi tiết theo nhãn hàng – Hội viên Masan','Chỉ tiêu nền, DS theo 5 nhãn, mức đạt 1–3, điểm thưởng','hv']],
 combo:[['PROMOTION – OUTLET DETAIL (Combo)','Đơn combo theo KH × ngày × chương trình','cb']],
 tds:[['Data Tăng doanh số (SM UID · Detail Scheme · Chỉ tiêu doanh số)','4 chương trình: Mì, Chanté, Cà phê, Bia']]
};
function conv(s){ /* tên mục của T11 → T12 (tháng so sánh lùi 1) */
  return s.replace(/Tháng (\d+)|T(\d+)(?!\d)/g,function(m,a,b){var n=+(a||b);if(n<9||n>11)return m;return a?'Tháng '+(n+1):'T'+(n+1);})
          .replace(/\s*(·|—)?\s*(tính )?đến \d+\/\d+(\/\d+)?/g,'').replace(/\(?(xanh|đỏ) = [^)]*\)?/g,'').replace(/Mốc kiểm soát [\d\/ ·]+/,'Mốc kiểm soát tháng 12').trim();}
/* ===== KHỐI MCP THÁNG 12 (nạp từ Visit Schedule Report) ===== */
var MC=null;
function mc(){if(MC||typeof MCP12==='undefined')return MC;MC={R:MCP12.rows,A:MCP12.asm,P:MCP12.npp,S:MCP12.ss,T:MCP12.meta.types};return MC;}
var f0=function(n){return Math.round(n).toLocaleString('vi-VN');};
var dl=function(a,b){var d=a-b;return '<span style="color:'+(d>0?'#15803d':d<0?'#b91c1c':'#64748b')+';font-weight:700">'+(d>0?'+':'')+f0(d)+'</span>';};
var TH='style="text-align:right"',THL='style="text-align:left"';
var sum=function(a){return a.reduce(function(u,v){return u+v},0);};
function isoWeek(y,m,d){var t=new Date(Date.UTC(y,m-1,d));var dn=(t.getUTCDay()+6)%7;t.setUTCDate(t.getUTCDate()-dn+3);var f=new Date(Date.UTC(t.getUTCFullYear(),0,4));return 1+Math.round(((t-f)/864e5-3+((f.getUTCDay()+6)%7))/7);}
/* call plan 1 ngày của 1 dòng MCP: T12 = cột 9..20 (e0..e5,o0..o5), T11 = cột 22..33 */
function cpDay(r,y,m,d,prev){var wd=(new Date(Date.UTC(y,m-1,d)).getUTCDay()+6)%7;if(wd>5)return 0;var iw=isoWeek(y,m,d);return r[(prev?22:9)+(iw%2===0?0:6)+wd];}
function agg(keyf,rows){var o={};rows.forEach(function(r){var k=keyf(r);var a=o[k]||(o[k]={q:0,p:0,off:0,on:0,v:0,sr:{},ss:{},npp:{}});a.q+=r[8];a.p+=r[21];if(r[8]){if(r[5])a.on+=r[8];else a.off+=r[8];if(r[6])a.v+=r[8];a.sr[r[4]]=1;a.ss[r[2]]=1;a.npp[r[1]]=1;}});return o;}
function tbl(h,b){return '<div style="overflow:auto"><table><thead><tr>'+h+'</tr></thead><tbody>'+b+'</tbody></table></div>';}
function tree(M){
  var by=function(rows,key){var o={};rows.forEach(function(r){(o[key(r)]=o[key(r)]||[]).push(r);});return o;};
  var line=function(name,rows){var q=0,p=0,on=0;rows.forEach(function(r){q+=r[8];p+=r[21];if(r[5])on+=r[8];});return '<span style="flex:1">'+name+'</span><span style="width:78px;text-align:right">'+f0(p)+'</span><span style="width:78px;text-align:right"><b>'+f0(q)+'</b></span><span style="width:70px;text-align:right">'+dl(q,p)+'</span><span style="width:70px;text-align:right">'+f0(q-on)+'</span><span style="width:70px;text-align:right">'+f0(on)+'</span>';};
  function lvl(rows,keys,i){var key=keys[i],g=by(rows,key.f),qs=function(n){return sum(g[n].map(function(r){return r[8]}))},names=Object.keys(g).sort(function(a,b){return qs(b)-qs(a);});
    return names.map(function(n){var rs=g[n],lab=key.n(n,rs),row='display:flex;gap:6px;align-items:center;padding:5px 8px 5px '+(8+i*18)+'px;border-bottom:1px solid var(--line);font-size:13px';
      if(i===keys.length-1)return '<div style="'+row+'">'+line(lab,rs)+'</div>';
      return '<details><summary style="cursor:pointer;list-style:none;'+row+'">'+line('▸ '+lab,rs)+'</summary>'+lvl(rs,keys,i+1)+'</details>';}).join('');}
  var keys=[{f:function(r){return r[0]},n:function(n){return '<b>'+M.A[n]+'</b>'}},{f:function(r){return r[1]},n:function(n){return M.P[n]}},{f:function(r){return r[2]},n:function(n){return M.S[n].replace(/^[^-]*-/,'')}},{f:function(r){return r[4]},n:function(n,rs){return rs[0][3]+' <small style="color:var(--muted)">'+n+'</small>'}}];
  return '<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden"><div style="display:flex;gap:6px;padding:7px 8px;background:var(--chip);font-size:11.5px;font-weight:800;text-transform:uppercase;color:var(--muted)"><span style="flex:1">ASM → NPP → SS → ĐDKD</span><span style="width:78px;text-align:right">Quầy T11</span><span style="width:78px;text-align:right">Quầy T12</span><span style="width:70px;text-align:right">Δ</span><span style="width:70px;text-align:right">Off</span><span style="width:70px;text-align:right">On</span></div>'+lvl(M.R.filter(function(r){return r[8]+r[21]>0}),keys,0)+'</div>';}
function mcpOv(M){
  var A=agg(function(r){return r[0]},M.R),tot={q:0,p:0,off:0,on:0,v:0,sr:{},ss:{},npp:{}};
  var ks=Object.keys(A).sort(function(a,b){return A[b].q-A[a].q;});
  ks.forEach(function(k){var a=A[k];tot.q+=a.q;tot.p+=a.p;tot.off+=a.off;tot.on+=a.on;tot.v+=a.v;Object.keys(a.sr).forEach(function(x){tot.sr[x]=1});Object.keys(a.ss).forEach(function(x){tot.ss[x]=1});Object.keys(a.npp).forEach(function(x){tot.npp[x]=1});});
  var n=function(o){return Object.keys(o).length;};
  var cards=[['Quầy MCP T12',f0(tot.q),'T11: '+f0(tot.p)+' ('+(tot.q-tot.p>0?'+':'')+f0(tot.q-tot.p)+')'],['Off Premise',f0(tot.off),f0(tot.off/tot.q*100)+'% quầy'],['On Premise',f0(tot.on),f0(tot.on/tot.q*100)+'% quầy'],['Quầy VIP (VIP3·VIP5·SI)',f0(tot.v),f0(tot.v/tot.q*100)+'% quầy'],['ĐDKD · SS · NPP',n(tot.sr)+' · '+n(tot.ss)+' · '+n(tot.npp),'Quầy / ĐDKD: '+f0(tot.q/n(tot.sr))]];
  var h='<h3 style="color:var(--sky7)">✓ MCP tháng 12 — đã có số liệu (file xuất '+MCP12.meta.asof+')</h3><div class="ref">'+cards.map(function(c){return '<div>'+c[0]+'<b>'+c[1]+'</b><small>'+c[2]+'</small></div>';}).join('')+'</div>';
  var rows=ks.map(function(k){var a=A[k];return '<tr><td style="text-align:left"><b>'+M.A[k]+'</b></td><td '+TH+'>'+f0(a.p)+'</td><td '+TH+'><b>'+f0(a.q)+'</b></td><td '+TH+'>'+dl(a.q,a.p)+'</td><td '+TH+'>'+f0(a.off)+'</td><td '+TH+'>'+f0(a.on)+'</td><td '+TH+'>'+f0(a.v)+'</td><td '+TH+'>'+n(a.sr)+'</td><td '+TH+'>'+f0(a.q/n(a.sr))+'</td></tr>';}).join('')+'<tr style="font-weight:800;background:var(--chip)"><td style="text-align:left">TOÀN MIỀN</td><td '+TH+'>'+f0(tot.p)+'</td><td '+TH+'>'+f0(tot.q)+'</td><td '+TH+'>'+dl(tot.q,tot.p)+'</td><td '+TH+'>'+f0(tot.off)+'</td><td '+TH+'>'+f0(tot.on)+'</td><td '+TH+'>'+f0(tot.v)+'</td><td '+TH+'>'+n(tot.sr)+'</td><td '+TH+'>'+f0(tot.q/n(tot.sr))+'</td></tr>';
  h+=tbl('<th '+THL+'>ASM</th><th '+TH+'>Quầy T11</th><th '+TH+'>Quầy T12</th><th '+TH+'>Δ</th><th '+TH+'>Off</th><th '+TH+'>On</th><th '+TH+'>VIP</th><th '+TH+'>ĐDKD</th><th '+TH+'>Quầy/ĐDKD</th>',rows);
  h+='<h3>Khoan sâu MCP ASM → NPP → SS → ĐDKD (bấm để mở)</h3>'+tree(M);
  return h+'<p style="color:var(--muted);font-size:12.5px">MCP = quầy Off + On trong file Visit Schedule (bỏ kênh Vãng lai). Chưa có SO tháng 12 nên chưa tính Active/ASO, %Đạt, độ phủ.</p>';}
function mcpOn7(M){
  var T=M.T.slice(0,8),A={};M.R.forEach(function(r){if(!r[5])return;var a=A[r[0]]||(A[r[0]]={q:Array(8).fill(0),p:Array(8).fill(0)});if(r[7]<8){a.q[r[7]]+=r[8];a.p[r[7]]+=r[21];}});
  var ks=Object.keys(A).sort(function(a,b){return sum(A[b].q)-sum(A[a].q);});
  var tq=Array(8).fill(0),tp=Array(8).fill(0);
  var cell=function(v,p){return '<td '+TH+'>'+f0(v)+'<br><small>'+dl(v,p)+'</small></td>';};
  var rows=ks.map(function(k){var a=A[k];a.q.forEach(function(v,i){tq[i]+=v;tp[i]+=a.p[i]});return '<tr><td style="text-align:left"><b>'+M.A[k]+'</b></td>'+a.q.map(function(v,i){return cell(v,a.p[i]);}).join('')+cell(sum(a.q),sum(a.p))+'</tr>';}).join('');
  rows+='<tr style="font-weight:800;background:var(--chip)"><td style="text-align:left">TOÀN MIỀN</td>'+tq.map(function(v,i){return cell(v,tp[i]);}).join('')+cell(sum(tq),sum(tp))+'</tr>';
  return '<h3 style="color:var(--sky7)">✓ MCP kênh On tháng 12 theo loại hình — đã có số liệu (file xuất '+MCP12.meta.asof+')</h3>'+tbl('<th '+THL+'>ASM</th>'+T.map(function(x){return '<th '+TH+'>'+x+'</th>'}).join('')+'<th '+TH+'>Tổng On</th>',rows)+'<p style="color:var(--muted);font-size:12.5px">Số quầy MCP kênh On T12 (dòng nhỏ = chênh so với T11). %ASO / MCP theo loại hình sẽ tính khi có SO tháng 12.</p>';}
function mcpHs(M){
  var y=2026,mo=12,dn=['CN','T2','T3','T4','T5','T6','T7'],days=[];
  for(var d=1;d<=31;d++){var w=new Date(Date.UTC(y,mo-1,d)).getUTCDay(),c=0;M.R.forEach(function(r){c+=cpDay(r,y,mo,d,false)});days.push({d:d,w:w,c:c});}
  var wd=days.filter(function(x){return x.w!==0}),tot=sum(wd.map(function(x){return x.c}));
  var p=[];for(var d=1;d<=30;d++){if(new Date(Date.UTC(2026,10,d)).getUTCDay()===0)continue;var c=0;M.R.forEach(function(r){c+=cpDay(r,2026,11,d,true)});p.push(c);}
  var ptot=sum(p),n11=p.length,srs={};M.R.forEach(function(r){if(r[8])srs[r[4]]=1});var nSR=Object.keys(srs).length,avg=tot/wd.length,pav=ptot/n11;
  var cards=[['Ngày làm việc T12',wd.length+' ngày','trừ CN 6·13·20·27 (T11: '+n11+' ngày)'],['Call plan T12 (cả tháng)',f0(tot),'T11: '+f0(ptot)],['Call plan bình quân/ngày',f0(avg),'T11: '+f0(pav)+' ('+(avg-pav>=0?'+':'')+f0(avg-pav)+')'],['Call plan/ĐDKD/ngày',(avg/nSR).toFixed(1),nSR+' ĐDKD có MCP']];
  var h='<h3 style="color:var(--sky7)">✓ Call plan tháng 12 theo MCP — đã có số liệu (file xuất '+MCP12.meta.asof+')</h3><div class="ref">'+cards.map(function(c){return '<div>'+c[0]+'<b>'+c[1]+'</b><small>'+c[2]+'</small></div>';}).join('')+'</div>';
  var rows=days.map(function(x){var iw=isoWeek(y,mo,x.d),s=x.w===0;return '<tr style="'+(s?'color:#94a3b8;background:var(--chip)':'')+'"><td style="text-align:left"><b>'+x.d+'/12</b> '+dn[x.w]+'</td><td '+TH+'>'+(s?'—':f0(x.c))+'</td><td '+TH+'>'+(s?'':'tuần '+iw+(iw%2===0?' (chẵn)':' (lẻ)'))+'</td><td '+TH+'>'+(s?'':(x.c/nSR).toFixed(1))+'</td></tr>';}).join('')+'<tr style="font-weight:800;background:var(--chip)"><td style="text-align:left">Cả tháng 12</td><td '+TH+'>'+f0(tot)+'</td><td></td><td '+TH+'>'+(avg/nSR).toFixed(1)+'/ngày</td></tr>';
  h+=tbl('<th '+THL+'>Ngày</th><th '+TH+'>Call plan (KH theo lịch MCP)</th><th '+TH+'>Tuần ISO</th><th '+TH+'>Call plan/ĐDKD</th>',rows);
  var A={};M.R.forEach(function(r){var a=A[r[0]]||(A[r[0]]={c:0,p:0,sr:{}});wd.forEach(function(x){a.c+=cpDay(r,y,mo,x.d,false)});for(var d=1;d<=30;d++){if(new Date(Date.UTC(2026,10,d)).getUTCDay())a.p+=cpDay(r,2026,11,d,true)}if(r[8])a.sr[r[4]]=1;});
  var ks=Object.keys(A).sort(function(a,b){return A[b].c-A[a].c});
  var r2=ks.map(function(k){var a=A[k],c=a.c/wd.length,q=a.p/n11,s=Object.keys(a.sr).length;return '<tr><td style="text-align:left"><b>'+M.A[k]+'</b></td><td '+TH+'>'+f0(q)+'</td><td '+TH+'><b>'+f0(c)+'</b></td><td '+TH+'>'+dl(c,q)+'</td><td '+TH+'>'+s+'</td><td '+TH+'>'+(c/s).toFixed(1)+'</td></tr>';}).join('');
  h+='<h3>Call plan bình quân/ngày làm việc theo ASM</h3>'+tbl('<th '+THL+'>ASM</th><th '+TH+'>T11 ('+n11+' ngày)</th><th '+TH+'>T12 ('+wd.length+' ngày)</th><th '+TH+'>Δ</th><th '+TH+'>ĐDKD</th><th '+TH+'>Call plan/ĐDKD</th>',r2);
  return h+'<p style="color:var(--muted);font-size:12.5px">Call plan = số KH có lịch viếng thăm ngày đó theo MCP (cờ T2–T7, F2 theo tuần chẵn/lẻ, F4 hằng tuần, F8 hai buổi/tuần), bỏ kênh Vãng lai — cùng quy tắc T11. PC và hiệu suất PC/Call plan sẽ có khi nạp SO tháng 12.</p>';}
function hvBlock(){
  if(typeof HVM12==='undefined')return '';
  var R=HVM12.rows,SM=HVM12.sm,BR=HVM12.meta.brands,M=mc(),mp={};
  if(M)M.R.forEach(function(r){mp[r[4]]=[r[0],r[1],r[2],r[3]];});
  var tr=function(x){return f0(x/1e6);},pc=function(a,b){return b?f0(a/b*100)+'%':'–';};
  function S(rows){var o={n:0,tg:0,base:0,tot:0,pt:0,l:[0,0,0,0],near:0};rows.forEach(function(r){o.n++;o.tg+=r[4];o.base+=r[5];o.tot+=r[6];o.pt+=r[9];o.l[r[8]]++;if(!r[8]&&r[5]&&r[6]/r[5]>=.8&&r[6]/r[5]<.95)o.near++;});return o;}
  var T=S(R),cards=[['KH hội viên',f0(T.n),'Đã tham gia: '+f0(T.tg)+' ('+pc(T.tg,T.n)+')'],['DS Paid/Invoiced (tỷ)',f0(T.tot/1e9),'Chỉ tiêu nền: '+f0(T.base/1e9)+' tỷ · '+pc(T.tot,T.base)],['KH đạt mức 1 · 2 · 3',T.l[1]+' · '+T.l[2]+' · '+T.l[3],'Tổng '+f0(T.l[1]+T.l[2]+T.l[3])+' KH ('+pc(T.l[1]+T.l[2]+T.l[3],T.n)+')'],['Điểm thưởng dự kiến (tr)',tr(T.pt),'Trên DS tính thưởng '+tr(R.reduce(function(s,r){return s+r[10]},0))+' tr'],['KH gần đạt mức 1','≥80% – <95%',f0(T.near)+' KH cần đẩy']];
  var h='<h3 style="color:var(--sky7)">✓ Hội viên Masan tháng 12 — đã có số liệu (MTD đến '+HVM12.meta.asof+')</h3><div class="ref">'+cards.map(function(c){return '<div>'+c[0]+'<b>'+c[1]+'</b><small>'+c[2]+'</small></div>';}).join('')+'</div>';
  var hd='<th '+TH+'>KH</th><th '+TH+'>Đã tham gia</th><th '+TH+'>Chỉ tiêu nền (tr)</th><th '+TH+'>DS thực hiện (tr)</th><th '+TH+'>%Đạt</th><th '+TH+'>Mức 1</th><th '+TH+'>Mức 2</th><th '+TH+'>Mức 3</th><th '+TH+'>Điểm thưởng (tr)</th>';
  var rw=function(nm,o,b){return '<tr'+(b?' style="font-weight:800;background:var(--chip)"':'')+'><td style="text-align:left">'+nm+'</td><td '+TH+'>'+f0(o.n)+'</td><td '+TH+'>'+f0(o.tg)+'</td><td '+TH+'>'+tr(o.base)+'</td><td '+TH+'>'+tr(o.tot)+'</td><td '+TH+'>'+pc(o.tot,o.base)+'</td><td '+TH+'>'+o.l[1]+'</td><td '+TH+'>'+o.l[2]+'</td><td '+TH+'>'+o.l[3]+'</td><td '+TH+'>'+tr(o.pt)+'</td></tr>';};
  // theo ASM
  var ga={};R.forEach(function(r){var m=mp[SM[r[0]][0]],k=m?M.A[m[0]]:'(chưa map ASM)';(ga[k]=ga[k]||[]).push(r);});
  var ks=Object.keys(ga).sort(function(a,b){return S(ga[b]).tot-S(ga[a]).tot;});
  h+='<h3>Hội viên Masan theo ASM</h3>'+tbl('<th '+THL+'>ASM</th>'+hd,ks.map(function(k){return rw('<b>'+k+'</b>',S(ga[k]));}).join('')+rw('Toàn Miền',T,1));
  // theo loại KH
  var gl=[[0,'VIP'],[1,'VIP Đại sứ']].map(function(x){return rw(x[1],S(R.filter(function(r){return r[3]===x[0]})));});
  h+='<h3>Theo phân loại KH</h3>'+tbl('<th '+THL+'>Phân loại</th>'+hd,gl.join(''));
  // theo nhãn
  var bt='<th '+THL+'>Nhãn hàng</th><th '+TH+'>KH có mua</th><th '+TH+'>% KH</th><th '+TH+'>KH ≥150k</th><th '+TH+'>DS (tr)</th><th '+TH+'>% DS</th>';
  var bs=BR.map(function(b,i){var n=0,n15=0,s=0;R.forEach(function(r){var v=r[11+i];if(v>0)n++;if(v>=150000)n15++;s+=v;});return [b,n,n15,s];});
  var bsum=bs.reduce(function(a,x){return a+x[3]},0);
  h+='<h3>Theo nhãn hàng (DS Paid/Invoiced)</h3>'+tbl(bt,bs.map(function(x){return '<tr><td style="text-align:left"><b>'+x[0]+'</b></td><td '+TH+'>'+f0(x[1])+'</td><td '+TH+'>'+pc(x[1],T.n)+'</td><td '+TH+'>'+f0(x[2])+'</td><td '+TH+'>'+tr(x[3])+'</td><td '+TH+'>'+pc(x[3],bsum)+'</td></tr>';}).join(''));
  // KH gần đạt mức 1
  var nr=R.filter(function(r){return !r[8]&&r[5]&&r[6]/r[5]>=.8&&r[6]/r[5]<.95;}).map(function(r){return {r:r,gap:r[5]*.95-r[6]};}).sort(function(a,b){return a.gap-b.gap;}).slice(0,30);
  h+='<h3>Top 30 KH gần đạt mức 1 nhất (cần thêm DS để chạm 95% chỉ tiêu nền)</h3>'+tbl('<th '+THL+'>KH</th><th '+THL+'>ĐDKD</th><th '+TH+'>Chỉ tiêu nền</th><th '+TH+'>DS hiện tại</th><th '+TH+'>%Đạt</th><th '+TH+'>Cần thêm (đ)</th>',nr.map(function(x){var r=x.r;return '<tr><td style="text-align:left">'+r[2]+' <small style="color:var(--muted)">'+r[1]+'</small></td><td style="text-align:left">'+SM[r[0]][1]+'</td><td '+TH+'>'+f0(r[5])+'</td><td '+TH+'>'+f0(r[6])+'</td><td '+TH+'>'+pc(r[6],r[5])+'</td><td '+TH+'><b>'+f0(x.gap)+'</b></td></tr>';}).join(''));
  // tree ASM > NPP > SS > ĐDKD
  function lv(rows,i){var K=[function(r){var m=mp[SM[r[0]][0]];return m?m[0]:-1},function(r){var m=mp[SM[r[0]][0]];return m?m[1]:-1},function(r){var m=mp[SM[r[0]][0]];return m?m[2]:-1},function(r){return r[0]}],g={};rows.forEach(function(r){(g[K[i](r)]=g[K[i](r)]||[]).push(r);});
    return Object.keys(g).sort(function(a,b){return S(g[b]).tot-S(g[a]).tot}).map(function(k){var rs=g[k],o=S(rs),nmv=i===0?(k<0?'(chưa map)':'<b>'+M.A[k]+'</b>'):i===1?(k<0?'–':M.P[k]):i===2?(k<0?'–':M.S[k].replace(/^[^-]*-/,'')):SM[k][1]+' <small style="color:var(--muted)">'+SM[k][0]+'</small>';
      var row='display:flex;gap:6px;align-items:center;padding:5px 8px 5px '+(8+i*18)+'px;border-bottom:1px solid var(--line);font-size:13px';
      var ln='<span style="flex:1">'+(i<3?'▸ ':'')+nmv+'</span><span style="width:60px;text-align:right">'+f0(o.n)+'</span><span style="width:78px;text-align:right">'+tr(o.base)+'</span><span style="width:78px;text-align:right"><b>'+tr(o.tot)+'</b></span><span style="width:58px;text-align:right">'+pc(o.tot,o.base)+'</span><span style="width:96px;text-align:right">'+o.l[1]+' · '+o.l[2]+' · '+o.l[3]+'</span><span style="width:78px;text-align:right">'+tr(o.pt)+'</span>';
      return i===3?'<div style="'+row+'">'+ln+'</div>':'<details><summary style="cursor:pointer;list-style:none;'+row+'">'+ln+'</summary>'+lv(rs,i+1)+'</details>';}).join('');}
  h+='<h3>Hội viên Masan theo ASM → NPP → SS → ĐDKD (Triệu · bấm để mở)</h3><div style="border:1px solid var(--line);border-radius:10px;overflow:hidden"><div style="display:flex;gap:6px;padding:7px 8px;background:var(--chip);font-size:11.5px;font-weight:800;text-transform:uppercase;color:var(--muted)"><span style="flex:1">ASM → NPP → SS → ĐDKD</span><span style="width:60px;text-align:right">KH</span><span style="width:78px;text-align:right">Chỉ tiêu nền</span><span style="width:78px;text-align:right">DS</span><span style="width:58px;text-align:right">%Đạt</span><span style="width:96px;text-align:right">Mức 1·2·3</span><span style="width:78px;text-align:right">Điểm thưởng</span></div>'+lv(R,0)+'</div>';
  var ok95=R.filter(function(r){return !r[8]&&r[5]&&r[6]/r[5]>=.95}).length;return h+'<p style="color:var(--muted);font-size:12.5px"><b>'+f0(ok95)+' KH đã ≥95% chỉ tiêu nền nhưng chưa có mức</b> (file chưa tính — nhiều khả năng thiếu điều kiện nhãn hàng ≥150k). Nguồn: file PERFORMANCE chi tiết theo nhãn hàng (1 dòng = KH × nhãn). DS = Paid/Invoiced tích lũy; mức đạt & điểm thưởng lấy đúng cột trong file (mức 1 ≈ 95% chỉ tiêu nền). Cơ cấu T12 gồm 5 nhãn (Omachi, Vinacafe, Wake up 247, Bupnon TEA365, Others) và 3 mức, khác NV1/NV2 của T11.</p>';}
function cbBlock(){
  if(typeof COMBO12==='undefined')return '';
  var D=COMBO12,R=D.rows,SR=D.sr,P=D.promos,M=mc(),mp={};
  if(M)M.R.forEach(function(r){mp[r[4]]=[M.A[r[0]],M.P[r[1]],M.S[r[2]].replace(/^[^-]*-/,'')];});
  var loc=function(i){var s=SR[i],m=mp[s[0]];return m?m:[s[2],s[3],s[4]];};
  function S(rows){var o={d:rows.length,su:0,q:0,v:0,rt:0,kh:{},sr:{}};rows.forEach(function(r){o.su+=r[6];o.q+=r[7];o.v+=r[8];o.rt+=r[9];o.kh[r[1]]=1;o.sr[r[0]]=1;});o.k=Object.keys(o.kh).length;o.s=Object.keys(o.sr).length;return o;}
  var pc=function(a,b){return b?f0(a/b*100)+'%':'–';};
  var T=S(R),GN=D.meta.groups;
  var cards=[['Suất combo đã nhận',f0(T.su),f0(T.d)+' đơn KH–ngày'],['KH nhận combo',f0(T.k),'Trung bình '+(T.su/T.k).toFixed(2).replace('.',',')+' suất/KH'],['DS đơn combo (tỷ)',(T.v/1e9).toFixed(2).replace('.',','),'SL mua '+f0(T.q)],['ĐDKD có đơn combo',f0(T.s),'Trung bình '+f0(T.su/T.s)+' suất/ĐDKD'],['Đơn trong tuyến',pc(T.rt,T.d),f0(T.d-T.rt)+' đơn ngoài tuyến'],['Số chương trình',P.length,'Off '+P.filter(function(p){return p[1]===GN[0]}).length+' · On '+P.filter(function(p){return p[1]===GN[1]}).length+' · Nhà hàng '+P.filter(function(p){return p[1]===GN[2]}).length]];
  var h='<h3 style="color:var(--sky7)">✓ Combo tháng 12 — đã có số liệu (MTD đến '+D.meta.asof+')</h3><div class="ref">'+cards.map(function(c){return '<div>'+c[0]+'<b>'+c[1]+'</b><small>'+c[2]+'</small></div>';}).join('')+'</div>';
  var hd='<th '+TH+'>Đơn KH–ngày</th><th '+TH+'>KH nhận</th><th '+TH+'>ĐDKD</th><th '+TH+'>Suất combo</th><th '+TH+'>DS (tr)</th>';
  var rw=function(nm,o,b){return '<tr'+(b?' style="font-weight:800;background:var(--chip)"':'')+'><td style="text-align:left">'+nm+'</td><td '+TH+'>'+f0(o.d)+'</td><td '+TH+'>'+f0(o.k)+'</td><td '+TH+'>'+f0(o.s)+'</td><td '+TH+'><b>'+f0(o.su)+'</b></td><td '+TH+'>'+f0(o.v/1e6)+'</td></tr>';};
  h+='<h3>Theo nhóm combo</h3>'+tbl('<th '+THL+'>Nhóm</th>'+hd,GN.map(function(g,i){return rw(g,S(R.filter(function(r){return r[3]===i})));}).join('')+rw('Tổng',T,1));
  h+='<h3>Theo chương trình</h3>'+tbl('<th '+THL+'>Chương trình</th><th '+THL+'>Nhóm</th>'+hd,P.map(function(p,i){var o=S(R.filter(function(r){return r[4]===i}));return {o:o,h:'<tr><td style="text-align:left;font-size:12px">'+p[2].replace(/^Combo_/,'').replace(/_\d{6}([A-Z]+)$/,' · $1')+'</td><td style="text-align:left">'+p[1]+'</td><td '+TH+'>'+f0(o.d)+'</td><td '+TH+'>'+f0(o.k)+'</td><td '+TH+'>'+f0(o.s)+'</td><td '+TH+'><b>'+f0(o.su)+'</b></td><td '+TH+'>'+f0(o.v/1e6)+'</td></tr>'};}).sort(function(a,b){return b.o.su-a.o.su}).map(function(x){return x.h}).join(''));
  var days=[];for(var d=1;d<=D.meta.asof_day;d++)days.push(d);
  var dd=days.map(function(d){var rs=R.filter(function(r){return r[5]===d});return [d,rs.reduce(function(s,r){return s+r[6]},0),rs.length];});
  h+='<h3>Suất combo mỗi ngày (đến '+D.meta.asof+')</h3>'+tbl(dd.map(function(x){return '<th '+TH+'>'+x[0]+'/12</th>'}).join('')+'<th '+TH+'>Tổng</th>',dd.map(function(x){return '<td '+TH+(x[1]?'':' style="color:#b91c1c"')+'>'+f0(x[1])+'</td>'}).join('')+'<td '+TH+'><b>'+f0(T.su)+'</b></td>');
  var ga={};R.forEach(function(r){var k=loc(r[0])[0];(ga[k]=ga[k]||[]).push(r);});
  var ks=Object.keys(ga).sort(function(a,b){return S(ga[b]).su-S(ga[a]).su});
  h+='<h3>Combo theo ASM</h3>'+tbl('<th '+THL+'>ASM</th>'+hd,ks.map(function(k){return rw('<b>'+k+'</b>',S(ga[k]));}).join('')+rw('Toàn Miền',T,1));
  function lv(rows,i){var g={};rows.forEach(function(r){var L=loc(r[0]);var k=i<3?L[i]:r[0];(g[k]=g[k]||[]).push(r);});
    return Object.keys(g).sort(function(a,b){return S(g[b]).su-S(g[a]).su}).map(function(k){var rs=g[k],o=S(rs),nm=i<3?(i===0?'<b>'+k+'</b>':k):SR[k][1]+' <small style="color:var(--muted)">'+SR[k][0]+'</small>';
      var row='display:flex;gap:6px;align-items:center;padding:5px 8px 5px '+(8+i*18)+'px;border-bottom:1px solid var(--line);font-size:13px',ln='<span style="flex:1">'+(i<3?'▸ ':'')+nm+'</span><span style="width:70px;text-align:right">'+f0(o.k)+'</span><span style="width:70px;text-align:right">'+f0(o.s)+'</span><span style="width:78px;text-align:right"><b>'+f0(o.su)+'</b></span><span style="width:84px;text-align:right">'+f0(o.v/1e6)+'</span>';
      return i===3?'<div style="'+row+'">'+ln+'</div>':'<details><summary style="cursor:pointer;list-style:none;'+row+'">'+ln+'</summary>'+lv(rs,i+1)+'</details>';}).join('');}
  h+='<h3>Summary combo theo ASM / NPP / SS / ĐDKD (Triệu · bấm để mở)</h3><div style="border:1px solid var(--line);border-radius:10px;overflow:hidden"><div style="display:flex;gap:6px;padding:7px 8px;background:var(--chip);font-size:11.5px;font-weight:800;text-transform:uppercase;color:var(--muted)"><span style="flex:1">ASM → NPP → SS → ĐDKD</span><span style="width:70px;text-align:right">KH nhận</span><span style="width:70px;text-align:right">ĐDKD</span><span style="width:78px;text-align:right">Suất</span><span style="width:84px;text-align:right">DS (tr)</span></div>'+lv(R,0)+'</div>';
  var kh={};R.forEach(function(r){var a=kh[r[1]]||(kh[r[1]]={n:r[2],su:0,v:0,s:r[0],d:0});a.su+=r[6];a.v+=r[8];a.d++;});
  var top=Object.keys(kh).map(function(k){return [k,kh[k]]}).sort(function(a,b){return b[1].su-a[1].su||b[1].v-a[1].v}).slice(0,30);
  h+='<h3>Top 30 KH nhận combo nhiều nhất (đến '+D.meta.asof+'/2026)</h3>'+tbl('<th '+THL+'>KH</th><th '+THL+'>ĐDKD</th><th '+TH+'>Số đơn</th><th '+TH+'>Suất</th><th '+TH+'>DS (tr)</th>',top.map(function(x){return '<tr><td style="text-align:left">'+x[1].n+' <small style="color:var(--muted)">'+x[0]+'</small></td><td style="text-align:left">'+SR[x[1].s][1]+'</td><td '+TH+'>'+x[1].d+'</td><td '+TH+'><b>'+f0(x[1].su)+'</b></td><td '+TH+'>'+f0(x[1].v/1e6)+'</td></tr>';}).join(''));
  return h+'<p style="color:var(--muted);font-size:12.5px">Nguồn: PROMOTION – OUTLET DETAIL (Combo) T12, 7 chương trình (Combo OFF 1 chai tương ớt Chin-su theo ĐH 800K có nhãn Omachi/Vinacafe/Wake up 247/Bupnon; Combo ON/Nhà hàng theo Bev, Gia vị). Dòng Total trong file đã loại; tổng suất khớp dòng Total (16.779).</p>';}
function tgBlock(k){
  if(typeof TG12==='undefined')return '';
  var D=TG12,R=D.rows,N=D.meta.div,M=mc(),ssn={};
  if(M)M.R.forEach(function(r){var s=M.S[r[2]];if(!ssn[s])ssn[s]=M.P[r[1]];});
  var pc=function(a,b){return b?(a/b*100).toFixed(1).replace('.',',')+'%':'–';};
  var sm=function(r,o){var s=0;for(var i=0;i<8;i++)s+=r[o+i];return s;};
  function S(rows){var o={so:0,tg:0,d:[0,0,0,0,0,0,0,0],t:[0,0,0,0,0,0,0,0],n:{}};rows.forEach(function(r){for(var i=0;i<8;i++){o.d[i]+=r[5+i];o.t[i]+=r[13+i];}o.n[r[3]]=1;});o.so=o.d.reduce(function(a,b){return a+b},0);o.tg=o.t.reduce(function(a,b){return a+b},0);return o;}
  var T=S(R),tb=function(x){return (x/1e9).toFixed(2).replace('.',',')},trf=function(x){return f0(x/1e6)};
  var red='style="background:#dc2626;color:#fff;font-weight:800;text-align:right"';
  var tdp=function(a,b,ref){var p=b?a/b:null;return (p!==null&&ref!==null&&p<ref)?'<td '+red+'>'+pc(a,b)+'</td>':'<td '+TH+'>'+pc(a,b)+'</td>';};
  var rate=T.tg?T.so/T.tg:null;
  var cards=[['SO tháng 12 (tỷ)',tb(T.so),'Theo file TARGETACTUAL (Paid, trừ Cancelled & Pending)'],['Chỉ tiêu SO (tỷ)',tb(T.tg),'Toàn miền 5 ASM'],['%Đạt chỉ tiêu',pc(T.so,T.tg),(T.so>=T.tg?'Vượt ':'Còn thiếu ')+tb(Math.abs(T.so-T.tg))+' tỷ'],['ĐDKD / SS',f0(Object.keys(T.n).length)+' / '+D.ss.length,'Vị trí SM có SO hoặc chỉ tiêu'],['Ngành đạt cao nhất',(function(){var b=0;N.forEach(function(x,i){if(T.t[i]&&T.d[i]/T.t[i]>T.d[b]/(T.t[b]||1))b=i});return N[b]+' '+pc(T.d[b],T.t[b])})(),'Thấp nhất: '+(function(){var b=-1;N.forEach(function(x,i){if(T.t[i]&&(b<0||T.d[i]/T.t[i]<T.d[b]/T.t[b]))b=i});return N[b]+' '+pc(T.d[b],T.t[b])})()]];
  var h='<h3 style="color:var(--sky7)">✓ SO &amp; Chỉ tiêu tháng 12 — đã có số liệu (file TARGETACTUAL)</h3><div class="ref">'+cards.map(function(c){return '<div>'+c[0]+'<b>'+c[1]+'</b><small>'+c[2]+'</small></div>';}).join('')+'</div>';
  var ga={};R.forEach(function(r){(ga[r[0]]=ga[r[0]]||[]).push(r)});
  var ks=Object.keys(ga).sort(function(a,b){var x=S(ga[a]),y=S(ga[b]);return y.so/y.tg-x.so/x.tg;});
  var medal=['#d4a017','#9ca3af','#b45309'];
  h+='<h3>Bảng điểm ASM — SO vs Chỉ tiêu T12</h3>'+tbl('<th '+TH+'>Hạng</th><th '+THL+'>ASM</th><th '+TH+'>Chỉ tiêu (tr)</th><th '+TH+'>SO (tr)</th><th '+TH+'>%Đạt</th><th '+TH+'>Chênh (tr)</th>',ks.map(function(a,i){var o=S(ga[a]);return '<tr><td '+TH+'><b style="color:'+(i<3?medal[i]:'#64748b')+'">'+(i+1)+'</b></td><td style="text-align:left"><b>'+D.asm[a]+'</b></td><td '+TH+'>'+trf(o.tg)+'</td><td '+TH+'>'+trf(o.so)+'</td>'+tdp(o.so,o.tg,rate)+'<td '+TH+'>'+trf(o.so-o.tg)+'</td></tr>';}).join('')+'<tr style="font-weight:800;background:var(--chip)"><td></td><td style="text-align:left">Toàn Miền</td><td '+TH+'>'+trf(T.tg)+'</td><td '+TH+'>'+trf(T.so)+'</td><td '+TH+'>'+pc(T.so,T.tg)+'</td><td '+TH+'>'+trf(T.so-T.tg)+'</td></tr>');
  if(k==='ov')return h+'<p style="color:var(--muted);font-size:12.5px">Chưa có RAW_DATA đơn hàng T12 nên chưa tính ASO, PC, LPPC, Active, độ phủ. Chi tiết SO &amp; chỉ tiêu xem tab SO &amp; Chỉ tiêu / Ngành hàng.</p>';
  var hd='<th '+THL+'>ASM</th>'+N.map(function(x){return '<th '+TH+'>'+x+'</th>'}).join('')+'<th '+TH+'>Tổng</th>';
  var mr=function(nm,o,b){return '<tr'+(b?' style="font-weight:800;background:var(--chip)"':'')+'><td style="text-align:left">'+nm+'</td>'+N.map(function(x,i){return b?'<td '+TH+'>'+pc(o.d[i],o.t[i])+'</td>':tdp(o.d[i],o.t[i],T.t[i]?T.d[i]/T.t[i]:null)}).join('')+(b?'<td '+TH+'>'+pc(o.so,o.tg)+'</td>':tdp(o.so,o.tg,rate))+'</tr>';};
  h+='<h3>%Đạt theo ngành hàng × ASM <small style="font-weight:400;color:var(--muted)">(đỏ = thấp hơn %Đạt Miền cùng ngành)</small></h3>'+tbl(hd,ks.map(function(a){return mr('<b>'+D.asm[a]+'</b>',S(ga[a]));}).join('')+mr('Toàn Miền',T,1));
  h+='<h3>SO &amp; chỉ tiêu theo ngành hàng (Triệu)</h3>'+tbl('<th '+THL+'>Ngành hàng</th><th '+TH+'>Chỉ tiêu</th><th '+TH+'>SO</th><th '+TH+'>%Đạt</th><th '+TH+'>Chênh</th><th '+TH+'>Tỷ trọng SO</th>',N.map(function(x,i){return {i:i,r:T.d[i]/(T.t[i]||1)}}).sort(function(a,b){return T.d[b.i]-T.d[a.i]}).map(function(z){var i=z.i;return '<tr><td style="text-align:left"><b>'+N[i]+'</b></td><td '+TH+'>'+trf(T.t[i])+'</td><td '+TH+'>'+trf(T.d[i])+'</td>'+tdp(T.d[i],T.t[i],rate)+'<td '+TH+'>'+trf(T.d[i]-T.t[i])+'</td><td '+TH+'>'+pc(T.d[i],T.so)+'</td></tr>';}).join(''));
  function lv(rows,i){var K=[function(r){return r[0]},function(r){return ssn[D.ss[r[2]]]||r[1].replace(/^Kho NPP\s*/,'')},function(r){return r[2]},function(r){return r[3]+'|'+r[4]}],g={};rows.forEach(function(r){var key=K[i](r);(g[key]=g[key]||[]).push(r)});
    return Object.keys(g).sort(function(a,b){var x=S(g[a]),y=S(g[b]);return y.so-x.so}).map(function(key){var rs=g[key],o=S(rs),nm=i===0?'<b>'+D.asm[key]+'</b>':i===2?D.ss[key].replace(/^[^-]*-/,''):i===3?rs[0][4]+' <small style="color:var(--muted)">'+rs[0][3]+'</small>':key;
      var p=o.tg?o.so/o.tg:null,row='display:flex;gap:6px;align-items:center;padding:5px 8px 5px '+(8+i*18)+'px;border-bottom:1px solid var(--line);font-size:13px',ln='<span style="flex:1">'+(i<3?'▸ ':'')+nm+'</span><span style="width:84px;text-align:right">'+trf(o.tg)+'</span><span style="width:84px;text-align:right"><b>'+trf(o.so)+'</b></span><span style="width:64px;text-align:right;'+((p!==null&&rate!==null&&p<rate)?'color:#dc2626;font-weight:800':'')+'">'+pc(o.so,o.tg)+'</span>';
      return i===3?'<div style="'+row+'">'+ln+'</div>':'<details><summary style="cursor:pointer;list-style:none;'+row+'">'+ln+'</summary>'+lv(rs,i+1)+'</details>';}).join('');}
  h+='<h3>SO vs Chỉ tiêu theo ASM → NPP → SS → ĐDKD (Triệu · bấm để mở · đỏ = dưới %Đạt Miền)</h3><div style="border:1px solid var(--line);border-radius:10px;overflow:hidden"><div style="display:flex;gap:6px;padding:7px 8px;background:var(--chip);font-size:11.5px;font-weight:800;text-transform:uppercase;color:var(--muted)"><span style="flex:1">ASM → NPP → SS → ĐDKD</span><span style="width:84px;text-align:right">Chỉ tiêu</span><span style="width:84px;text-align:right">SO</span><span style="width:64px;text-align:right">%Đạt</span></div>'+lv(R,0)+'</div>';
  return h+'<p style="color:var(--muted);font-size:12.5px">Nguồn: TARGETACTUAL BY STD SKU – BY SM (Power BI, bộ lọc Retailer, loại Cancelled/Pending, tuyến = 1). File không ghi ngày chốt nên SO là số tích lũy tại thời điểm xuất. SO bình quân/ngày, ASO, PC, LPPC, Active cần RAW_DATA đơn hàng T12.</p>';}
function mcpBlock(k){if(k==='hvt'||k==='combo'){try{return k==='hvt'?hvBlock():cbBlock();}catch(e){console.error(e);return '';}}if(k==='so'||k==='cat'){try{return tgBlock(k);}catch(e){console.error(e);return '';}}var M=mc();if(!M)return '';try{return k==='ov'?mcpOv(M)+tgBlock('ov'):k==='on7'?mcpOn7(M):k==='hs'?mcpHs(M):'';}catch(e){console.error(e);return '';}}
function ready(f){if(document.getElementById('v3sticky')&&window.v2go&&document.getElementById('pgT11'))f();else setTimeout(function(){ready(f)},200);}
ready(function(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var st=document.createElement('style');st.textContent=
   '#pgT12 .t12h{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:6px 0 12px}#pgT12 .t12h h2{margin:0;font-size:20px}'+
   '#pgT12 .t12chip{display:inline-block;padding:4px 10px;border-radius:99px;font-size:12px;font-weight:700;background:#fff7ed;color:#9a3412;border:1px solid #fdba74}'+
   '#pgT12 .t12chip.s{background:var(--skybg);color:var(--sky7);border-color:var(--sky4)}'+
   '#pgT12 .t12g{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px;margin:10px 0 16px}'+
   '#pgT12 .t12c{border:1px dashed var(--line);border-radius:12px;padding:14px 16px;background:var(--card)}#pgT12 .t12c b{display:block;font-size:14px;margin-bottom:6px}'+
   '#pgT12 .t12c .sk{height:46px;border-radius:8px;background:linear-gradient(90deg,var(--chip),var(--skybg),var(--chip));background-size:200% 100%;animation:t12s 2.4s linear infinite;margin-top:8px}@keyframes t12s{to{background-position:-200% 0}}'+
   '#pgT12 .t12c small{color:var(--muted);font-size:12px}'+
   '#pgT12 table{width:100%;border-collapse:collapse;font-size:13.5px;margin:6px 0 14px}#pgT12 th,#pgT12 td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left}#pgT12 th{font-size:12px;text-transform:uppercase;color:var(--muted)}'+
   '#pgT12 .ref{display:flex;flex-wrap:wrap;gap:10px;margin:6px 0 14px}#pgT12 .ref div{border:1px solid var(--line);border-radius:10px;padding:8px 12px;background:var(--card);font-size:12.5px;color:var(--muted)}#pgT12 .ref div b{display:block;font-size:16px;color:var(--ink)}'+
   '#pgT12 h3{margin:14px 0 4px;font-size:14px}';
  document.head.appendChild(st);
  var host=$('#pgT11').parentNode, pg=document.createElement('div');pg.id='pgT12';pg.hidden=true;host.insertBefore(pg,$('#pgT11'));
  var nm=function(k){var b=$('#nav2 button[data-k="'+k+'"]');return b?b.textContent.trim():k;};
  var fi=function(n){return Math.round(n).toLocaleString('vi-VN');};
  function ref(k){var r=[];
    try{if(k==='hvt'&&typeof HVT11!=='undefined'){var R=HVT11.rows;r.push(['KH hội viên T11',fi(R.length)],['DS thực hiện T11 (tỷ)',fi(R.reduce(function(s,x){return s+x[5]},0)/1e9)]);}
      if(k==='combo'&&typeof COMBO11!=='undefined')r.push(['Suất combo T11',fi(COMBO11.rows.reduce(function(s,x){return s+x[6]},0))],['Lượt KH–ngày T11',fi(COMBO11.rows.length)]);
      if(k==='tds'&&typeof TDS11!=='undefined')r.push(['Lượt KH × CT T11',fi(TDS11.rows.length)]);
      if(typeof T11_META!=='undefined'&&['ov','so','t11','cat','pc','hs','r360','on7'].indexOf(k)>=0)r.push(['T11 chốt đến',T11_META.last_date],['Ngày làm việc T11',T11_META.mtd_days+'/'+T11_META.days_total]);
    }catch(e){} return r;}
  function render(k){
    var secs=(SEC[k]||[]).slice(1).map(conv), src=[];
    (TAB[k]||['so']).forEach(function(x){if(x==='so')SRC.so.forEach(function(y){src.push(y)});else if(x==='tgt')SRC.tgt.forEach(function(y){src.push(y)});else if(x==='mcp')src.push(SRC.mcp);else src.push(x);});
    var seen={};src=src.filter(function(x){if(seen[x[0]])return false;seen[x[0]]=1;return true;});
    var h='<div class="t12h"><h2>'+nm(k)+' · Tháng 12/2026</h2>'+((typeof MCP12!=='undefined'&&(TAB[k]||[]).indexOf('mcp')>=0)?'<span class="t12chip s">Đã nạp MCP T12 ('+MCP12.meta.asof+') · '+(typeof TG12!=='undefined'&&['ov','so','cat'].indexOf(k)>=0?'đã có SO &amp; Chỉ tiêu · chờ RAW_DATA đơn hàng':'chờ SO / Target')+'</span>':(k==='hvt'&&typeof HVM12!=='undefined')?'<span class="t12chip s">Đã nạp Hội viên Masan T12 · đến '+HVM12.meta.asof+'</span>':(k==='combo'&&typeof COMBO12!=='undefined')?'<span class="t12chip s">Đã nạp Combo T12 · đến '+COMBO12.meta.asof+'</span>':'<span class="t12chip">Chưa có data T12 — khung đã sẵn sàng</span>')+'<span class="t12chip s">Tháng 12: 27 ngày làm việc (trừ Chủ nhật 6·13·20·27)</span></div>';
    var rf=(k==='hvt'&&typeof HVM12!=='undefined')||(k==='combo'&&typeof COMBO12!=='undefined')?[]:ref(k);if(rf.length)h+='<h3>Tham chiếu Tháng 11 (đã chốt)</h3><div class="ref">'+rf.map(function(x){return '<div>'+x[0]+'<b>'+x[1]+'</b></div>';}).join('')+'</div>';
    h+=mcpBlock(k);
    if(!((k==='hvt'&&typeof HVM12!=='undefined')||(k==='combo'&&typeof COMBO12!=='undefined')))h+='<h3>Các mục còn chờ số liệu (giống Tháng 11)</h3><div class="t12g">'+secs.map(function(s,i){return '<div class="t12c"><b>'+s+'</b><small>Chờ số liệu tháng 12</small><div class="sk"></div></div>';}).join('')+'</div>';
    h+='<h3>Nguồn dữ liệu cần nạp</h3><table><thead><tr><th>File</th><th>Dùng cho</th><th>Trạng thái</th></tr></thead><tbody>'+src.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td><td>'+(x[2]==='tg'&&typeof TG12!=='undefined'?'<span class="t12chip s">Đã nạp · '+TG12.meta.asof+'</span>':x[2]==='cb'&&typeof COMBO12!=='undefined'?'<span class="t12chip s">Đã nạp · đến '+COMBO12.meta.asof+'</span>':x[2]==='hv'&&typeof HVM12!=='undefined'?'<span class="t12chip s">Đã nạp · đến '+HVM12.meta.asof+'</span>':x[2]==='ok'&&typeof MCP12!=='undefined'?'<span class="t12chip s">Đã nạp · '+MCP12.meta.asof+'</span>':'<span class="t12chip">Chưa nạp</span>')+'</td></tr>';}).join('')+'</tbody></table>';
    h+='<p style="color:var(--muted);font-size:12.5px">Khi anh gửi file tháng 12 (kèm ngày chốt), em nạp vào đúng các mục trên, đồng bộ tất cả tab và nhãn ngày như T11.</p>';
    pg.innerHTML=h;}
  function hideT12(){if(!window.T12ON)return;window.T12ON=false;pg.hidden=true;}
  window.t12Show=function(k){
    window.T12ON=k; /* v2go trước (đã gọi ở matrix), rồi che trang gốc bằng khung T12 */
    $$('[id^=pg]').forEach(function(e){if(e!==pg&&e.id!=='pgOv_')e.hidden=true;}); render(k); pg.hidden=false;
    var ch=$$('#v3chips .chip').filter(function(e){return /^Tháng \d+ ·/.test(e.textContent)&&!e.children.length})[0];if(ch)ch.textContent='Tháng 12 · chưa có data (khung)';
  };
  var vc=$('#v3chips');if(vc)new MutationObserver(function(){if(!window.T12ON)return;var ch=$$('#v3chips .chip').filter(function(e){return /^Tháng \d+ ·/.test(e.textContent)&&!e.children.length&&!/Tháng 12/.test(e.textContent)})[0];if(ch)ch.textContent='Tháng 12 · chưa có data (khung)';}).observe(vc,{childList:true,subtree:true,characterData:true});
  var g0=window.v2go; window.v2go=function(){if(window.T12ON){window.T12ON=false;pg.hidden=true;}return g0.apply(this,arguments);};
});
})();
