/* THÁNG 12 — khung báo cáo (chưa có data). Các mục và nguồn dữ liệu giống Tháng 11.
   Hiện ở ma trận (cột T12): bấm chấm T12 của 1 tab → hiện khung các mục của tab đó + nguồn file cần nạp.
   Khi có file T12: chạy pipeline như T11 (RAW_DATA SO, Target, Hội viên, Combo, Tăng DS…) rồi thay khung bằng số liệu thật. */
(function(){
var SEC={"ov": ["Tổng quan", "Bảng điểm ASM", "Bức tranh tổng quan — 2 tháng × kênh", "% Đạt activation theo ASM", "Cơ cấu theo nhóm khách hàng", "Active tháng 10 cùng kỳ so với tháng 11 theo ASM", "Active & độ phủ theo ASM → NPP → SS → ĐDKD", "Tách kênh Off Premise vs On Premise — Chỉ tiêu / Thực hiện", "Khoan sâu theo ASM → NPP → SS → ĐDKD — Tháng 11"], "on7": ["Kênh On 7 loại hình", "Tracking kênh On — 7 loại hình trọng tâm", "%ASO / MCP theo loại hình kênh On", "Khoan sâu ASM → NPP → SS → ĐDKD"], "hs": ["Hiệu suất bán hàng", "1. Theo ngày: call plan, PC, hiệu suất", "2. Theo ASM", "3. Khoan sâu ASM → NPP → SS → ĐDKD"], "pc": ["PC & LPPC", "PC bình quân/ngày theo ASM", "LPPC theo ASM", "PC/ngày & LPPC theo ASM → NPP → SS → ĐDKD", "PC & LPPC có / không P.Meat & Bia theo ASM → NPP → SS → ĐDKD"], "nv5": ["Giải pháp T11–12", "1. Mục tiêu tháng 11–12", "2. 7 mục tiêu T11: thực đạt vs mục tiêu và SO thêm", "3. GAP và mức lấp theo ASM", "4. Từng mục tiêu: ASM → NPP → SS", "5. Khả thi 7 mục tiêu theo ASM › SS: phải tăng bao nhiêu và đem về bao nhiêu SO", "6. Phiếu giao việc theo SS (có tên quầy, hội viên, ĐDKD)", "7. Mốc kiểm soát 14/11 · 21/11 · 28/11 · 30/11", "8. Tháng 12: giữ nhịp sau T11"], "t11": ["Tháng 11", "Số liệu Tháng 11 đã có (MTD)", "Tháng 11/2026 — so sánh với Tháng 10 & Tháng 9", "SO bình quân/ngày (tỷ đồng) theo ASM", "Chi tiết theo ASM → NPP → SS", "Tách kênh Off Premise vs On Premise — T11 so với T10"], "so": ["SO & Chỉ tiêu", "Bảng điểm ASM", "SO Tháng 11 so với Tháng 10 cùng kỳ", "SO bình quân/ngày làm việc (tỷ đồng) theo ASM", "Chỉ tiêu & thực hiện từng tháng (T8 → T11)", "Chi tiết ASM → NPP → SS"], "cat": ["Ngành hàng", "SO bình quân/ngày theo ngành hàng", "Chi tiết theo ngành hàng"], "ap": ["Chỉ tiêu AP Quý 4/2026 — E · HE · O", "Chỉ tiêu AP theo ASM → NPP → SS → ĐDKD", "Phân bổ chỉ tiêu Q4 theo tháng · theo ASM"], "spt": ["SP tập trung T11", "Sản phẩm tập trung Tháng 11", "1. Theo chương trình: KH áp dụng, đã mua, đạt ngưỡng, thưởng", "2. Chương trình × ASM › NPP › SS › ĐDKD", "3. SS cần chốt KH gần đạt"], "tb": ["Trưng bày T11", "Trưng bày Tháng 11", "1. Theo ASM › NPP › SS: KH tham gia, hình chụp, thưởng", "2. Theo từng chương trình: số KH tham gia", "3. Chương trình × ASM › NPP › SS › ĐDKD"], "r360": ["Review 360", "SO T11 so với Time gone theo ASM", "Điểm mạnh · Cần cải thiện · Hành động", "Xem chi tiết ở tab gốc", "Xếp hạng 5 ASM"], "hvt": ["Hội viên Masan", "VIP Đại sứ theo nhãn còn thiếu(KH đã đạt NV1 · nhãn dưới 150k)", "KH đạt NV1 chưa NV2 có doanh số lớn nhất(cần bổ sung nhãn)", "Hội viên Masan theo ASM / NPP / SS / ĐDKD(Triệu, sau chiết khấu)"], "combo": ["Combo", "Summary combo theo ASM / NPP / SS / ĐDKD(Triệu)", "Số đơn combo bán mỗi ngày(xanh = có bán, đỏ = chưa bán · tính đến 30/11 · tất cả", "Top 30 KH nhận combo nhiều nhất(tất cả chương trình · đến 30/11/2026)"], "tds": ["Tăng doanh số", "A · GẮN KẾT – TĂNG DOANH SỐChỉ tiêu theo từng KH · 4 chương trình", "Gắn kết theo ASM / NPP / SS / ĐDKD · Tất cả chương trình(Triệu, sau chiết khấu)", "Gắn kết theo chương trình · Toàn Miền(Triệu)"]};
var SRC={
 mcp:['Visit Schedule Report by Distributor – Sales Rep – Customer (MCP T12)','Danh sách quầy MCP, lịch viếng thăm T2–T7, tần suất','ok'],
 so:[['RAW_DATA SO theo tỉnh (Power BI, 5 file)','SO, kênh, ngành hàng, khoan sâu ASM→NPP→SS→ĐDKD','so'],['TARGETACTUAL BY STD SKU – BY SM (bản final)','Chỉ tiêu + SO tháng 12 theo ASM/NPP/SS/ĐDKD × ngành hàng','tg']],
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
  var SM=HVM12.sm,BR=HVM12.meta.brands,M=mc(),mp={};
  if(M)M.R.forEach(function(r){mp[r[4]]=[r[0],r[1],r[2],r[3]];});var R=HVM12.rows.filter(function(r){var m=mp[SM[r[0]][0]];return fSel(m?M.A[m[0]]:'(chưa map ASM)')&&(flt().vip==='all'||flt().vip==='LẺ'||true);});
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
  var D=COMBO12,SR=D.sr,P=D.promos,M=mc(),mp={};
  if(M)M.R.forEach(function(r){mp[r[4]]=[M.A[r[0]],M.P[r[1]],M.S[r[2]].replace(/^[^-]*-/,'')];});
  var loc=function(i){var s=SR[i],m=mp[s[0]];return m?m:[s[2],s[3],s[4]];};var R=D.rows.filter(function(r){var o=flt().oo;return fSel(loc(r[0])[0])&&(o==='all'||(o==='OFF'?r[3]===0:r[3]>0));});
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
  var D=TG12,R=D.rows.filter(function(r){return fSel(D.asm[r[0]])}),N=D.meta.div,M=mc(),ssn={};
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
  if(k==='ov')return h+'<p style="color:var(--muted);font-size:12.5px">Chi tiết SO &amp; chỉ tiêu xem tab SO &amp; Chỉ tiêu / Ngành hàng.</p>';
  var hd='<th '+THL+'>ASM</th>'+N.map(function(x){return '<th '+TH+'>'+x+'</th>'}).join('')+'<th '+TH+'>Tổng</th>';
  var mr=function(nm,o,b){return '<tr'+(b?' style="font-weight:800;background:var(--chip)"':'')+'><td style="text-align:left">'+nm+'</td>'+N.map(function(x,i){return b?'<td '+TH+'>'+pc(o.d[i],o.t[i])+'</td>':tdp(o.d[i],o.t[i],T.t[i]?T.d[i]/T.t[i]:null)}).join('')+(b?'<td '+TH+'>'+pc(o.so,o.tg)+'</td>':tdp(o.so,o.tg,rate))+'</tr>';};
  h+='<h3>%Đạt theo ngành hàng × ASM <small style="font-weight:400;color:var(--muted)">(đỏ = thấp hơn %Đạt Miền cùng ngành)</small></h3>'+tbl(hd,ks.map(function(a){return mr('<b>'+D.asm[a]+'</b>',S(ga[a]));}).join('')+mr('Toàn Miền',T,1));
  h+='<h3>SO &amp; chỉ tiêu theo ngành hàng (Triệu)</h3>'+tbl('<th '+THL+'>Ngành hàng</th><th '+TH+'>Chỉ tiêu</th><th '+TH+'>SO</th><th '+TH+'>%Đạt</th><th '+TH+'>Chênh</th><th '+TH+'>Tỷ trọng SO</th>',N.map(function(x,i){return {i:i,r:T.d[i]/(T.t[i]||1)}}).sort(function(a,b){return T.d[b.i]-T.d[a.i]}).map(function(z){var i=z.i;return '<tr><td style="text-align:left"><b>'+N[i]+'</b></td><td '+TH+'>'+trf(T.t[i])+'</td><td '+TH+'>'+trf(T.d[i])+'</td>'+tdp(T.d[i],T.t[i],rate)+'<td '+TH+'>'+trf(T.d[i]-T.t[i])+'</td><td '+TH+'>'+pc(T.d[i],T.so)+'</td></tr>';}).join(''));
  function lv(rows,i){var K=[function(r){return r[0]},function(r){return ssn[D.ss[r[2]]]||r[1].replace(/^Kho NPP\s*/,'')},function(r){return r[2]},function(r){return r[3]+'|'+r[4]}],g={};rows.forEach(function(r){var key=K[i](r);(g[key]=g[key]||[]).push(r)});
    return Object.keys(g).sort(function(a,b){var x=S(g[a]),y=S(g[b]);return y.so-x.so}).map(function(key){var rs=g[key],o=S(rs),nm=i===0?'<b>'+D.asm[key]+'</b>':i===2?D.ss[key].replace(/^[^-]*-/,''):i===3?rs[0][4]+' <small style="color:var(--muted)">'+rs[0][3]+'</small>':key;
      var p=o.tg?o.so/o.tg:null,row='display:flex;gap:6px;align-items:center;padding:5px 8px 5px '+(8+i*18)+'px;border-bottom:1px solid var(--line);font-size:13px',ln='<span style="flex:1">'+(i<3?'▸ ':'')+nm+'</span><span style="width:84px;text-align:right">'+trf(o.tg)+'</span><span style="width:84px;text-align:right"><b>'+trf(o.so)+'</b></span><span style="width:64px;text-align:right;'+((p!==null&&rate!==null&&p<rate)?'color:#dc2626;font-weight:800':'')+'">'+pc(o.so,o.tg)+'</span>';
      return i===3?'<div style="'+row+'">'+ln+'</div>':'<details><summary style="cursor:pointer;list-style:none;'+row+'">'+ln+'</summary>'+lv(rs,i+1)+'</details>';}).join('');}
  h+='<h3>SO vs Chỉ tiêu theo ASM → NPP → SS → ĐDKD (Triệu · bấm để mở · đỏ = dưới %Đạt Miền)</h3><div style="border:1px solid var(--line);border-radius:10px;overflow:hidden"><div style="display:flex;gap:6px;padding:7px 8px;background:var(--chip);font-size:11.5px;font-weight:800;text-transform:uppercase;color:var(--muted)"><span style="flex:1">ASM → NPP → SS → ĐDKD</span><span style="width:84px;text-align:right">Chỉ tiêu</span><span style="width:84px;text-align:right">SO</span><span style="width:64px;text-align:right">%Đạt</span></div>'+lv(R,0)+'</div>';
  return h+'<p style="color:var(--muted);font-size:12.5px">Nguồn: TARGETACTUAL BY STD SKU – BY SM (Power BI, bộ lọc Retailer, loại Cancelled/Pending, tuyến = 1). SO trong file khớp RAW_DATA đơn hàng đến 29/12 (DS trước chiết khấu).</p>';}
function flt(){var q=function(i){var e=document.getElementById(i);return e?e.value:'all'},b=document.querySelector('.flt button[data-k].on');return {asm:q('fAsm'),vip:q('fVip'),oo:q('fOO'),ex:!!(b&&b.dataset.k==='excl')};}
function fSel(n){var F=flt();return F.asm==='all'||F.asm===n;}
function fNote(){var F=flt(),t=[];if(F.asm!=='all')t.push('ASM '+F.asm);if(F.vip!=='all')t.push('nhóm '+F.vip);if(F.oo!=='all')t.push('kênh '+F.oo);if(F.ex)t.push('không Meat &amp; Bia');return t.length?'<div style="margin:6px 0;padding:6px 10px;border-radius:8px;background:var(--chip);font-size:12.5px"><b>Đang lọc:</b> '+t.join(' · ')+' <small style="color:var(--muted)">(bảng theo ngày, loại hình On, ngành hàng, Chỉ tiêu: chỉ lọc theo ASM; Meat &amp; Bia chỉ áp dụng cho SO/PC/LPPC)</small></div>':'';}
function soc(){
  if(typeof SO12==='undefined')return null;
  var F=flt(),D=SO12,M=mc(),md=D.meta.mtd_days,tot=D.meta.days_total,nA=D.asm.length,vm={all:-1,'LẺ':0,VIP3:1,VIP5:2,VIPSI:3}[F.vip],oi=F.oo==='all'?-1:(F.oo==='ON'?1:0),ox=F.ex?4:0;
  var A=D.asm.map(function(){return {so:0,so0:0,so1:0,aso:[0,0],pc:0,ln:0,sox:0,pcx:0,lnx:0,mcp:[0,0],sr:{}}});
  var smM={},ai={};D.asm.forEach(function(n,i){ai[n]=i});
  if(M)M.R.forEach(function(r){var a=ai[M.A[r[0]]];if(a==null||!fSel(M.A[r[0]]))return;A[a].sr[r[4]]=1;if(oi>=0&&(r[5]?1:0)!==oi)return;if(vm>=0&&r[6]!==vm)return;A[a].mcp[r[5]?1:0]+=r[8];var s=smM[r[4]]||(smM[r[4]]=[0,0]);s[r[5]?1:0]+=r[8];});
  var SMS=D.sm.map(function(s){return {a:s[0],n:s[1],s:s[2],nm:s[3],c:s[4],so:0,aso:0,pc:0,ln:0,pcx:0,lnx:0,sox:0,mcp:smM[s[4]]||[0,0]}});
  D.r.forEach(function(r){var m=SMS[r[0]],a=A[m.a];if(!fSel(D.asm[m.a]))return;if(oi>=0&&r[1]!==oi)return;if(vm>=0&&r[2]!==vm)return;
    var so=r[3+(F.ex?4:0)],aso=r[4+(F.ex?4:0)],pc=r[5+(F.ex?4:0)],ln=r[6+(F.ex?4:0)];
    m.so+=so;m.aso+=aso;m.pc+=pc;m.ln+=ln;m.sox+=r[7];m.pcx+=r[9];m.lnx+=r[10];
    a.so+=so;a.aso[r[1]]+=aso;a.pc+=pc;a.ln+=ln;a.sox+=r[7];a.pcx+=r[9];a.lnx+=r[10];if(r[1])a.so1+=so;else a.so0+=so;});
  var P=D.asm.map(function(){return {so:0,aso:[0,0],pc:0,ln:0}});
  try{if(typeof T11!=='undefined')T11.forEach(function(x){var a=ai[x.asm];if(a==null||!fSel(x.asm))return;var o=P[a],v=x.v||{},pre=F.ex?'x':'a',vs=F.vip==='all'?'':'|'+F.vip;
    var ks=oi<0?['all']:[oi?'ON':'OFF'],g=v[pre+'|'+ks[0]+vs]||{so:0,aso:0,pc:0,lines:0};o.so+=g.so||0;o.pc+=g.pc||0;o.ln+=g.lines||0;
    ['OFF','ON'].forEach(function(k,j){var h=v['a|'+k+vs];if(h&&(oi<0||oi===j))o.aso[j]+=h.aso||0;});});}catch(e){}
  return {D:D,A:A,S:SMS,P:P,md:md,tot:tot,F:F,sel:function(i){return fSel(D.asm[i])},sr:function(a){return Object.keys(A[a].sr).length||1;}};}
function soHead(c){var T={so:0,aso:0,pc:0,ln:0,m0:0,m1:0,a0:0,a1:0,sr:0,so11:0};c.A.forEach(function(a,i){if(!c.sel(i))return;T.so+=a.so;T.aso+=a.aso[0]+a.aso[1];T.pc+=a.pc;T.ln+=a.ln;T.m0+=a.mcp[0];T.m1+=a.mcp[1];T.a0+=a.aso[0];T.a1+=a.aso[1];T.sr+=c.sr(i);T.so11+=c.P[i].so;});return T;}
function pcs(a,b){return b?(a/b*100).toFixed(1).replace('.',',')+'%':'–';}
function d1(x){return (Math.round(x*10)/10).toLocaleString('vi-VN',{minimumFractionDigits:1,maximumFractionDigits:1});}
function d2(x){return x.toLocaleString('vi-VN',{minimumFractionDigits:2,maximumFractionDigits:2});}
function soAsmRows(c,fn){var ks=c.D.asm.map(function(n,i){return i}).filter(function(i){return c.sel(i)}).sort(function(a,b){return c.A[b].so-c.A[a].so});return ks.map(function(i){return fn(i,c.D.asm[i],c.A[i],c.P[i]);}).join('');}
function soOv(c){
  var T=soHead(c),md=c.md,k11=25,b=function(x){return (x/1e9).toFixed(2).replace('.',',')};
  var cards=[['SO MTD đến '+c.D.meta.asof+' (tỷ)',b(T.so),c.md+'/'+c.tot+' ngày làm việc'],['SO bình quân/ngày LV (tỷ)',b(T.so/md),'T11: '+b(T.so11/k11)+' ('+(T.so/md>=T.so11/k11?'+':'')+d1((T.so/md/(T.so11/k11)-1)*100)+'%)'],['Active Off / MCP Off',pcs(T.a0,T.m0),f0(T.a0)+' / '+f0(T.m0)+' quầy · mục tiêu ≥95%'],['Active On / MCP On',pcs(T.a1,T.m1),f0(T.a1)+' / '+f0(T.m1)+' quầy · mục tiêu ≥70%'],['PC bình quân/ngày/ĐDKD',d1(T.pc/md/T.sr),'Tổng PC '+f0(T.pc)+' · mục tiêu 12'],['LPPC (lines/PC)',d2(T.ln/T.pc),'Dòng SKU trên mỗi lượt có đơn']];
  var h='<h3 style="color:var(--sky7)">✓ Sell-out tháng 12 — đã có số liệu RAW_DATA (MTD đến '+c.D.meta.asof+')</h3><div class="ref">'+cards.map(function(x){return '<div>'+x[0]+'<b>'+x[1]+'</b><small>'+x[2]+'</small></div>';}).join('')+'</div>';
  var rows=soAsmRows(c,function(i,n,a,p){var d=a.so/md,d11=p.so/k11;return '<tr><td style="text-align:left"><b>'+n+'</b></td><td '+TH+'>'+b(d11)+'</td><td '+TH+'><b>'+b(d)+'</b></td><td '+TH+'>'+(d>=d11?'+':'')+d1((d/d11-1)*100)+'%</td><td '+TH+'>'+pcs(a.aso[0],a.mcp[0])+'</td><td '+TH+'>'+pcs(a.aso[1],a.mcp[1])+'</td><td '+TH+'>'+d1(a.pc/md/c.sr(i))+'</td><td '+TH+'>'+d2(a.ln/a.pc)+'</td></tr>';});
  h+='<h3>Bảng điểm ASM — SO/ngày, Active, PC, LPPC (T12 MTD vs T11)</h3>'+tbl('<th '+THL+'>ASM</th><th '+TH+'>SO/ngày T11 (tỷ)</th><th '+TH+'>SO/ngày T12 (tỷ)</th><th '+TH+'>Δ%</th><th '+TH+'>Active Off</th><th '+TH+'>Active On</th><th '+TH+'>PC/ngày/ĐDKD</th><th '+TH+'>LPPC</th>',rows+'<tr style="font-weight:800;background:var(--chip)"><td style="text-align:left">Toàn Miền</td><td '+TH+'>'+b(T.so11/k11)+'</td><td '+TH+'>'+b(T.so/md)+'</td><td '+TH+'>'+(T.so/md>=T.so11/k11?'+':'')+d1((T.so/md/(T.so11/k11)-1)*100)+'%</td><td '+TH+'>'+pcs(T.a0,T.m0)+'</td><td '+TH+'>'+pcs(T.a1,T.m1)+'</td><td '+TH+'>'+d1(T.pc/md/T.sr)+'</td><td '+TH+'>'+d2(T.ln/T.pc)+'</td></tr>');
  return h;}
function soTree(c,mode){
  var S=c.S,md=c.md,K=[function(s){return s.a},function(s){return s.n},function(s){return s.s},function(s){return s.c}];
  function ag(rows){var o={so:0,aso:0,pc:0,ln:0,pcx:0,lnx:0,sox:0,m0:0,m1:0,n:rows.length};rows.forEach(function(s){o.so+=s.so;o.aso+=s.aso;o.pc+=s.pc;o.ln+=s.ln;o.pcx+=s.pcx;o.lnx+=s.lnx;o.sox+=s.sox;o.m0+=s.mcp[0];o.m1+=s.mcp[1];});return o;}
  function cols(o){if(mode==='pc'){var sr=o.n;return [trf(o.so),f0(o.pc),d1(o.pc/md/sr),d2(o.ln/o.pc||0),d2(o.lnx/o.pcx||0)];}return [trf(o.so),f0(o.aso),f0(o.m0+o.m1),pcs(o.aso,o.m0+o.m1),f0(o.pc)];}
  var heads=mode==='pc'?['SO (tr)','PC','PC/ngày/ĐDKD','LPPC','LPPC ko Meat&Bia']:['SO (tr)','ASO','MCP','%Active','PC'];
  function lv(rows,i){var g={};rows.forEach(function(s){var k=K[i](s);(g[k]=g[k]||[]).push(s)});
    return Object.keys(g).sort(function(a,b){return ag(g[b]).so-ag(g[a]).so}).map(function(k){var rs=g[k],o=ag(rs),nm=i===0?'<b>'+c.D.asm[k]+'</b>':i===1?c.D.npp[k]:i===2?c.D.ss[k].replace(/^[^-]*-/,''):rs[0].nm+' <small style="color:var(--muted)">'+rs[0].c+'</small>';
      var row='display:flex;gap:6px;align-items:center;padding:5px 8px 5px '+(8+i*18)+'px;border-bottom:1px solid var(--line);font-size:13px',ln='<span style="flex:1">'+(i<3?'▸ ':'')+nm+'</span>'+cols(o).map(function(x){return '<span style="width:84px;text-align:right">'+x+'</span>'}).join('');
      return i===3?'<div style="'+row+'">'+ln+'</div>':'<details><summary style="cursor:pointer;list-style:none;'+row+'">'+ln+'</summary>'+lv(rs,i+1)+'</details>';}).join('');}
  return '<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden"><div style="display:flex;gap:6px;padding:7px 8px;background:var(--chip);font-size:11.5px;font-weight:800;text-transform:uppercase;color:var(--muted)"><span style="flex:1">ASM → NPP → SS → ĐDKD</span>'+heads.map(function(x){return '<span style="width:84px;text-align:right">'+x+'</span>'}).join('')+'</div>'+lv(S.filter(function(s){return s.so>0||s.mcp[0]+s.mcp[1]>0}),0)+'</div>';}
function trf(x){return f0(x/1e6);}
function soSo(c){
  var md=c.md,D=c.D,b=function(x){return (x/1e9).toFixed(2).replace('.',',')};
  var days=[];for(var d=1;d<=D.meta.asof_day;d++)days.push(d);
  var G={};D.day.forEach(function(r){G[r[0]+'|'+r[1]]=r[2]});
  var h='<h3>SO theo ngày × ASM (tỷ)</h3>'+tbl('<th '+THL+'>ASM</th>'+days.map(function(d){return '<th '+TH+'>'+d+'</th>'}).join('')+'<th '+TH+'>Tổng</th>',D.asm.map(function(n,a){if(!c.sel(a))return '';return '<tr><td style="text-align:left"><b>'+n+'</b></td>'+days.map(function(d){var v=G[a+'|'+d]||0;return '<td '+TH+(new Date(Date.UTC(2026,11,d)).getUTCDay()===0?' style="color:#94a3b8"':'')+'>'+(v?(v/1e9).toFixed(2).replace('.',','):'–')+'</td>'}).join('')+'<td '+TH+'><b>'+b(c.A[a].so)+'</b></td></tr>';}).join(''));
  var rows=soAsmRows(c,function(i,n,a,p){var d=a.so/md,d11=p.so/25;return '<tr><td style="text-align:left"><b>'+n+'</b></td><td '+TH+'>'+b(d11)+'</td><td '+TH+'><b>'+b(d)+'</b></td><td '+TH+'>'+(d>=d11?'+':'')+d1((d/d11-1)*100)+'%</td><td '+TH+'>'+b(a.so0/md)+'</td><td '+TH+'>'+b(a.so1/md)+'</td></tr>';});
  return h+'<h3>SO bình quân/ngày làm việc (tỷ) theo ASM — '+md+' ngày LV, T11 cùng 25 ngày</h3>'+tbl('<th '+THL+'>ASM</th><th '+TH+'>T11</th><th '+TH+'>T12 MTD</th><th '+TH+'>Δ%</th><th '+TH+'>Off T12</th><th '+TH+'>On T12</th>',rows)+'<h3>Chi tiết ASM → NPP → SS → ĐDKD</h3>'+soTree(c,'so');}
function soPc(c){
  var md=c.md,rows=soAsmRows(c,function(i,n,a,p){var s=c.sr(i);return '<tr><td style="text-align:left"><b>'+n+'</b></td><td '+TH+'>'+d1(p.pc/25/s)+'</td><td '+TH+'><b>'+d1(a.pc/md/s)+'</b></td><td '+TH+'>'+d2(p.ln/p.pc)+'</td><td '+TH+'><b>'+d2(a.ln/a.pc)+'</b></td><td '+TH+'>'+d2(a.lnx/a.pcx)+'</td><td '+TH+'>'+d1(a.pcx/md/s)+'</td></tr>';});
  return '<h3>PC bình quân/ngày/ĐDKD & LPPC theo ASM (mục tiêu PC 12 · LPPC 5,3 ko Meat&Bia / 6,5 có)</h3>'+tbl('<th '+THL+'>ASM</th><th '+TH+'>PC/ngày T11</th><th '+TH+'>PC/ngày T12</th><th '+TH+'>LPPC T11</th><th '+TH+'>LPPC T12 (có Meat&Bia)</th><th '+TH+'>LPPC T12 (ko Meat&Bia)</th><th '+TH+'>PC/ngày ko Meat&Bia</th>',rows)+'<h3>PC/ngày & LPPC theo ASM → NPP → SS → ĐDKD</h3>'+soTree(c,'pc');}
function soHs(c){
  var D=c.D,M=mc(),md=c.md,days=[];for(var d=1;d<=D.meta.asof_day;d++)if(new Date(Date.UTC(2026,11,d)).getUTCDay()!==0)days.push(d);
  var cp=days.map(function(d){var s=0;M.R.forEach(function(r){if(fSel(M.A[r[0]]))s+=cpDay(r,2026,12,d,false)});return s;});
  var pcd=days.map(function(d){var s=0;D.day.forEach(function(r){if(r[1]===d&&c.sel(r[0]))s+=r[3]});return s;}),sod=days.map(function(d){var s=0;D.day.forEach(function(r){if(r[1]===d&&c.sel(r[0]))s+=r[2]});return s;});
  var tc=cp.reduce(function(a,b){return a+b},0),tp=pcd.reduce(function(a,b){return a+b},0);
  var h='<h3>1. Theo ngày: call plan, PC, hiệu suất (toàn Miền · ngày làm việc)</h3>'+tbl('<th '+THL+'>Chỉ số</th>'+days.map(function(d){return '<th '+TH+'>'+d+'/12</th>'}).join('')+'<th '+TH+'>Tổng/BQ</th>','<tr><td style="text-align:left">Call plan (lượt)</td>'+cp.map(function(x){return '<td '+TH+'>'+f0(x)+'</td>'}).join('')+'<td '+TH+'><b>'+f0(tc)+'</b></td></tr><tr><td style="text-align:left">PC (KH có đơn)</td>'+pcd.map(function(x){return '<td '+TH+'>'+f0(x)+'</td>'}).join('')+'<td '+TH+'><b>'+f0(tp)+'</b></td></tr><tr><td style="text-align:left">Hiệu suất PC / call plan</td>'+pcd.map(function(x,i){return '<td '+TH+'>'+pcs(x,cp[i])+'</td>'}).join('')+'<td '+TH+'><b>'+pcs(tp,tc)+'</b></td></tr><tr><td style="text-align:left">SO (tỷ)</td>'+sod.map(function(x){return '<td '+TH+'>'+(x/1e9).toFixed(1).replace('.',',')+'</td>'}).join('')+'<td '+TH+'><b>'+(sod.reduce(function(a,b){return a+b},0)/1e9).toFixed(1).replace('.',',')+'</b></td></tr>');
  var rows=soAsmRows(c,function(i,n,a){var s=c.sr(i),cpa=0;M.R.forEach(function(r){if(M.A[r[0]]===n)days.forEach(function(d){cpa+=cpDay(r,2026,12,d,false)})});var pca=0;D.day.forEach(function(r){if(r[0]===i&&new Date(Date.UTC(2026,11,r[1])).getUTCDay()!==0)pca+=r[3]});return '<tr><td style="text-align:left"><b>'+n+'</b></td><td '+TH+'>'+f0(cpa)+'</td><td '+TH+'>'+f0(pca)+'</td><td '+TH+'><b>'+pcs(pca,cpa)+'</b></td><td '+TH+'>'+d1(pca/days.length/s)+'</td><td '+TH+'>'+d2(a.so/(a.pc||1)/1e6)+'</td></tr>';});
  return h+'<h3>2. Theo ASM</h3>'+tbl('<th '+THL+'>ASM</th><th '+TH+'>Call plan</th><th '+TH+'>PC (ngày LV)</th><th '+TH+'>Hiệu suất</th><th '+TH+'>PC/ngày/ĐDKD</th><th '+TH+'>SO/PC (tr)</th>',rows)+'<p style="color:var(--muted);font-size:12.5px">PC ở đây = KH duy nhất có đơn mỗi ngày theo ASM; Call plan tính theo MCP T12 (tuần chẵn/lẻ).</p>'+'<h3>3. Khoan sâu ASM → NPP → SS → ĐDKD</h3>'+soTree(c,'pc');}
function soOn7(c){
  var D=c.D,T=D.meta.types,on=[0,1,2,3,4,5,6,7],M=mc(),mq={};
  M.R.forEach(function(r){if(!r[5])return;var a=D.asm.indexOf(M.A[r[0]]);if(a<0)return;var k=a+'|'+r[7];mq[k]=(mq[k]||0)+r[8];});
  var ty={};D.ty.forEach(function(r){if(r[1]>7)return;var a=D.sm[r[0]][0],k=a+'|'+r[1];if(!c.sel(a))return;ty[k]=(ty[k]||0)+r[3];});
  var tot=T.slice(0,8).map(function(){return [0,0]}),rows=D.asm.map(function(n,a){if(!c.sel(a))return '';var cells=on.map(function(t){var q=mq[a+'|'+t]||0,s=ty[a+'|'+t]||0;tot[t][0]+=s;tot[t][1]+=q;return '<td '+TH+'>'+f0(s)+' <small style="color:var(--muted)">/'+f0(q)+' · '+pcs(s,q)+'</small></td>'}).join('');return '<tr><td style="text-align:left"><b>'+n+'</b></td>'+cells+'</tr>';}).join('');
  rows+='<tr style="font-weight:800;background:var(--chip)"><td style="text-align:left">Toàn Miền</td>'+tot.map(function(x){return '<td '+TH+'>'+f0(x[0])+' <small>/'+f0(x[1])+' · '+pcs(x[0],x[1])+'</small></td>'}).join('')+'</tr>';
  return '<h3>%ASO / MCP kênh On theo loại hình — T12 MTD đến '+D.meta.asof+' (ASO / MCP · %)</h3>'+tbl('<th '+THL+'>ASM</th>'+T.slice(0,8).map(function(x){return '<th '+TH+'>'+x+'</th>'}).join(''),rows)+'<p style="color:var(--muted);font-size:12.5px">ASO = số quầy On có đơn trong tháng; MCP theo file Visit Schedule 10/12. 7 loại hình trọng tâm: Canteen, Giải trí, Máy bán hàng tự động, Quán nước, Quốc lộ, Thể thao, Vận chuyển hành khách.</p>';}
function soCat(c){
  var D=c.D,N=D.meta.div,NM=['Gia vị','Mì','Cafe','Nutrition','Bev','Meat','HPC','Bia'],DIVORD=[0,1,2,3,4,5,6,7];
  var G={};D.da.forEach(function(r){G[r[0]+'|'+r[1]]=r[2]});
  var rows=D.asm.map(function(n,a){if(!c.sel(a))return '';return '<tr><td style="text-align:left"><b>'+n+'</b></td>'+DIVORD.map(function(i){return '<td '+TH+'>'+f0(G[a+'|'+i]||0)+'</td>'}).join('')+'<td '+TH+'>'+f0(D.ua[a])+'</td></tr>';}).join('');
  var mdn=c.md,sm=NM.map(function(){return 0});D.dv.forEach(function(r){if(c.sel(D.sm[r[0]][0]))sm[r[1]]+=r[2]});
  return '<h3>SO bình quân/ngày LV theo ngành hàng (tỷ · '+mdn+' ngày)</h3>'+tbl(NM.map(function(x){return '<th '+TH+'>'+x+'</th>'}).join(''),'<tr>'+sm.map(function(x){return '<td '+TH+'>'+(x/mdn/1e9).toFixed(3).replace('.',',')+'</td>'}).join('')+'</tr>')+'<h3>KH có mua (ASO) theo ngành hàng × ASM</h3>'+tbl('<th '+THL+'>ASM</th>'+NM.map(function(x){return '<th '+TH+'>'+x+'</th>'}).join('')+'<th '+TH+'>Tổng KH</th>',rows);}
function soR360(c){
  var md=c.md,b=function(x){return (x/1e9).toFixed(2).replace('.',',')},sc=c.D.asm.map(function(n,i){if(!c.sel(i))return null;var a=c.A[i],p=c.P[i];return {n:n,g:(a.so/md)/(p.so/25)-1,a0:a.aso[0]/(a.mcp[0]||1),a1:a.aso[1]/(a.mcp[1]||1),pc:a.pc/md/c.sr(i),so:a.so};}).filter(Boolean);
  var sTG=(typeof TG12!=='undefined')?TG12.asm.map(function(n){var s=0,t=0;TG12.rows.forEach(function(r){if(TG12.asm[r[0]]!==n)return;for(var i=0;i<8;i++){s+=r[5+i];t+=r[13+i];}});return t?s/t:null;}):[];
  sc.forEach(function(x){var j=(typeof TG12!=='undefined')?TG12.asm.indexOf(x.n):-1;x.ct=j>=0?sTG[j]:null;});
  sc.sort(function(a,b){return (b.ct||0)-(a.ct||0)});var medal=['#d4a017','#9ca3af','#b45309'];
  return '<h3>Xếp hạng 5 ASM (theo %Đạt chỉ tiêu SO, T12 MTD '+c.D.meta.asof+')</h3>'+tbl('<th '+TH+'>Hạng</th><th '+THL+'>ASM</th><th '+TH+'>%Đạt CT</th><th '+TH+'>SO/ngày vs T11</th><th '+TH+'>Active Off</th><th '+TH+'>Active On</th><th '+TH+'>PC/ngày/ĐDKD</th>',sc.map(function(x,i){return '<tr><td '+TH+'><b style="color:'+(i<3?medal[i]:'#64748b')+'">'+(i+1)+'</b></td><td style="text-align:left"><b>'+x.n+'</b></td><td '+TH+'>'+(x.ct!=null?pcs(x.ct,1):'–')+'</td><td '+TH+'>'+(x.g>=0?'+':'')+d1(x.g*100)+'%</td><td '+TH+(x.a0<.95?' style="color:#dc2626"':'')+'>'+pcs(x.a0,1)+'</td><td '+TH+(x.a1<.7?' style="color:#dc2626"':'')+'>'+pcs(x.a1,1)+'</td><td '+TH+(x.pc<12?' style="color:#dc2626"':'')+'>'+d1(x.pc)+'</td></tr>';}).join(''))+'<p style="color:var(--muted);font-size:12.5px">Đỏ = chưa đạt mục tiêu Q4 (Active Off ≥95%, Active On ≥70%, PC/ngày/ĐDKD ≥12).</p>';}
function soBlock(k){var c=soc();if(!c)return '';
  var f={ov:function(){return soOv(c)},t11:function(){return soOv(c)},so:function(){return soSo(c)},pc:function(){return soPc(c)},hs:function(){return soHs(c)},on7:function(){return soOn7(c)},cat:function(){return soCat(c)},r360:function(){return soR360(c)}}[k];
  var note='<p style="color:var(--muted);font-size:12.5px">Nguồn RAW_DATA đơn hàng T12 (5 tỉnh, '+f0(c.D.meta.rows)+' dòng, đến '+c.D.meta.asof+'). SO = DS trước chiết khấu (khớp Sale_out file TARGETACTUAL). ASO = quầy có đơn; PC = quầy×ngày có đơn; LPPC = dòng SKU/PC. MCP lấy file 10/12.</p>';
  try{return f?fNote()+f()+note:'';}catch(e){console.error(e);return '';}}
function chipTxt(k){var a=typeof SO12!=='undefined'?SO12.meta.asof:'';if(typeof SO12!=='undefined'&&['ov','so','cat'].indexOf(k)>=0)return 'đã có SO RAW_DATA đến '+a+' &amp; Chỉ tiêu';if(typeof SO12!=='undefined'&&['pc','hs','on7','t11','r360'].indexOf(k)>=0)return 'đã có SO RAW_DATA đến '+a;return 'chờ SO / Target';}
window.T12H={f0:f0,mc:mc,cpDay:cpDay,flt:flt,fSel:fSel,fNote:fNote};
function mcpBlock(k){if(k==='hvt'||k==='combo'){try{return k==='hvt'?hvBlock():cbBlock();}catch(e){console.error(e);return '';}}if(k==='so'||k==='cat'){try{return (typeof SO12!=='undefined'?soBlock(k):'')+tgBlock(k);}catch(e){console.error(e);return '';}}var M=mc();if(!M)return '';try{var sb=typeof SO12!=='undefined'?soBlock(k):'';return k==='ov'?sb+tgBlock('ov')+mcpOv(M):k==='on7'?sb+mcpOn7(M):k==='hs'?sb+mcpHs(M):(k==='pc'||k==='t11'||k==='r360')?sb:'';}catch(e){console.error(e);return '';}}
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
    var h='<div class="t12h"><h2>'+nm(k)+' · Tháng 12/2026</h2>'+((typeof MCP12!=='undefined'&&(TAB[k]||[]).indexOf('mcp')>=0)?'<span class="t12chip s">Đã nạp MCP T12 ('+MCP12.meta.asof+') · '+chipTxt(k)+'</span>':(k==='hvt'&&typeof HVM12!=='undefined')?'<span class="t12chip s">Đã nạp Hội viên Masan T12 · đến '+HVM12.meta.asof+'</span>':(k==='combo'&&typeof COMBO12!=='undefined')?'<span class="t12chip s">Đã nạp Combo T12 · đến '+COMBO12.meta.asof+'</span>':'<span class="t12chip">Chưa có data T12 — khung đã sẵn sàng</span>')+'<span class="t12chip s">Tháng 12: 27 ngày làm việc (trừ Chủ nhật 6·13·20·27)</span></div>';
    var X=window.T12X&&window.T12X.ok(k);
    var rf=X||(k==='ov'&&window.T12OV)||(k==='hvt'&&typeof HVM12!=='undefined')||(k==='combo'&&typeof COMBO12!=='undefined')?[]:ref(k);if(rf.length)h+='<h3>Tham chiếu Tháng 11 (đã chốt)</h3><div class="ref">'+rf.map(function(x){return '<div>'+x[0]+'<b>'+x[1]+'</b></div>';}).join('')+'</div>';
    h+=(k==='ov'&&window.T12OV)?window.T12OV.html():mcpBlock(k);if(X)h+='<h2 style="margin-top:22px;color:var(--sky7,#0369a1)">Khoan sâu theo ASM → NPP → SS → ĐDKD</h2>'+window.T12X.html(k);
    if(!(X||(k==='hvt'&&typeof HVM12!=='undefined')||(k==='combo'&&typeof COMBO12!=='undefined')))h+='<h3>Các mục còn chờ số liệu (giống Tháng 11)</h3><div class="t12g">'+secs.map(function(s,i){return '<div class="t12c"><b>'+s+'</b><small>Chờ số liệu tháng 12</small><div class="sk"></div></div>';}).join('')+'</div>';
    h+='<details style="margin-top:16px"><summary style="cursor:pointer;font-weight:700;color:var(--muted)">Nguồn dữ liệu T12 (đã nạp / còn chờ)</summary><table><thead><tr><th>File</th><th>Dùng cho</th><th>Trạng thái</th></tr></thead><tbody>'+src.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td><td>'+(x[2]==='so'&&typeof SO12!=='undefined'?'<span class="t12chip s">Đã nạp · đến '+SO12.meta.asof+'</span>':x[2]==='tg'&&typeof TG12!=='undefined'?'<span class="t12chip s">Đã nạp · '+TG12.meta.asof+'</span>':x[2]==='cb'&&typeof COMBO12!=='undefined'?'<span class="t12chip s">Đã nạp · đến '+COMBO12.meta.asof+'</span>':x[2]==='hv'&&typeof HVM12!=='undefined'?'<span class="t12chip s">Đã nạp · đến '+HVM12.meta.asof+'</span>':x[2]==='ok'&&typeof MCP12!=='undefined'?'<span class="t12chip s">Đã nạp · '+MCP12.meta.asof+'</span>':'<span class="t12chip">Chưa nạp</span>')+'</td></tr>';}).join('')+'</tbody></table></details>';
    h+='<p style="color:var(--muted);font-size:12.5px">Khi anh gửi file tháng 12 (kèm ngày chốt), em nạp vào đúng các mục trên, đồng bộ tất cả tab và nhãn ngày như T11.</p>';
    pg.innerHTML=h;if(X)window.T12X.bind(pg,k);}
  window.t12Render=render;
  /* banner Time gone + bộ lọc: đồng bộ với T12 */
  var TGB=null;
  function banner(on){var el=document.querySelector('.tg');if(!el)return;var tv=el.querySelector('.tv'),tl=el.querySelectorAll('.tl'),ring=el.querySelectorAll('circle')[1];if(!tv||tl.length<2)return;
    if(!TGB)TGB={tv:tv.textContent,a:tl[0].innerHTML,b:tl[1].innerHTML,off:ring&&ring.getAttribute('stroke-dashoffset'),title:el.title};
    if(on&&typeof SO12!=='undefined'){var md=SO12.meta.mtd_days,t=SO12.meta.days_total;tv.textContent=(md/t*100).toFixed(1).replace('.',',')+'%';tl[0].innerHTML='Time gone T12 · '+md+'/'+t+' ngày làm việc';tl[1].innerHTML='Dữ liệu T12: SO <b>'+SO12.meta.asof+'</b> · Hội viên <b>'+(typeof HVM12!=='undefined'?HVM12.meta.asof:'–')+'</b> · Combo <b>'+(typeof COMBO12!=='undefined'?COMBO12.meta.asof:'–')+'</b> · MCP <b>'+MCP12.meta.asof+'</b>';if(ring)ring.setAttribute('stroke-dashoffset',(150.8*(1-md/t)).toFixed(1));el.title='Time gone tháng 12 = '+md+' ngày làm việc (T2–T7) đã qua ÷ '+t;}
    else{tv.textContent=TGB.tv;tl[0].innerHTML=TGB.a;tl[1].innerHTML=TGB.b;if(ring&&TGB.off!=null)ring.setAttribute('stroke-dashoffset',TGB.off);el.title=TGB.title;}}
  var MB={'7':[27,'31/7'],'8':[26,'31/8'],'9':[24,'30/9'],'10':[27,'31/10']};
  function bannerM(m){var el=document.querySelector('.tg');if(!el)return;banner(false);var d=MB[m];if(!d)return;var tv=el.querySelector('.tv'),tl=el.querySelectorAll('.tl'),ring=el.querySelectorAll('circle')[1];
    tv.textContent='100,0%';tl[0].innerHTML='Time gone T'+m+' · '+d[0]+'/'+d[0]+' ngày làm việc (đủ tháng)';tl[1].innerHTML='Dữ liệu T'+m+': SO <b>'+d[1]+'</b>';if(ring)ring.setAttribute('stroke-dashoffset','0');el.title='Tháng '+m+' đã khép: '+d[0]+' ngày làm việc';}
  function syncBanner(){setTimeout(function(){try{if(window.T12ON){banner(true);return;}var only11=['pgNv','pgApq','pgT11','pgHs','pgTb','pgSpt','pgHvt','pgCombo','pgTds'].some(function(i){var e=document.getElementById(i);return e&&!e.hidden&&e.offsetParent});var m=String(F.month),sh=window.T11SHIFT&&window.T11SHIFT.on;if(sh)only11=true;if(!only11&&MB[m])bannerM(m);else banner(false);}catch(e){}},380);}
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#mxp .c,#mxm button,#mxm .pill,#pageTabs button,.mpill,[data-m]'))syncBanner();},true);
  window.t12Banner=banner;
  function refilter(){setTimeout(function(){if(window.T12ON&&window.t12Render)window.t12Render(window.T12ON);},30);}
  ['fAsm','fVip','fOO'].forEach(function(i){var e=document.getElementById(i);if(e)e.addEventListener('change',refilter);});
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.flt button[data-k],#reset');if(b){if(b.id==='reset'){setTimeout(refilter,60);}else refilter();}});

  function hideT12(){if(!window.T12ON)return;window.T12ON=false;pg.hidden=true;banner(false);}
  window.t12Show=function(k){
    window.T12ON=k; /* v2go trước (đã gọi ở matrix), rồi che trang gốc bằng khung T12 */
    $$('[id^=pg]').forEach(function(e){if(e!==pg&&e.id!=='pgOv_')e.hidden=true;}); render(k); pg.hidden=false; banner(true);
    var ch=$$('#v3chips .chip').filter(function(e){return /^Tháng \d+ ·/.test(e.textContent)&&!e.children.length})[0];if(ch)ch.textContent='Tháng 12 · SO đến '+(typeof SO12!=='undefined'?SO12.meta.asof:'–');
  };
  var vc=$('#v3chips');if(vc)new MutationObserver(function(){if(!window.T12ON)return;var ch=$$('#v3chips .chip').filter(function(e){return /^Tháng \d+ ·/.test(e.textContent)&&!e.children.length&&!/Tháng 12/.test(e.textContent)})[0];if(ch)ch.textContent='Tháng 12 · chưa có data (khung)';}).observe(vc,{childList:true,subtree:true,characterData:true});
  var g0=window.v2go; window.v2go=function(){if(window.T12ON){window.T12ON=false;pg.hidden=true;banner(false);}return g0.apply(this,arguments);};
});
})();
