/* THÁNG 12 — khung báo cáo (chưa có data). Các mục và nguồn dữ liệu giống Tháng 11.
   Hiện ở ma trận (cột T12): bấm chấm T12 của 1 tab → hiện khung các mục của tab đó + nguồn file cần nạp.
   Khi có file T12: chạy pipeline như T11 (RAW_DATA SO, Target, Hội viên, Combo, Tăng DS…) rồi thay khung bằng số liệu thật. */
(function(){
var SEC={"ov": ["Tổng quan", "Bảng điểm ASM", "Bức tranh tổng quan — 2 tháng × kênh", "% Đạt activation theo ASM", "Cơ cấu theo nhóm khách hàng", "Active tháng 10 cùng kỳ so với tháng 11 theo ASM", "Active & độ phủ theo ASM → NPP → SS → ĐDKD", "Tách kênh Off Premise vs On Premise — Chỉ tiêu / Thực hiện", "Khoan sâu theo ASM → NPP → SS → ĐDKD — Tháng 11"], "on7": ["Kênh On 7 loại hình", "Tracking kênh On — 7 loại hình trọng tâm", "%ASO / MCP theo loại hình kênh On", "Khoan sâu ASM → NPP → SS → ĐDKD"], "hs": ["Hiệu suất bán hàng", "1. Theo ngày: call plan, PC, hiệu suất", "2. Theo ASM", "3. Khoan sâu ASM → NPP → SS → ĐDKD"], "pc": ["PC & LPPC", "PC bình quân/ngày theo ASM", "LPPC theo ASM", "PC/ngày & LPPC theo ASM → NPP → SS → ĐDKD", "PC & LPPC có / không P.Meat & Bia theo ASM → NPP → SS → ĐDKD"], "nv5": ["Giải pháp T11–12", "1. Mục tiêu tháng 11–12", "2. 7 mục tiêu T11: thực đạt vs mục tiêu và SO thêm", "3. GAP và mức lấp theo ASM", "4. Từng mục tiêu: ASM → NPP → SS", "5. Khả thi 7 mục tiêu theo ASM › SS: phải tăng bao nhiêu và đem về bao nhiêu SO", "6. Phiếu giao việc theo SS (có tên quầy, hội viên, ĐDKD)", "7. Mốc kiểm soát 14/11 · 21/11 · 28/11 · 30/11", "8. Tháng 12: giữ nhịp sau T11"], "t11": ["Tháng 11", "Số liệu Tháng 11 đã có (MTD)", "Tháng 11/2026 — so sánh với Tháng 10 & Tháng 9", "SO bình quân/ngày (tỷ đồng) theo ASM", "Chi tiết theo ASM → NPP → SS", "Tách kênh Off Premise vs On Premise — T11 so với T10"], "so": ["SO & Chỉ tiêu", "Bảng điểm ASM", "SO Tháng 11 so với Tháng 10 cùng kỳ", "SO bình quân/ngày làm việc (tỷ đồng) theo ASM", "Chỉ tiêu & thực hiện từng tháng (T8 → T11)", "Chi tiết ASM → NPP → SS"], "cat": ["Ngành hàng", "SO bình quân/ngày theo ngành hàng", "Chi tiết theo ngành hàng"], "ap": ["Chỉ tiêu AP Quý 4/2026 — E · HE · O", "Chỉ tiêu AP theo ASM → NPP → SS → ĐDKD", "Phân bổ chỉ tiêu Q4 theo tháng · theo ASM"], "spt": ["SP tập trung T11", "Sản phẩm tập trung Tháng 11", "1. Theo chương trình: KH áp dụng, đã mua, đạt ngưỡng, thưởng", "2. Chương trình × ASM › NPP › SS › ĐDKD", "3. SS cần chốt KH gần đạt"], "tb": ["Trưng bày T11", "Trưng bày Tháng 11", "1. Theo ASM › NPP › SS: KH tham gia, hình chụp, thưởng", "2. Theo từng chương trình: số KH tham gia", "3. Chương trình × ASM › NPP › SS › ĐDKD"], "r360": ["Review 360", "SO T11 so với Time gone theo ASM", "Điểm mạnh · Cần cải thiện · Hành động", "Xem chi tiết ở tab gốc", "Xếp hạng 5 ASM"], "hvt": ["Hội viên Masan", "VIP Đại sứ theo nhãn còn thiếu(KH đã đạt NV1 · nhãn dưới 150k)", "KH đạt NV1 chưa NV2 có doanh số lớn nhất(cần bổ sung nhãn)", "Hội viên Masan theo ASM / NPP / SS / ĐDKD(Triệu, sau chiết khấu)"], "combo": ["Combo", "Summary combo theo ASM / NPP / SS / ĐDKD(Triệu)", "Số đơn combo bán mỗi ngày(xanh = có bán, đỏ = chưa bán · tính đến 30/11 · tất cả", "Top 30 KH nhận combo nhiều nhất(tất cả chương trình · đến 30/11/2026)"], "tds": ["Tăng doanh số", "A · GẮN KẾT – TĂNG DOANH SỐChỉ tiêu theo từng KH · 4 chương trình", "Gắn kết theo ASM / NPP / SS / ĐDKD · Tất cả chương trình(Triệu, sau chiết khấu)", "Gắn kết theo chương trình · Toàn Miền(Triệu)"]};
var SRC={
 so:[['RAW_DATA SO theo tỉnh (Power BI, 5 file)','SO, kênh, ngành hàng, khoan sâu ASM→NPP→SS→ĐDKD'],['TARGETACTUAL BY STD SKU – BY SM (bản final)','Chỉ tiêu tháng 12 theo ASM/NPP/SS']],
 tgt:[['TARGETACTUAL BY STD SKU – BY SM (bản final)','Chỉ tiêu tháng 12']]
};
var TAB={
 ov:['so','tgt'],on7:['so'],hs:['so',['Visit Schedule Report by Distributor – Sales Rep – Customer','Call plan / lịch viếng thăm']],pc:['so'],
 nv5:['so','tgt',['Hội viên Masan · Combo · Tăng DS · SP tập trung · Trưng bày T12','7 mục tiêu và GAP lấy từ các nguồn này']],
 t11:['so','tgt'],so:['so','tgt'],cat:['so'],r360:['so','tgt'],
 ap:[['Chỉ tiêu AP Quý 4 (E · HE · O) — đã có chỉ tiêu tháng 12','Thực hiện T12 lấy từ RAW_DATA SO'],'so'],
 spt:[['File chương trình Sản phẩm tập trung T12','KH áp dụng, ngưỡng, thưởng'],'so'],
 tb:[['File chương trình Trưng bày T12','KH tham gia, hình chụp, thưởng'],'so'],
 hvt:[['Hội viên Masan — file Power BI tổng hợp theo KH (PERFORMANCE / data hội viên)','Chỉ tiêu nền, DS thực hiện, NV1/NV2, thưởng']],
 combo:[['PROMOTION – OUTLET DETAIL (Combo)','Đơn combo theo KH × ngày × chương trình']],
 tds:[['Data Tăng doanh số (SM UID · Detail Scheme · Chỉ tiêu doanh số)','4 chương trình: Mì, Chanté, Cà phê, Bia']]
};
function conv(s){ /* tên mục của T11 → T12 (tháng so sánh lùi 1) */
  return s.replace(/Tháng (\d+)|T(\d+)(?!\d)/g,function(m,a,b){var n=+(a||b);if(n<9||n>11)return m;return a?'Tháng '+(n+1):'T'+(n+1);})
          .replace(/\s*(·|—)?\s*(tính )?đến \d+\/\d+(\/\d+)?/g,'').replace(/\(?(xanh|đỏ) = [^)]*\)?/g,'').replace(/Mốc kiểm soát [\d\/ ·]+/,'Mốc kiểm soát tháng 12').trim();}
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
    (TAB[k]||['so']).forEach(function(x){if(x==='so')SRC.so.forEach(function(y){src.push(y)});else if(x==='tgt')SRC.tgt.forEach(function(y){src.push(y)});else src.push(x);});
    var seen={};src=src.filter(function(x){if(seen[x[0]])return false;seen[x[0]]=1;return true;});
    var h='<div class="t12h"><h2>'+nm(k)+' · Tháng 12/2026</h2><span class="t12chip">Chưa có data T12 — khung đã sẵn sàng</span><span class="t12chip s">Tháng 12: 27 ngày làm việc (trừ Chủ nhật 6·13·20·27)</span></div>';
    var rf=ref(k);if(rf.length)h+='<h3>Tham chiếu Tháng 11 (đã chốt)</h3><div class="ref">'+rf.map(function(x){return '<div>'+x[0]+'<b>'+x[1]+'</b></div>';}).join('')+'</div>';
    h+='<h3>Các mục sẽ hiển thị (giống Tháng 11)</h3><div class="t12g">'+secs.map(function(s,i){return '<div class="t12c"><b>'+s+'</b><small>Chờ số liệu tháng 12</small><div class="sk"></div></div>';}).join('')+'</div>';
    h+='<h3>Nguồn dữ liệu cần nạp</h3><table><thead><tr><th>File</th><th>Dùng cho</th><th>Trạng thái</th></tr></thead><tbody>'+src.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td><td><span class="t12chip">Chưa nạp</span></td></tr>';}).join('')+'</tbody></table>';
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
