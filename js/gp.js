/* Tab "Giải pháp T11–T12": mọi số lấy từ dữ liệu có sẵn (T11, T10, T10CY, DATA, T11S, T10CYS, HVT11, CBT11, APQ). Không dùng chart. */
(function(){
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const LS={g(k){try{return localStorage.getItem('gp:'+k);}catch(e){return null;}},s(k,v){try{localStorage.setItem('gp:'+k,v);}catch(e){}},d(k){try{localStorage.removeItem('gp:'+k);}catch(e){}}};
const nf=(n,d)=>(n==null||isNaN(n))?'—':n.toLocaleString('vi-VN',{minimumFractionDigits:d==null?1:d,maximumFractionDigits:d==null?1:d});
const ty=n=>(n==null||isNaN(n))?'—':nf(n/1e9,2);      // đồng → tỷ
const pc=(a,b)=>b?nf(a/b*100,1)+'%':'—';
const pn=s=>{s=String(s||'').trim(); if(!s)return null; if(s.includes(','))s=s.replace(/\./g,'').replace(',','.'); const v=parseFloat(s); return isNaN(v)?null:v;};
const WD={7:27,8:26,9:24,10:27};            // ngày làm việc T7–T10 (giống WORKDAYS của dashboard)
const ASMS_=()=>{try{return ASMS.slice();}catch(e){return [...new Set(DATA.map(r=>r.asm))].sort();}};
const SHORT={'Đặng Quang Vinh':'Quảng Ngãi','Lê Nguyễn Thành Vinh':'Khánh Hoà','Nguyễn Thanh Hải':'Gia Lai','Nguyễn Thành Nhuận':'Đà Nẵng','Nguyễn Văn Quyền':'Đắk Lắk'};
const lab=a=>a==='all'?'Toàn Miền':a+(SHORT[a]?' · '+SHORT[a]:'');
/* snapshot dữ liệu lịch sử ngay khi tải (trước khi các tab cũ đổi khe tháng) */
const SNAP=(()=>{try{
  const o={m:{7:{},8:{},9:{},10:{}},nb:{},cy:{}};
  DATA.forEach(r=>{[7,8,9,10].forEach(m=>{o.m[m][r.asm]=(o.m[m][r.asm]||0)+(r['s'+m]||0);}); if(r.oo==='OFF')o.nb[r.asm]=(o.nb[r.asm]||0)+(r.nb10||0);});
  T10CY.forEach(r=>{o.cy[r.asm]=(o.cy[r.asm]||0)+((r.v['a|all']||{}).so||0);});
  return o;}catch(e){console.error('GP snap',e);return null;}})();
const S={asm:'all'};
const sc=a=>S.asm==='all'||a===S.asm;
const sum=(o,keys)=>keys.reduce((t,k)=>t+(o[k]||0),0);
/* ---- tính toán lõi ---- */
function core(a){      // a = 'all' hoặc tên ASM
  const rows=T11.filter(r=>a==='all'||r.asm===a);
  const mtd=rows.reduce((t,r)=>t+((r.v['a|all']||{}).so||0),0);
  const tg=rows.reduce((t,r)=>t+((((r.tgm||{})['11'])||[r.target||0])[0]||0),0);
  const d=T11_META.mtd_days, D=T11_META.days_total, rem=Math.max(0,D-d);
  const ks=a==='all'?Object.keys(SNAP.m[10]):[a];
  const day=m=>sum(SNAP.m[m],ks)/WD[m];
  const hist={7:day(7),8:day(8),9:day(9),10:day(10)}; const mx=Math.max(hist[7],hist[8],hist[9],hist[10]);
  const cur=d?mtd/d:0, need=rem?Math.max(0,tg-mtd)/rem:0;
  return {mtd,tg,d,D,rem,cur,need,hist,mx,pct:tg?mtd/tg:0};
}
function accel(){      // hệ số tăng tốc T10 (toàn Miền): SO/ngày các ngày còn lại ÷ SO/ngày 9 ngày đầu
  const full=sum(SNAP.m[10],Object.keys(SNAP.m[10])), cy=sum(SNAP.cy,Object.keys(SNAP.cy)), d1=9, d2=WD[10]-d1;
  const a=cy/d1, b=(full-cy)/d2; return {k:a?b/a:1,a,b,full,cy,d1,d2};
}
function forecast(c,k){return c.mtd+c.cur*k*c.rem;}
const camKey=a=>'cam:'+a;
function camVal(a,fc){const s=LS.g(camKey(a)); const v=pn(s); return v==null?fc/1e9:v;}   // tỷ
/* ---- hội viên / combo / ngành hàng / quầy ---- */
function hvStat(){
  const sr=HVT11.sr, o={n:0,chua:0,nv1x:0,sap:0,pend:0};
  HVT11.rows.forEach(r=>{ if(!sc(sr[r[0]][2]))return; const base=r[6],ds=r[5],t=r[3];
    o.n++; if(!(ds>0))o.chua++; o.pend+=r[4]||0;
    const m1=base>0&&ds/base>=0.95, b=[r[10],r[11],r[12],r[13]], s4=b[0]+b[1]+b[2]+b[3], nv2=t===1?b.every(x=>x>=150000):s4>=500000;
    if(m1&&!nv2)o.nv1x++;
    if(!m1&&base>0&&(0.95*base-ds)<=0.3*base)o.sap++; });
  return o;}
function comboOff(){const o={n:0,nhan:0}; CBT11.rows.forEach(r=>{ if(r[1]!==0||!sc(CBT11.sr[r[0]][2]))return; o.n+=r[2]; o.nhan+=r[6];}); return o;}
const CATN={GiaVi:'Gia vị',Mi:'Mì',CaPhe:'Cà phê',HPC:'HPC',BEV:'Bev',Nutrition:'Nutrition',PMeat:'Meat',Bia:'Bia'};
let SSASM=null;
function cats(){
  if(!SSASM){SSASM={}; T11.forEach(r=>{SSASM[r.ssn+'|'+r.npp]=r.asm; SSASM[r.ss+'|'+r.npp]=r.asm;});}
  const f=(rows,days)=>{const o={}; rows.forEach(r=>{ if(r[3]!=='all')return; const a=SSASM[r[0]]; if(a==null||!sc(a))return; o[r[2]]=(o[r[2]]||0)+r[4];}); Object.keys(o).forEach(k=>o[k]/=days); return o;};
  const a=f(T11S.CATD,T11_META.mtd_days), b=f(T10CYS.CATD,9);
  return Object.keys(CATN).map(k=>({k,n:CATN[k],a:a[k]||0,b:b[k]||0})).filter(x=>x.b>0).map(x=>Object.assign(x,{g:x.a/x.b-1})).sort((p,q)=>p.g-q.g);
}
function apq(a){const o={e:0,he:0,o:0}; APQ.forEach(r=>{ if(a!=='all'&&r[0]!==a)return; o.e+=r[5][2]; o.he+=r[6][2]; o.o+=r[7][2];}); return o;}
/* ---- cấp NPP / SS / SR (T11 theo SS; GP11 theo SR; HVT11 theo KH) ---- */
const BM=()=>GP11.meta.bench;
const srOf=i=>CBT11.sr[i];                      // [mã, tên, asm, npp, ss]
let AGG=null;
function agg(){
  if(AGG)return AGG; const k=accel().k;
  const ss={}, npp={};
  T11.forEach(r=>{ const so=(r.v['a|all']||{}).so||0, tg=((r.tgm||{})['11']||[r.target||0])[0]||0;
    const ks=r.asm+'|'+r.ssn, kn=r.asm+'|'+r.npp;
    const o=ss[ks]||(ss[ks]={asm:r.asm,npp:r.npp,ss:r.ssn,so:0,tg:0,drop:0,dropSO:0,srn:0,srv:0,hv:0,hvGap:0});
    o.so+=so;o.tg+=tg; const p=npp[kn]||(npp[kn]={asm:r.asm,npp:r.npp,so:0,tg:0}); p.so+=so;p.tg+=tg;});
  GP11.rows.forEach(r=>{const m=srOf(r[0]); const o=ss[m[2]+'|'+m[4]]; if(!o)return; o.drop+=r[4]; o.dropSO+=r[5]; o.srn+=r[1]; o.srv+=r[2];});
  HVT11.rows.forEach(r=>{const m=HVT11.sr[r[0]]; const o=ss[m[2]+'|'+m[4]]; if(!o)return; const base=r[6],ds=r[5];
    if(base>0&&ds/base<0.95&&(0.95*base-ds)<=0.3*base){o.hv++;o.hvGap+=0.95*base-ds;}});
  const d=T11_META.mtd_days, rem=T11_META.days_total-d;
  const fx=o=>{o.fc=o.so+(o.so/d)*k*rem; o.short=Math.max(0,o.tg-o.fc); o.cur=o.so/d; o.need=rem?Math.max(0,o.tg-o.so)/rem:0; return o;};
  AGG={ss:Object.values(ss).map(fx),npp:Object.values(npp).map(fx)}; return AGG;
}
function gp11(){   // tổng cơ hội cấp SR theo phạm vi
  const o={mcp:0,a11:0,a10:0,drop:0,dropSO:0,near:0,nearGap:0,so11:0,so10:0,srn:0,srv:0};
  GP11.rows.forEach(r=>{const m=srOf(r[0]); if(!sc(m[2]))return; o.mcp+=r[1];o.a11+=r[2];o.a10+=r[3];o.drop+=r[4];o.dropSO+=r[5];o.so11+=r[6];o.so10+=r[7];o.near+=r[8];o.nearGap+=r[9];o.srn+=r[1]; o.srv+=r[2];});
  return o;}
function hvMore(){
  const o={sapGap:0,chuaBase:0,chua:0}; HVT11.rows.forEach(r=>{ if(!sc(HVT11.sr[r[0]][2]))return; const base=r[6],ds=r[5];
    if(base>0&&ds/base<0.95&&(0.95*base-ds)<=0.3*base)o.sapGap+=0.95*base-ds; if(!(ds>0)){o.chua++;o.chuaBase+=base;} }); return o;}
/* tham số giả định (sửa được, lưu trên trình duyệt) */
const PAR={cl:25,hc:50,lift:10,lift2:5,cmb:40,hvs:50,hvc:15,hvb:30,cat:50,dor:10,near:30};
const par=k=>{const v=pn(LS.g('par|'+k)); return v==null?PAR[k]:v;};
const parIn=k=>inp('par|'+k,nf(par(k),0),'',56);
/* ---- giao diện ---- */
const TH='background:#0369A1;color:#fff;padding:7px 8px;font-size:12px;text-align:right';
const THL=TH.replace('text-align:right','text-align:left');
const inp=(id,val,ph,w)=>`<input data-gp="${id}" value="${esc(val)}" placeholder="${esc(ph||'')}" inputmode="decimal" style="width:${w||88}px;text-align:right;border:1px solid #38BDF8;background:#f0f9ff;border-radius:6px;padding:4px 6px;font:inherit;color:inherit">`;
const card=(l,v,s,ac)=>`<div class="kpi" style="border-top:3px solid ${ac||'#0EA5E9'}"><div class="k-lab">${l}</div><div class="k-val">${v}</div><div class="k-sub">${s||''}</div></div>`;
const H=t=>`<h3 style="display:inline;color:#0369A1">${t}</h3>`;
const st=r=>r>=1?'background:#d1fae5;color:#065f46':r>=0.85?'background:#fef3c7;color:#92400e':'background:#fee2e2;color:#991b1b';
function block1(c,k){
  const warn=c.need>c.mx&&c.mx>0;
  return `<div class="kpis" style="grid-template-columns:repeat(4,1fr)">`+
    card('SO MTD',ty(c.mtd)+' tỷ','đến hết '+T11_META.last_date)+
    card('Chỉ tiêu T11',ty(c.tg)+' tỷ','có P.Meat & Bia')+
    card('%Đạt chỉ tiêu',pc(c.mtd,c.tg),'Time gone '+c.d+'/'+c.D+' ngày công = '+pc(c.d,c.D),c.tg&&c.mtd/c.tg>=c.d/c.D?'#16a34a':'#d97706')+
    card('Ngày công còn lại',c.rem+' ngày','từ '+(Number(T11_META.last_date.split('/')[0])+1)+'/11 đến 30/11')+
    card('SO/ngày hiện tại',ty(c.cur)+' tỷ','SO MTD ÷ '+c.d+' ngày công')+
    card('SO/ngày cần để đạt 100%',ty(c.need)+' tỷ',c.cur?'gấp '+nf(c.need/c.cur,2)+' lần hiện tại':'—',warn?'#dc2626':'#0EA5E9')+
    card('SO/ngày cao nhất T7–T10',ty(c.mx)+' tỷ','T7 '+ty(c.hist[7])+' · T8 '+ty(c.hist[8])+' · T9 '+ty(c.hist[9])+' · T10 '+ty(c.hist[10]),'#38BDF8')+
    card('Hệ số tăng tốc (từ T10)',nf(k.k,2),'SO/ngày '+k.d2+' ngày sau ÷ '+k.d1+' ngày đầu T10 ('+ty(k.b)+' ÷ '+ty(k.a)+' tỷ)','#38BDF8')+
  `</div>`+(warn?`<div class="t8norm" style="margin-top:8px;background:#fef2f2;border:1px solid #fca5a5;color:#991b1b;padding:9px 12px;border-radius:8px"><b>⚠ Cảnh báo:</b> SO/ngày cần (${ty(c.need)} tỷ) cao hơn mức cao nhất T7–T10 (${ty(c.mx)} tỷ) ${nf((c.need/c.mx-1)*100,1)}% — chỉ tiêu T11 khó đạt nếu chỉ giữ nhịp cũ, cần thêm giải pháp ở khối 5 đến 7.</div>`:'');
}
function block2(k){
  const A=ASMS_(); let h='',tot={mtd:0,tg:0,fc:0,cam:0,need:0};
  const row=(a,c,fc,cam,isT)=>{const camIn=isT?`<b>${nf(cam,2)}</b>`:inp('cam|'+a,nf(cam,2),'',80);
    return `<tr${isT?' class="tot"':''}><td style="text-align:left;white-space:nowrap">${esc(isT?'TOÀN MIỀN':lab(a))}</td><td>${ty(c.mtd)}</td><td>${ty(c.tg)}</td><td><b>${pc(c.mtd,c.tg)}</b></td><td>${ty(c.need)}</td><td>${ty(fc)}</td><td>${pc(fc,c.tg)}</td><td>${camIn}</td><td><b>${pc(cam*1e9,c.tg)}</b></td></tr>`;};
  A.forEach(a=>{const c=core(a),fc=forecast(c,k.k),cam=camVal(a,fc); tot.mtd+=c.mtd;tot.tg+=c.tg;tot.fc+=fc;tot.cam+=cam;tot.need+=c.need; h+=row(a,c,fc,cam,false);});
  const ct=core('all'); const ft=forecast(ct,k.k);
  return {html:`<div style="overflow-x:auto"><table class="t8asmtbl"><thead><tr><th style="${THL}">ASM</th><th style="${TH}">SO MTD (tỷ)</th><th style="${TH}">Chỉ tiêu (tỷ)</th><th style="${TH}">%Đạt</th><th style="${TH}">SO/ngày cần để 100% (tỷ)</th><th style="${TH}">Dự kiến nếu giữ đà (tỷ, ước tính)</th><th style="${TH}">%Đạt dự kiến</th><th style="${TH}">Cam kết (tỷ) · nhập tay</th><th style="${TH}">%Đạt cam kết</th></tr></thead><tbody>${h}${row('all',ct,ft,tot.cam,true)}</tbody></table></div>`,
    cam:tot.cam,fc:ft,needSum:tot.need,needAll:ct.need};
}
function mocDates(){const m=Number(String(T11_META.month).split('/')[0]), y=Number(String(T11_META.month).split('/')[1]); const wd=d=>{let n=0;for(let i=1;i<=d;i++){if(new Date(y,m-1,i).getDay()!==0)n++;}return n;}; return [14,21,28,30].map(d=>({d,wd:wd(d)}));}
function snap(c){const last=Number(T11_META.last_date.split('/')[0]); const s=JSON.parse(LS.g('snap')||'{}'); if(S.asm==='all'&&s[last]==null){s[last]=c.mtd; LS.s('snap',JSON.stringify(s));} return s;}
function block3(c){
  const last=Number(T11_META.last_date.split('/')[0]), sn=snap(c); let h='',prev=c.d,prevSo=c.mtd;
  mocDates().forEach(x=>{
    const w=Math.max(x.wd,c.d), so=c.mtd+c.need*(w-c.d), perDay=w>prev?(so-prevSo)/(w-prev):c.need;
    let act='<span class="fx" title="Chưa đến mốc / chưa có dữ liệu">chưa có</span>',ratio=null,stt='—',sty='';
    let a=null; if(S.asm==='all'){ if(last===x.d)a=c.mtd; else if(sn[x.d]!=null)a=sn[x.d]; }
    else if(last===x.d)a=c.mtd;
    if(a!=null){ratio=so?a/so:null; act=`<b>${ty(a)}</b>`+(last===x.d?'':'<div class="k-sub">MTD lưu lúc xem ngày '+x.d+'</div>'); stt=ratio>=1?'Đạt mốc':ratio>=0.85?'Gần đạt (85–99%)':'Dưới 85%'; sty=st(ratio);}
    h+=`<tr><td style="text-align:left"><b>${x.d}/11</b></td><td>${x.wd}/${c.D}</td><td>${ty(perDay)}</td><td>${ty(so)}</td><td><b>${pc(so,c.tg)}</b></td><td>${act}</td><td style="${sty}">${ratio==null?'—':pc(a,so)}</td><td style="${sty}">${stt}</td></tr>`;
    prev=w;prevSo=so;});
  return `<div style="overflow-x:auto"><table class="t8asmtbl"><thead><tr><th style="${THL}">Mốc</th><th style="${TH}">Ngày công lũy kế</th><th style="${TH}">SO/ngày mục tiêu (tỷ)</th><th style="${TH}">SO lũy kế mục tiêu (tỷ)</th><th style="${TH}">%Đạt chỉ tiêu</th><th style="${TH}">Thực tế lũy kế (tỷ)</th><th style="${TH}">Thực tế ÷ mốc</th><th style="${TH}">Kết quả</th></tr></thead><tbody>${h}</tbody></table></div>
  <div class="pnote" style="margin-top:6px">Đường về đích: giữ SO/ngày cần đều trên các ngày công còn lại để chạm 100% ngày 30/11. Mục tiêu mốc là <b>ước tính</b> theo đường này, không phải chỉ tiêu chính thức. Cột Thực tế tự điền khi dữ liệu T11 đã đến đúng ngày mốc (hoặc khi đã mở tab vào đúng ngày đó). Tô xanh đạt mốc · vàng 85–99% · đỏ dưới 85%.</div>`;
}
/* ---- đòn bẩy SO: ASO · tần suất · LPPC · SO/line + hội viên + combo ---- */
const pct=(arr,p)=>{const a=arr.filter(x=>isFinite(x)&&x>0).sort((x,y)=>x-y); if(!a.length)return 0; const i=(a.length-1)*p, lo=Math.floor(i); return a[lo]+(a[Math.min(a.length-1,lo+1)]-a[lo])*(i-lo);};
const LV=[['cov','ASO / MCP (độ phủ quầy mua)'],['frq','PC / ASO (số đơn mỗi quầy)'],['lp','LPPC (line mỗi đơn)'],['spl','SO / line (giá trị mỗi line)']];
const mt=(v)=>{v=v||{}; const so=v.so||0,pc=v.pc||0,li=v.lines||0,aso=v.aso||0; return {so,pc,li,aso};};
let DRV=null;
function drv(){
  if(DRV)return DRV; const d=T11_META.mtd_days, rem=T11_META.days_total-d, k=accel().k;
  const cyM={}; T10CY.forEach(r=>{cyM[r.asm+'|'+r.ssn]=mt(r.v['a|all']);});
  const R=T11.map(r=>{const m=mt(r.v['a|all']), cy=cyM[r.asm+'|'+r.ssn]||{so:0,pc:0,li:0,aso:0}, mcp=r.mcp||0;
    const f=(x)=>({cov:mcp?x.aso/mcp:0,frq:x.aso?x.pc/x.aso:0,lp:x.pc?x.li/x.pc:0,spl:x.li?x.so/x.li:0});
    return Object.assign({asm:r.asm,npp:r.npp,ss:r.ssn,mcp,m,cy,L:f(m),Lcy:f(cy),B:(m.so/d)*k*rem},{});});
  const mg={}; R.forEach(x=>{const k=x.asm+'|'+x.ss, o=mg[k]; if(!o){mg[k]=x;return;}
    o.mcp+=x.mcp; o.B+=x.B; ['so','pc','li','aso'].forEach(f=>{o.m[f]+=x.m[f]; o.cy[f]+=x.cy[f];}); if(o.npp.indexOf(x.npp)<0)o.npp+=' / '+x.npp;});
  R.length=0; Object.values(mg).forEach(x=>{ const f=(q)=>({cov:x.mcp?q.aso/x.mcp:0,frq:q.aso?q.pc/q.aso:0,lp:q.pc?q.li/q.pc:0,spl:q.li?q.so/q.li:0}); x.L=f(x.m); x.Lcy=f(x.cy); R.push(x);});
  const P75={},P50={}; LV.forEach(l=>{const a=R.map(x=>x.L[l[0]]); P75[l[0]]=pct(a,0.75); P50[l[0]]=pct(a,0.5);});
  const hvS={}, hvC={}, cbS={};
  const key=(m)=>m[2]+'|'+m[4];
  HVT11.rows.forEach(r=>{const m=HVT11.sr[r[0]], o=hvS[key(m)]||(hvS[key(m)]={gap:0,chua:0,chuaN:0,sapN:0}); const base=r[6],ds=r[5];
    if(base>0&&ds/base<0.95&&(0.95*base-ds)<=0.3*base){o.gap+=0.95*base-ds;o.sapN++;} if(!(ds>0)){o.chua+=base;o.chuaN++;}});
  CBT11.rows.forEach(r=>{ if(r[1]!==0)return; const m=CBT11.sr[r[0]], o=cbS[key(m)]||(cbS[key(m)]={n:0,nhan:0}); o.n+=r[2]; o.nhan+=r[6];});
  DRV={R,P75,P50,hvS,cbS,d,rem,k}; return DRV;
}
function gain(x){   // bậc 1: mỗi SS chỉ làm MỘT chỉ số yếu nhất (PC/ASO, LPPC hoặc SO/line), kéo lên trung vị Miền, tối đa +20%
  const D=drv(), g={frq:0,lp:0,spl:0,all:0,focus:null}; let best=0;
  ['frq','lp','spl'].forEach(k=>{const cur=x.L[k], t=D.P50[k]; const up=cur>0&&t>cur?Math.min(0.2,t/cur-1):0; if(up>best){best=up;g.focus=k;}});
  if(g.focus){g[g.focus]=x.B*best; g.all=g[g.focus];} return g;
}
function hvCb(x){
  const D=drv(), b=BM(), kk=x.asm+'|'+x.ss, h=D.hvS[kk]||{gap:0,chua:0,sapN:0,chuaN:0}, c=D.cbS[kk]||{n:0,nhan:0};
  const more=Math.max(0,Math.round(0.35*c.n-c.nhan));
  return {hv:h.gap*par('hvs')/100+h.chua*par('hvc')/100*par('hvb')/100, cb:more*Math.max(0,b.ord_combo-b.ord_non)*par('cmb')/100, sapN:h.sapN||0, sapGap:h.gap||0, more};
}
let SSM=null;
function ssAgg(x){ if(!SSM){SSM={}; agg().ss.forEach(o=>{SSM[o.asm+'|'+o.ss]=o;});} return SSM[x.asm+'|'+x.ss]||{drop:0,dropSO:0,srn:0,srv:0}; }
function wbSS(x){const o=ssAgg(x), b=BM(); return o.drop*par('lift')/100*b.late_avg+Math.max(0,o.srn-o.srv-o.drop)*par('lift2')/100*b.late_avg;}
function ssTier(x){const q=gain(x),h=hvCb(x),w=wbSS(x); return {q,h,w,raw:q.all+h.hv+h.cb+w,tot:(q.all+h.hv+h.cb+w)*par('hc')/100};}
function ladder(){   // phạm vi S.asm hiện tại: giữ đà + 3 bậc cơ hội
  const c=core(S.asm), k=accel(), D=drv(); let t1=0; D.R.forEach(x=>{ if(sc(x.asm))t1+=gain(x).all;});
  const by={}; opps(c,k).forEach(r=>{by[r.id]=r.est;});
  const t2=(by.hvs||0)+(by.hvc||0)+(by.cmb||0), t3=(by.wb||0)+(by.idle||0)+(by.dor||0);
  const fc=forecast(c,k.k), adj=(t1+t2+t3)*par('hc')/100, scen=fc+adj;
  return {c,fc,t1,t2,t3,raw:t1+t2+t3,adj,scen,gap:c.tg-scen};
}
const ladderOf=a=>{const keep=S.asm; S.asm=a; try{return ladder();}finally{S.asm=keep;}};
const srCount=a=>GP11.rows.filter(r=>a==='all'||srOf(r[0])[2]===a).length;
function blockDrv(c){
  const D=drv(), rows=D.R.filter(x=>sc(x.asm));
  const agg1=(arr)=>{const o={mcp:0,so:0,pc:0,li:0,aso:0,cpc:0,cli:0,cso:0,B:0}; arr.forEach(x=>{o.mcp+=x.mcp;o.so+=x.m.so;o.pc+=x.m.pc;o.li+=x.m.li;o.aso+=x.m.aso;o.cpc+=x.cy.pc;o.cli+=x.cy.li;o.cso+=x.cy.so;o.B+=x.B;}); return o;};
  const f=o=>({cov:o.mcp?o.aso/o.mcp:0,frq:o.aso?o.pc/o.aso:0,lp:o.pc?o.li/o.pc:0,spl:o.li?o.so/o.li:0});
  const chg=(a,b)=>b?(a/b-1):null, cc=v=>v==null?'—':`<span style="color:${v>=0?'#065f46':'#991b1b'}">${v>=0?'+':''}${nf(v*100,1)}%</span>`;
  const asms=(S.asm==='all'?ASMS_():[S.asm]);
  const lines=[]; if(S.asm==='all')lines.push(['all','Toàn Miền',D.R]); asms.forEach(a=>lines.push([a,lab(a),D.R.filter(x=>x.asm===a)]));
  const T1=`<table class="t8asmtbl"><thead><tr><th style="${THL}">Phạm vi</th><th style="${TH}">MCP (quầy)</th><th style="${TH}">ASO (quầy mua T11)</th><th style="${TH}">ASO/MCP</th><th style="${TH}">PC (đơn)</th><th style="${TH}">PC/ASO</th><th style="${TH}">PC/ngày</th><th style="${TH}">so T10 cùng kỳ</th><th style="${TH}">LPPC</th><th style="${TH}">so T10</th><th style="${TH}">SO/line (nghìn đ)</th><th style="${TH}">so T10</th></tr></thead><tbody>`+lines.map(([a,n,arr])=>{const o=agg1(arr),l=f(o),cyl={lp:o.cpc?o.cli/o.cpc:0,spl:o.cli?o.cso/o.cli:0};
    return `<tr${a==='all'?' class="tot"':''}><td style="text-align:left;white-space:nowrap">${esc(n)}</td><td>${nf(o.mcp,0)}</td><td>${nf(o.aso,0)}</td><td>${nf(l.cov*100,1)}%</td><td>${nf(o.pc,0)}</td><td>${nf(l.frq,2)}</td><td>${nf(o.pc/D.d,0)}</td><td>${cc(chg(o.pc/D.d,o.cpc/9))}</td><td>${nf(l.lp,2)}</td><td>${cc(chg(l.lp,cyl.lp))}</td><td>${nf(l.spl/1e3,1)}</td><td>${cc(chg(l.spl,cyl.spl))}</td></tr>`;}).join('')+`</tbody></table>`;
  const T2=`<table class="t8asmtbl"><thead><tr><th style="${THL}">Phạm vi</th><th style="${TH}">SO còn lại nếu giữ đà (tỷ)</th><th style="${TH}">+1 điểm % ASO/MCP</th><th style="${TH}">+0,1 đơn/quầy (PC/ASO)</th><th style="${TH}">+0,1 line/đơn (LPPC)</th><th style="${TH}">+10 nghìn đ/line</th><th style="${TH}">+1 PC/SR/ngày</th></tr></thead><tbody>`+lines.map(([a,n,arr])=>{const o=agg1(arr),l=f(o),B=o.B,srn=srCount(a);
    const e1=l.cov?B*(0.01/l.cov):0, e2=l.frq?B*(0.1/l.frq):0, e3=l.lp?B*(0.1/l.lp):0, e4=l.spl?B*(10000/l.spl):0, e5=o.pc?B*(srn/(o.pc/D.d)):0;
    return `<tr${a==='all'?' class="tot"':''}><td style="text-align:left;white-space:nowrap">${esc(n)}</td><td>${ty(B)}</td><td><b>+${ty(e1)}</b></td><td><b>+${ty(e2)}</b></td><td><b>+${ty(e3)}</b></td><td><b>+${ty(e4)}</b></td><td><b>+${ty(e5)}</b></td></tr>`;}).join('')+`</tbody></table>`;
  const T3=`<table class="t8asmtbl"><thead><tr><th style="${THL}">Phạm vi</th><th style="${TH}">Giữ đà (tỷ)</th><th style="${TH}">Bậc 1: mỗi SS dưới trung vị làm một chỉ số yếu nhất (PC/ASO, LPPC hoặc SO/line)</th><th style="${TH}">Bậc 2: hội viên + combo</th><th style="${TH}">Bậc 3: quầy rơi, quầy chưa mua, quầy 2 tháng không mua</th><th style="${TH}">Cộng thô</th><th style="${TH}">Sau hệ số thực thi (${nf(par('hc'),0)}%)</th><th style="${TH}">%Đạt: giữ đà → sau cơ hội</th><th style="${TH}">Còn thiếu so 100% (tỷ)</th><th style="${TH}">Còn thiếu / SR / ngày (triệu)</th></tr></thead><tbody>`+lines.map(([a,n])=>{const L=ladderOf(a), srn=srCount(a), miss=Math.max(0,L.gap);
    return `<tr${a==='all'?' class="tot"':''}><td style="text-align:left;white-space:nowrap">${esc(n)}</td><td>${ty(L.fc)}</td><td>${ty(L.t1)}</td><td>${ty(L.t2)}</td><td>${ty(L.t3)}</td><td>${ty(L.raw)}</td><td><b>${ty(L.adj)}</b></td><td>${pc(L.fc,L.c.tg)} → <b>${pc(L.scen,L.c.tg)}</b></td><td style="${miss>0?'color:#991b1b;font-weight:700':'color:#065f46;font-weight:700'}">${miss>0?ty(miss):'Đủ'}</td><td>${miss>0?nf(miss/srn/Math.max(1,L.c.rem)/1e6,2):'—'}</td></tr>`;}).join('')+`</tbody></table>`;
  const nm={}; rows.forEach(x=>{const k=x.asm+'|'+x.npp; (nm[k]=nm[k]||{asm:x.asm,npp:x.npp,arr:[]}).arr.push(x);});
  const lead=t=>{const m=[['PC/ASO',t.frq],['LPPC',t.lp],['SO/line',t.spl],['Quầy rơi',t.w],['Hội viên',t.hv],['Combo',t.cb]].sort((a,b)=>b[1]-a[1])[0]; return m[1]>0?m[0]:'—';};
  const tt=(arr)=>{const t={frq:0,lp:0,spl:0,w:0,hv:0,cb:0,raw:0}; arr.forEach(x=>{const r=ssTier(x); t.frq+=r.q.frq;t.lp+=r.q.lp;t.spl+=r.q.spl;t.w+=r.w;t.hv+=r.h.hv;t.cb+=r.h.cb;t.raw+=r.raw;}); t.tot=t.raw*par('hc')/100; return t;};
  const NP=Object.values(nm).map(n=>{const t=tt(n.arr),o=agg1(n.arr); return Object.assign(n,{t,l:f(o)});}).sort((p,q)=>q.t.tot-p.t.tot).slice(0,10);
  const hd=`<th style="${THL}">ASM</th><th style="${THL}">NPP</th>`;
  const cellV=(v,add)=>`${v} <span class="k-sub">+${ty(add)}</span>`;
  const T4=`<table class="t8asmtbl"><thead><tr>${hd}<th style="${TH}">ASO/MCP</th><th style="${TH}">PC/ASO</th><th style="${TH}">LPPC</th><th style="${TH}">SO/line (nghìn)</th><th style="${TH}">Quầy rơi (tỷ)</th><th style="${TH}">Hội viên (tỷ)</th><th style="${TH}">Combo (tỷ)</th><th style="${THL}">Đòn bẩy lớn nhất</th><th style="${TH}">Khả thi (tỷ, sau hệ số)</th></tr></thead><tbody>`+NP.map(n=>`<tr><td style="text-align:left">${esc(SHORT[n.asm]||n.asm)}</td><td style="text-align:left">${esc(n.npp)}</td><td>${nf(n.l.cov*100,1)}%</td><td>${cellV(nf(n.l.frq,2),n.t.frq)}</td><td>${cellV(nf(n.l.lp,2),n.t.lp)}</td><td>${cellV(nf(n.l.spl/1e3,1),n.t.spl)}</td><td>${ty(n.t.w)}</td><td>${ty(n.t.hv)}</td><td>${ty(n.t.cb)}</td><td style="text-align:left"><b>${lead(n.t)}</b></td><td><b>${ty(n.t.tot)}</b></td></tr>`).join('')+`</tbody></table>`;
  const SS=rows.map(x=>{const r=ssTier(x),t={frq:r.q.frq,lp:r.q.lp,spl:r.q.spl,w:r.w,hv:r.h.hv,cb:r.h.cb,tot:r.tot}; return {x,t};}).sort((p,q)=>q.t.tot-p.t.tot).slice(0,12);
  const bad=(x,k)=>x.L[k]<D.P50[k]?'color:#991b1b;font-weight:700':'';
  const T5=`<table class="t8asmtbl"><thead><tr>${hd}<th style="${THL}">SS</th><th style="${TH}">ASO/MCP</th><th style="${TH}">PC/ASO</th><th style="${TH}">LPPC</th><th style="${TH}">SO/line (nghìn)</th><th style="${TH}">Quầy rơi (tỷ)</th><th style="${TH}">Hội viên (tỷ)</th><th style="${TH}">Combo (tỷ)</th><th style="${THL}">Đòn bẩy lớn nhất</th><th style="${TH}">Khả thi (tỷ)</th></tr></thead><tbody>`+SS.map(({x,t})=>`<tr><td style="text-align:left">${esc(SHORT[x.asm]||x.asm)}</td><td style="text-align:left">${esc(x.npp)}</td><td style="text-align:left"><b>${esc(x.ss)}</b></td><td style="${bad(x,'cov')}">${nf(x.L.cov*100,1)}%</td><td style="${bad(x,'frq')}">${nf(x.L.frq,2)}</td><td style="${bad(x,'lp')}">${nf(x.L.lp,2)}</td><td style="${bad(x,'spl')}">${nf(x.L.spl/1e3,1)}</td><td>${ty(t.w)}</td><td>${ty(t.hv)}</td><td>${ty(t.cb)}</td><td style="text-align:left"><b>${lead(t)}</b></td><td><b>${ty(t.tot)}</b></td></tr>`).join('')+`</tbody></table>`;
  const sub=t=>`<div style="margin:14px 0 4px;font-weight:700;color:#0369A1">${t}</div><div style="overflow-x:auto">`;
  const fm=(k,v)=>k==='cov'?nf(v*100,1)+'%':k==='spl'?nf(v/1e3,1)+' nghìn':nf(v,2);
  const bm=LV.map(l=>`${l[1].split(' (')[0]}: trung vị ${fm(l[0],D.P50[l[0]])}`).join(' · ');
  return sub('A. Cây chỉ số: SO = ASO/MCP × PC/ASO × LPPC × SO/line × MCP')+T1+`</div><div class="pnote" style="margin-top:6px">ASO = số quầy có đơn trong kỳ; PC = số đơn; LPPC = line mỗi đơn. “so T10” = so T10 cùng kỳ (01–09/10, 9 ngày công; T11 mới 8 ngày công nên PC/ngày so được, ASO/MCP chưa so thẳng).</div>`+
  sub('B. Mỗi chỉ số tăng một bước nhỏ thì thêm bao nhiêu SO đến hết tháng (giữ nguyên các chỉ số còn lại)')+T2+`</div><div class="pnote" style="margin-top:6px">SO còn lại = SO/ngày hiện tại × hệ số tăng tốc ${nf(D.k,2)} × ${D.rem} ngày công. +1 PC/SR/ngày nhân số SR trong phạm vi, giữ nguyên giá trị mỗi đơn. Đây là độ nhạy lý thuyết, không phải kế hoạch.</div>`+
  sub('C. Bậc thang lấp khoảng thiếu: chỉ tính những gì đã có SS/SR làm được ở mức trung vị Miền')+T3+`</div><div class="pnote" style="margin-top:6px"><b>Bậc 1</b>: mỗi SS đang dưới trung vị Miền chỉ làm <b>một</b> chỉ số yếu nhất, kéo lên tối đa đến trung vị và không quá +20% (không đặt mức cao hơn mức SS khác đã làm được). Trung vị Miền: ${bm}. <b>Bậc 2 và 3</b> dùng giả định ở khối 7. Cột “Cộng thô” nhân hệ số thực thi ${nf(par('hc'),0)}% (sửa ở khối 7) vì các bậc chồng nhau và thực thi thường thấp hơn kế hoạch. Phần <b>Còn thiếu</b> là phần các việc này chưa phủ được: tập trung ở ASM có chỉ số “Còn thiếu”. Cách xử lý: chốt cam kết thấp hơn chỉ tiêu cho ASM đó, hoặc điều SR kèm cặp và đơn lớn theo NPP từ ASM đã đủ. Không nên coi phần này là đã có.</div>`+
  sub('D. NPP có cơ hội khả thi lớn nhất (dưới mỗi chỉ số: SO thêm nếu kéo lên trung vị Miền, tỷ)')+T4+`</div>`+
  sub('E. SS có cơ hội khả thi lớn nhất (đỏ = thấp hơn trung vị Miền)')+T5+`</div>`;
}
const topN=(arr,key,n)=>arr.slice().sort((p,q)=>q[key]-p[key]).slice(0,n);
const br=t=>esc(t).replace(/\n/g,'<br>');
function plans(c,hv,cb,cat,nb,g){
  const D=drv(), asms=(S.asm==='all'?ASMS_():[S.asm]), out=[];
  asms.forEach((a,i)=>{
    const keep=S.asm; S.asm=a; let wk='—'; try{const ct=cats(); if(ct.length)wk=ct[0].n+' ('+nf(ct[0].g*100,1)+'% so T10 cùng kỳ)';}finally{S.asm=keep;}
    const rows=D.R.filter(x=>x.asm===a), srn=Math.max(1,srCount(a)), cA=core(a), rem=Math.max(1,cA.rem);
    const o={mcp:0,so:0,pc:0,li:0,aso:0,B:0}; rows.forEach(x=>{o.mcp+=x.mcp;o.so+=x.m.so;o.pc+=x.m.pc;o.li+=x.m.li;o.aso+=x.m.aso;o.B+=x.B;});
    const l={cov:o.aso/o.mcp,frq:o.pc/o.aso,lp:o.li/o.pc,spl:o.so/o.li};
    const gl={frq:0,lp:0,spl:0}, who={frq:[],lp:[],spl:[]}; rows.forEach(x=>{const q=gain(x); if(q.focus){gl[q.focus]+=q.all; who[q.focus].push([x,q.all]);}});
    const hc=par('hc')/100, nm=k=>who[k].sort((p,q)=>q[1]-p[1]).slice(0,3).map(([x,v])=>x.ss+' ('+nf(k==='spl'?x.L[k]/1e3:x.L[k],k==='spl'?0:2)+')').join(', ');
    const tg={frq:nf(D.P50.frq,2),lp:nf(D.P50.lp,2),spl:nf(D.P50.spl/1e3,0)+' nghìn'};
    const act={
      lp:`LPPC: ${who.lp.length} SS dưới trung vị Miền ${tg.lp} (thấp nhất: ${nm('lp')}). SR chào thêm 1 line vào mỗi đơn, ưu tiên ngành yếu nhất của ASM là ${wk}; SS kèm SR trực tiếp. (+${ty(gl.lp*hc)} tỷ sau hệ số)`,
      spl:`SO/line: ${who.spl.length} SS dưới trung vị Miền ${tg.spl} (thấp nhất: ${nm('spl')}). Chào quy cách thùng/lốc lớn; đơn nhỏ đẩy lên ngưỡng combo 800K. (+${ty(gl.spl*hc)} tỷ sau hệ số)`,
      frq:`PC/ASO: ${who.frq.length} SS dưới trung vị Miền ${tg.frq} (thấp nhất: ${nm('frq')}). Lập lịch thăm lại tuần 2 và tuần 3 cho quầy mới mua đúng 1 đơn. (+${ty(gl.frq*hc)} tỷ sau hệ số)`};
    const top=['lp','spl','frq'].filter(k=>who[k].length>0).sort((p,q)=>gl[q]-gl[p]).slice(0,2).map(k=>act[k]);
    const gA=gp11local(a), h=hvLocal(a);
    const lines=[...top,
      `Quầy rơi: thăm hoặc gọi lại ${nf(gA.drop,0)} quầy (SO kỳ trước ${ty(gA.dropSO)} tỷ) trong 5 ngày công đầu, bình quân ${nf(gA.drop/srn/5,1)} quầy/SR/ngày, theo danh sách ở khối 4.`,
      `Hội viên: SS chốt ${nf(h.sap,0)} KH sắp đạt NV1 (còn thiếu ${nf(h.sapGap/1e6,0)} triệu) và ${nf(h.nv1x,0)} KH đạt NV1 chưa đạt NV2, theo danh sách ở tab Hội viên Masan.`];
    const L=ladderOf(a);
    out.push(['asm'+i,lab(a),lines.join('\n'),'ASM '+(SHORT[a]||a)+' · SS · SR',`Khả thi thêm ${ty(L.adj)} tỷ (${pc(L.fc,L.c.tg)} → ${pc(L.scen,L.c.tg)}); còn thiếu ${ty(Math.max(0,L.gap))} tỷ cần quyết định riêng`,'Chốt việc 15/11 · kiểm tra 21/11 và 28/11']);
  });
  return out;
}
function gp11local(a){const o={drop:0,dropSO:0}; GP11.rows.forEach(r=>{ if(srOf(r[0])[2]!==a)return; o.drop+=r[4]; o.dropSO+=r[5];}); return o;}
function hvLocal(a){const o={sap:0,sapGap:0,nv1x:0}; HVT11.rows.forEach(r=>{ if(HVT11.sr[r[0]][2]!==a)return; const base=r[6],ds=r[5],t=r[3];
  const m1=base>0&&ds/base>=0.95, b=[r[10],r[11],r[12],r[13]], s4=b[0]+b[1]+b[2]+b[3], nv2=t===1?b.every(x=>x>=150000):s4>=500000;
  if(m1&&!nv2)o.nv1x++; if(!m1&&base>0&&(0.95*base-ds)<=0.3*base){o.sap++;o.sapGap+=0.95*base-ds;}}); return o;}
function block4(c,hv,cb,cat,nb,g){
  const P=plans(c,hv,cb,cat,nb,g); const opts=['Chưa làm','Đang làm','Xong'];
  return `<div style="overflow-x:auto"><table class="t8asmtbl"><thead><tr><th style="${THL}">ASM</th><th style="${THL}">Việc cụ thể (số lấy từ dữ liệu)</th><th style="${THL}">Phụ trách</th><th style="${THL}">Kết quả kỳ vọng (khả thi)</th><th style="${THL}">Hạn</th><th style="${THL}">Trạng thái</th></tr></thead><tbody>`+
  P.map(p=>{const cur=LS.g('st|'+p[0])||opts[0]; const bg=cur==='Xong'?'#d1fae5':cur==='Đang làm'?'#fef3c7':'#f1f5f9';
    return `<tr><td style="text-align:left;white-space:normal;min-width:130px"><b>${esc(p[1])}</b></td><td style="text-align:left;white-space:normal;min-width:420px">${br(p[2])}</td><td style="text-align:left;white-space:normal">${esc(p[3])}</td><td style="text-align:left;white-space:normal;min-width:200px">${esc(p[4])}</td><td style="text-align:left;white-space:normal">${esc(p[5])}</td><td><select data-gpst="${p[0]}" style="border:1px solid #38BDF8;border-radius:6px;padding:4px 6px;background:${bg};font:inherit;color:#0f172a">${opts.map(o=>`<option${o===cur?' selected':''}>${o}</option>`).join('')}</select></td></tr>`;}).join('')+`</tbody></table></div>`+blockSheet();
}
/* phiếu giao việc theo SS */
function blockSheet(){
  const D=drv(), rem=Math.max(1,D.rem), rows=D.R.filter(x=>sc(x.asm)).map(x=>{const r=ssTier(x),o=ssAgg(x); const sr=GP11.rows.filter(q=>{const m=srOf(q[0]);return m[2]===x.asm&&m[4]===x.ss;}).length||1;
    const so=x.m.so, curD=so/D.d, feas=(x.B+r.tot)/rem, tg=(agg().ss.find(z=>z.asm===x.asm&&z.ss===x.ss)||{}).tg||0, need=rem?Math.max(0,tg-so)/rem:0;
    return {x,r,o,sr,curD,feas,need,tg};}).sort((p,q)=>(q.need-q.feas)-(p.need-p.feas));
  const hv=(x)=>hvCb(x);
  const body=rows.map(({x,r,o,sr,curD,feas,need})=>{const h=hv(x), lt=D.P50.lp, dl=Math.max(0,lt-x.L.lp);
    return `<tr><td style="text-align:left">${esc(SHORT[x.asm]||x.asm)}</td><td style="text-align:left">${esc(x.npp)}</td><td style="text-align:left"><b>${esc(x.ss)}</b></td><td>${sr}</td><td>${nf(curD/1e6,0)}</td><td><b>${nf(need/1e6,0)}</b></td><td>${nf(feas/1e6,0)}</td><td style="${need>feas?'color:#991b1b;font-weight:700':'color:#065f46;font-weight:700'}">${need>feas?nf((need-feas)/1e6,0):'Đủ'}</td><td>${nf(o.drop/sr/5,1)}</td><td>${nf(x.L.lp,2)} → ${nf(Math.max(x.L.lp,lt),2)}</td><td>${nf(dl*x.m.pc/D.d/sr,1)}</td><td>${nf(h.sapN,0)}</td><td>${nf(h.more/sr/rem,2)}</td></tr>`;}).join('');
  return `<div style="margin:14px 0 4px;font-weight:700;color:#0369A1">Phiếu giao việc theo SS (xếp theo SS còn thiếu nhiều nhất so với mức khả thi)</div><div style="overflow-x:auto;max-height:520px"><table class="t8asmtbl"><thead><tr><th style="${THL}">ASM</th><th style="${THL}">NPP</th><th style="${THL}">SS</th><th style="${TH}">Số SR</th><th style="${TH}">SO/ngày hiện (tr)</th><th style="${TH}">SO/ngày cần (tr)</th><th style="${TH}">SO/ngày khả thi (tr)</th><th style="${TH}">Còn thiếu/ngày (tr)</th><th style="${TH}">Quầy rơi gọi lại / SR / ngày (5 ngày đầu)</th><th style="${TH}">LPPC hiện → mục tiêu</th><th style="${TH}">Line thêm / SR / ngày</th><th style="${TH}">KH hội viên sắp đạt cần chốt</th><th style="${TH}">KH nhận combo thêm / SR / ngày</th></tr></thead><tbody>${body}</tbody></table></div><div class="pnote" style="margin-top:6px">SO/ngày cần = (chỉ tiêu SS − SO MTD) ÷ ngày công còn lại. SO/ngày khả thi = giữ đà + cơ hội đã nhân hệ số thực thi. Mục tiêu LPPC = trung vị Miền (${nf(D.P50.lp,2)}). “Còn thiếu” cần ASM xử lý riêng (điều SR kèm cặp, đơn lớn theo NPP), không nằm trong các việc trên.</div>`;
}
/* ---- điểm nóng: NPP / SS / quầy cụ thể ---- */
function block4b(c){
  const A=agg(), N=topN(A.npp.filter(x=>sc(x.asm)),'short',8), S4=topN(A.ss.filter(x=>sc(x.asm)),'short',10);
  const lh=(h,l)=>`<th style="${l?THL:TH}">${h}</th>`;
  const t1=`<table class="t8asmtbl"><thead><tr>${lh('ASM',1)}${lh('NPP',1)}${lh('SO MTD (tỷ)')}${lh('%Đạt')}${lh('SO/ngày hiện → cần (tỷ)')}${lh('Thiếu dự kiến (tỷ, ước tính)')}</tr></thead><tbody>`+N.map(x=>`<tr><td style="text-align:left">${esc(SHORT[x.asm]||x.asm)}</td><td style="text-align:left">${esc(x.npp)}</td><td>${ty(x.so)}</td><td><b>${pc(x.so,x.tg)}</b></td><td>${ty(x.cur)} → ${ty(x.need)}</td><td><b>${ty(x.short)}</b></td></tr>`).join('')+`</tbody></table>`;
  const t2=`<table class="t8asmtbl"><thead><tr>${lh('ASM',1)}${lh('NPP',1)}${lh('SS',1)}${lh('%Đạt')}${lh('Thiếu dự kiến (tỷ)')}${lh('Quầy rơi (SO kỳ trước)')}${lh('Quầy MCP đã mua T11')}${lh('HV sắp đạt (thiếu, tr)')}</tr></thead><tbody>`+S4.map(x=>`<tr><td style="text-align:left">${esc(SHORT[x.asm]||x.asm)}</td><td style="text-align:left">${esc(x.npp)}</td><td style="text-align:left"><b>${esc(x.ss)}</b></td><td>${pc(x.so,x.tg)}</td><td><b>${ty(x.short)}</b></td><td>${nf(x.drop,0)} (${ty(x.dropSO)} tỷ)</td><td>${nf(x.srv,0)}/${nf(x.srn,0)} (${pc(x.srv,x.srn)})</td><td>${nf(x.hv,0)} (${nf(x.hvGap/1e6,0)})</td></tr>`).join('')+`</tbody></table>`;
  const Q=GP11.top.filter(r=>sc(srOf(r[0])[2])).sort((p,q)=>q[3]-p[3]).slice(0,10);
  const t3=`<table class="t8asmtbl"><thead><tr>${lh('Quầy',1)}${lh('Mã',1)}${lh('SS',1)}${lh('NPP',1)}${lh('SO kỳ trước (T10 01–29/10, tr)')}</tr></thead><tbody>`+Q.map(r=>{const m=srOf(r[0]);return `<tr><td style="text-align:left">${esc(r[2])}</td><td style="text-align:left">${esc(r[1])}</td><td style="text-align:left">${esc(m[4])}</td><td style="text-align:left">${esc(m[3])}</td><td>${nf(r[3]/1e6,1)}</td></tr>`;}).join('')+`</tbody></table>`;
  const sub=t=>`<div style="margin:12px 0 4px;font-weight:700;color:#0369A1">${t}</div><div style="overflow-x:auto">`;
  return sub('NPP thiếu nhiều nhất so với chỉ tiêu (thiếu dự kiến = chỉ tiêu − dự kiến giữ đà)')+t1+'</div>'+sub('SS cần can thiệp trước: quầy rơi, ĐDKD chưa phát sinh đơn, hội viên sắp đạt')+t2+`</div><div class="pnote" style="margin-top:6px">Quầy rơi = quầy mua trong 01–29/10 nhưng chưa mua trong 01–30/11. Quầy MCP đã mua = quầy có đơn T11 trên tổng quầy MCP của SS. Số quầy theo MCP T11 và raw đơn hàng.</div>`+sub('10 quầy rơi có SO kỳ trước lớn nhất (danh sách gọi/thăm trước)')+t3+'</div>';
}
/* ---- cơ hội định lượng (giả định sửa được) ---- */
function opps(c,k){
  const g=gp11(), hs=hvStat(), hm=hvMore(), cb=comboOff(), cat=cats(), b=BM(), rem=c.rem, nb=nbScope();
  const R=[];
  R.push({id:'wb',t:'Quầy rơi: đã mua đầu T10, chưa mua đầu T11',n:g.drop,u:'quầy',base:`SO kỳ trước ${ty(g.dropSO)} tỷ. Tham chiếu T10: ${nf(b.late_rate*100,1)}% quầy chưa mua đầu tháng vẫn mua cuối tháng (phần này đã nằm trong dự kiến giữ đà)`,pr:[['lift','Tăng tỷ lệ mua lại thêm (điểm %)']],est:g.drop*par('lift')/100*b.late_avg,how:`quầy × điểm % tăng thêm × SO bình quân/quầy mua lại cuối tháng T10 (${nf(b.late_avg/1e6,2)} tr)`});
  R.push({id:'idle',t:'Quầy MCP chưa mua cả hai kỳ (đầu T10 và đầu T11)',n:Math.max(0,(g.mcp-g.a11)-g.drop),u:'quầy',base:'quầy trong MCP chưa có đơn ở cả hai kỳ so sánh',pr:[['lift2','Tăng tỷ lệ phát sinh thêm (điểm %)']],est:Math.max(0,(g.mcp-g.a11)-g.drop)*par('lift2')/100*b.late_avg,how:`quầy × điểm % × SO bình quân/quầy (${nf(b.late_avg/1e6,2)} tr)`});
  R.push({id:'dor',t:'Quầy Off 2 tháng liền không mua (T9–T10)',n:nb.v,u:'quầy',base:'số từ dữ liệu T9–T10 (mới nhất có sẵn); có thể trùng với hai dòng trên',pr:[['dor','Đánh thức được (%)']],est:nb.v*par('dor')/100*b.late_avg,how:`quầy × % đánh thức × SO bình quân/quầy (${nf(b.late_avg/1e6,2)} tr)`});
  const more=Math.max(0,Math.round(0.35*cb.n-cb.nhan)), up=Math.max(0,b.ord_combo-b.ord_non);
  R.push({id:'cmb',t:'Nâng KH L1 Off nhận combo lên 35%',n:more,u:'KH cần thêm',base:`hiện ${pc(cb.nhan,cb.n)}; đơn có combo bình quân ${nf(b.ord_combo/1e6,2)} tr so với ${nf(b.ord_non/1e6,2)} tr đơn không combo (chênh ${nf(up/1e6,2)} tr, có thể do KH vốn mua lớn)`,pr:[['cmb','Phần chênh đơn thực sự do combo (%)']],est:more*up*par('cmb')/100,how:'KH cần thêm × chênh giá trị đơn × % do combo tạo ra (1 đơn/KH)'});
  R.push({id:'hvs',t:'Hội viên sắp đạt NV1 (thiếu ≤30% chỉ tiêu nền)',n:hs.sap,u:'KH',base:`tổng DS còn thiếu để đạt 95% nền: ${ty(hm.sapGap)} tỷ`,pr:[['hvs','KH bù đủ phần thiếu (%)']],est:hm.sapGap*par('hvs')/100,how:'DS còn thiếu × % KH bù đủ (phần này có thể đã nằm trong nhịp mua thường)'});
  R.push({id:'hvc',t:'Hội viên chưa mua T11',n:hs.chua,u:'KH',base:`tổng chỉ tiêu nền của nhóm này ${ty(hm.chuaBase)} tỷ`,pr:[['hvc','KH mua được (%)'],['hvb','Mua bằng % nền']],est:hm.chuaBase*par('hvc')/100*par('hvb')/100,how:'chỉ tiêu nền × % KH mua được × % nền mua được trong tháng'});
  return R;
}
function nbScope(){const o={v:0}; Object.keys(SNAP.nb).forEach(a=>{if(sc(a))o.v+=SNAP.nb[a];}); return o;}
function block5(c,k,gap){
  const R=opps(c,k), L1=ladder(); let t=L1.t1; R.forEach(r=>{t+=r.est;});
  const hc=par('hc')/100, adj=t*hc, fcs=forecast(c,k.k), scen=fcs+adj;
  const rows=R.map(r=>`<tr><td style="text-align:left;white-space:normal;min-width:210px"><b>${esc(r.t)}</b></td><td><b>${nf(r.n,0)}</b> ${r.u}</td><td style="text-align:left;white-space:normal;min-width:220px">${esc(r.base)}</td><td style="text-align:left;white-space:normal">${r.pr.map(p=>`<div style="margin-bottom:3px">${esc(p[1])}: ${parIn(p[0])}</div>`).join('')}</td><td><b>${ty(r.est)}</b></td><td style="text-align:left;white-space:normal;min-width:200px;font-size:11.5px;color:#475569">${esc(r.how)}</td></tr>`).join('')+`<tr><td style="text-align:left;white-space:normal"><b>Bậc 1: SS dưới trung vị Miền kéo lên trung vị (PC/ASO, LPPC, SO/line)</b></td><td></td><td style="text-align:left;white-space:normal">tính ở khối 5C theo từng SS</td><td style="text-align:left">mức đích = trung vị Miền</td><td><b>${ty(L1.t1)}</b></td><td style="text-align:left;font-size:11.5px;color:#475569">SO còn lại của SS × phần chênh đến trung vị</td></tr>`;
  return `<div style="overflow-x:auto"><table class="t8asmtbl"><thead><tr><th style="${THL}">Cơ hội</th><th style="${TH}">Số lượng (live)</th><th style="${THL}">Cơ sở số liệu</th><th style="${THL}">Giả định (sửa được)</th><th style="${TH}">Ước tính SO thêm (tỷ)</th><th style="${THL}">Cách tính</th></tr></thead><tbody>${rows}<tr class="tot"><td style="text-align:left"><b>Cộng thô các cơ hội</b></td><td></td><td style="text-align:left;white-space:normal">các dòng có thể chồng nhau (một quầy nằm ở nhiều dòng)</td><td style="text-align:left">Hệ số thận trọng (loại trùng, thực thi thấp hơn kế hoạch): ${parIn('hc')}%</td><td><b>${ty(adj)}</b></td><td style="text-align:left;font-size:11.5px">cộng thô ${ty(t)} tỷ × hệ số thận trọng</td></tr></tbody></table></div>`+
  `<div style="margin-top:10px" class="kpis"><div class="kpi" style="border-top:3px solid #38BDF8"><div class="k-lab">Dự kiến giữ đà (ước tính)</div><div class="k-val">${ty(fcs)} tỷ</div><div class="k-sub">${pc(fcs,c.tg)} chỉ tiêu</div></div><div class="kpi" style="border-top:3px solid #0EA5E9"><div class="k-lab">+ Cơ hội sau thận trọng (ước tính)</div><div class="k-val">${ty(adj)} tỷ</div><div class="k-sub">${pc(adj,c.tg)} chỉ tiêu</div></div><div class="kpi" style="border-top:3px solid #0369A1"><div class="k-lab">Kịch bản thực tế (ước tính)</div><div class="k-val">${ty(scen)} tỷ</div><div class="k-sub">${pc(scen,c.tg)} chỉ tiêu</div></div><div class="kpi" style="border-top:3px solid ${scen>=c.tg?'#16a34a':'#d97706'}"><div class="k-lab">${scen>=c.tg?'Vượt chỉ tiêu':'Còn thiếu so với 100%'}</div><div class="k-val">${ty(Math.abs(c.tg-scen))} tỷ</div><div class="k-sub">${scen>=c.tg?'':'cần thêm '+ty((c.tg-scen)/Math.max(1,c.rem))+' tỷ mỗi ngày công, ngoài các cơ hội trên'}</div></div></div>`+
  `<div class="pnote" style="margin-top:6px">Tất cả là <b>ước tính</b>. Số lượng và cơ sở là số live từ dữ liệu; giả định là ô sửa được (lưu trên trình duyệt). Tham chiếu tỷ lệ mua lại lấy từ T10: ${nf(BM().late_rate*100,1)}% quầy chưa mua trong 10 ngày đầu vẫn mua sau đó, SO bình quân ${nf(BM().late_avg/1e6,2)} tr/quầy. Nếu kịch bản còn thiếu, phần thiếu cần quyết định thêm (đẩy đơn lớn theo ngành, chương trình, nhân lực), không nên coi là đã có.</div>`;
}
/* ---- timeline triển khai ---- */
function block7(c,k){
  const g=gp11(), b=BM(), R=opps(c,k), rate=b.late_rate+par('lift')/100, rem=c.rem, last=Number(T11_META.last_date.split('/')[0]);
  const wds=mocDates().map(x=>Math.max(0,x.wd-c.d)/Math.max(1,rem));     // tỷ lệ tiến độ ngày công còn lại tại mỗi mốc
  const rw=i=>nf(g.drop*rate*wds[i],0);
  const hv=hvStat(), cb=comboOff(), more=Math.max(0,Math.round(0.35*cb.n-cb.nhan));
  const rows=[
   [(last>=30?'1/12':(last+1)+'/11'),'Chốt kế hoạch: họp ASM, chia danh sách quầy rơi, hội viên sắp đạt, KH gần ngưỡng combo theo SS/SR từ dashboard','RSM · 5 ASM','100% SS nhận danh sách; ASM chốt cam kết trong tab',`Cam kết toàn Miền ≥ dự kiến giữ đà ${ty(forecast(core('all'),k.k))} tỷ`],
   [(last>=14?'1–14/11 (đã qua)':(last+2)+'–14/11'),'Giai đoạn 1: thăm/gọi quầy rơi có SO kỳ trước lớn; chốt đơn cho KH hội viên sắp đạt','SS · SR · ASM',`Quầy rơi mua lại lũy kế ≥ ${rw(0)} quầy; ${nf(hv.sap,0)} KH hội viên sắp đạt được chốt đơn`,'Mốc 14/11: SO lũy kế ≥ '+ty(core('all').mtd+core('all').need*(mocDates()[0].wd-c.d))+' tỷ'],
   ['15–21/11','Giai đoạn 2: chào combo cho KH Off gần ngưỡng đơn 800K; dồn Gia vị, Mì; HPC rà tồn và trưng bày; đánh thức quầy 2 tháng không mua','ĐDKD · SS · NPP',`KH Off nhận combo thêm ≥ ${nf(more*wds[1],0)} (lũy kế); quầy rơi mua lại lũy kế ≥ ${rw(1)}`,'Mốc 21/11: SO lũy kế ≥ '+ty(core('all').mtd+core('all').need*(mocDates()[1].wd-c.d))+' tỷ · nhập chỉ tiêu T12 trước 25/11'],
   ['22–28/11','Giai đoạn 3: dồn KH hội viên đạt NV1 và NV2 (thiếu nhãn), chốt đơn lớn cuối tuần; ASM rà NPP còn hụt, điều SR kèm cặp','ASM · SS',`${nf(hv.sap,0)} KH sắp đạt NV1 chuyển thành đạt; quầy rơi mua lại lũy kế ≥ ${rw(2)}`,'Mốc 28/11: SO lũy kế ≥ '+ty(core('all').mtd+core('all').need*(mocDates()[2].wd-c.d))+' tỷ'],
   ['29–30/11','Chốt tháng: đối chiếu đơn NPP và số cuối ngày; chốt danh sách kéo sang T12','RSM · ASM · NPP',`Quầy rơi mua lại ≥ ${rw(3)}; chốt xong danh sách kéo sang T12`,'Chốt 30/11: SO ≥ '+ty(core('all').tg)+' tỷ (chỉ tiêu)']];
  return `<div style="overflow-x:auto"><table class="t8asmtbl"><thead><tr><th style="${THL}">Thời gian</th><th style="${THL}">Việc triển khai</th><th style="${THL}">Phụ trách</th><th style="${THL}">KPI đầu việc (số live)</th><th style="${THL}">Mốc kết quả</th></tr></thead><tbody>`+rows.map(r=>`<tr><td style="text-align:left;white-space:nowrap"><b>${r[0]}</b></td><td style="text-align:left;white-space:normal;min-width:300px">${esc(r[1])}</td><td style="text-align:left;white-space:normal">${esc(r[2])}</td><td style="text-align:left;white-space:normal;min-width:240px">${esc(r[3])}</td><td style="text-align:left;white-space:normal;min-width:200px">${esc(r[4])}</td></tr>`).join('')+`</tbody></table></div><div class="pnote" style="margin-top:6px">Mục tiêu quầy rơi mua lại = tỷ lệ mua lại tham chiếu T10 (${nf(BM().late_rate*100,1)}%) cộng ${nf(par('lift'),0)} điểm % (giả định ở khối cơ hội), chia theo tỷ lệ ngày công còn lại. Mốc SO là ước tính theo đường về đích ở khối 3.</div>`;
}
/* ---- KPI hằng ngày theo ASM ---- */
function block8(k){
  const b=BM(), A=['all'].concat(ASMS_()); const rate=b.late_rate+par('lift')/100;
  const rows=A.map(a=>{const c=core(a); const rws=T11.filter(r=>a==='all'||r.asm===a); const pcD=rws.reduce((t,r)=>t+((r.v['a|all']||{}).pc||0),0)/c.d;
    let srn=0,drop=0; GP11.rows.forEach(r=>{const m=srOf(r[0]); if(a!=='all'&&m[2]!==a)return; if(r[1]>0)srn++; drop+=r[4];});
    const mul=c.cur?c.need/c.cur:0, add=(c.need-c.cur);
    return `<tr${a==='all'?' class="tot"':''}><td style="text-align:left;white-space:nowrap">${esc(lab(a))}</td><td>${ty(c.cur)}</td><td><b>${ty(c.need)}</b></td><td><b>${c.cur?(mul>=1?'+':'')+nf((mul-1)*100,1)+'%':'—'}</b></td><td>${nf(srn,0)}</td><td>${srn?nf(Math.max(0,add)/srn/1e6,2):'—'}</td><td>${nf(pcD,0)}</td><td>${nf(pcD*mul,0)}</td><td>${nf(drop*rate/Math.max(1,c.rem),0)}</td><td>${srn?nf(drop*rate/Math.max(1,c.rem)/srn,1):'—'}</td></tr>`;}).join('');
  return `<div style="overflow-x:auto"><table class="t8asmtbl"><thead><tr><th style="${THL}">Phạm vi</th><th style="${TH}">SO/ngày hiện tại (tỷ)</th><th style="${TH}">SO/ngày cần (tỷ)</th><th style="${TH}">Cần tăng</th><th style="${TH}">Số ĐDKD (có MCP)</th><th style="${TH}">Cần thêm / ĐDKD / ngày (tr)</th><th style="${TH}">PC/ngày hiện tại</th><th style="${TH}">PC/ngày cần (ước tính)</th><th style="${TH}">Quầy rơi cần mua lại / ngày</th><th style="${TH}">Mỗi ĐDKD / ngày</th></tr></thead><tbody>${rows}</tbody></table></div><div class="pnote" style="margin-top:6px">PC/ngày cần là <b>ước tính</b>: giữ nguyên số line/PC và giá trị/line hiện tại, SO tăng thì PC tăng cùng tỷ lệ. Quầy rơi cần mua lại/ngày theo mục tiêu ở khối timeline.</div>`;
}
function block6(c,cam){
  const ct=pn(LS.g('t12|ct')), nd=pn(LS.g('t12|nd')); const need=(ct!=null&&nd)?ct*1e9/nd:null;
  const cd=cam*1e9/c.D, up=(need!=null&&cd)?need/cd-1:null;
  const apl=(l,v)=>`<td><b>${ty(v)}</b>${nd?`<div class="k-sub">cần ${ty(v/nd)} tỷ/ngày</div>`:''}</td>`;
  return `<div class="kpis" style="grid-template-columns:repeat(4,1fr)">`+
   `<div class="kpi" style="border-top:3px solid #0EA5E9"><div class="k-lab">Chỉ tiêu SO T12 (tỷ) <span style="color:#dc2626">· ANH ĐIỀN</span></div><div style="margin-top:6px">${inp('t12|ct',ct==null?'':nf(ct,2),'nhập tỷ',130)}</div></div>`+
   `<div class="kpi" style="border-top:3px solid #0EA5E9"><div class="k-lab">Số ngày công T12 <span style="color:#dc2626">· ANH ĐIỀN</span></div><div style="margin-top:6px">${inp('t12|nd',nd==null?'':nf(nd,0),'nhập ngày',130)}</div></div>`+
   card('SO/ngày cần T12',need==null?'—':ty(need)+' tỷ',need==null?'điền chỉ tiêu và ngày công để tính':'chỉ tiêu ÷ ngày công')+
   card('Mức tăng so với SO/ngày T11 cam kết',up==null?'—':(up>=0?'+':'')+nf(up*100,1)+'%','SO/ngày T11 cam kết = '+ty(cd)+' tỷ (cam kết '+nf(cam,2)+' tỷ ÷ '+c.D+' ngày công)')+`</div>`+
   `<div style="overflow-x:auto;margin-top:10px"><table class="t8asmtbl"><thead><tr><th style="${THL}">AP Quý 4 · tháng 12 (tham chiếu)</th><th style="${TH}">E (tỷ)</th><th style="${TH}">HE (tỷ)</th><th style="${TH}">O (tỷ)</th></tr></thead><tbody>${['all'].concat(ASMS_()).map(a=>{const ap=apq(a);return `<tr${a==='all'?' class="tot"':''}><td style="text-align:left">${esc(lab(a))}</td>${apl('E',ap.e)}${apl('HE',ap.he)}${apl('O',ap.o)}</tr>`;}).join('')}</tbody></table></div><div class="pnote" style="margin-top:6px">E/HE/O lấy từ chỉ tiêu AP Quý 4 (tháng 12) có sẵn trong dashboard. Chưa điền chỉ tiêu T12 thì các ô tính toán để trống, không lỗi.</div>`;
}
function build(){
  const c=core(S.asm), k=accel(), hv=hvStat(), cb=comboOff(), cat=cats(), g=gp11();
  const nb=nbScope(); nb.by={}; Object.keys(SNAP.nb).forEach(a=>{if(sc(a))nb.by[a]=SNAP.nb[a];});
  const b2=block2(k), gap=Math.max(0,c.tg-(S.asm==='all'?b2.fc:forecast(c,k.k)));
  return {c,k,hv,cb,cat,nb,b2,gap,g};
}
function body(m){
  const {c,k,hv,cb,cat,nb,b2,gap,g}=m;
  const sec=(n,t,inner,note)=>`<div class="panel" style="margin-top:14px;border-top:3px solid #0EA5E9"><div class="tbl-head"><div>${H(n+'. '+t)}${note?` <span class="pnote" style="display:inline">${note}</span>`:''}</div></div>${inner}</div>`;
  return sec(1,'Hiện trạng · '+esc(lab(S.asm)),block1(c,k))+
   sec(2,'Dự kiến và cam kết theo ASM',b2.html+`<div class="pnote" style="margin-top:6px">Dự kiến (<b>ước tính</b>) = SO MTD + SO/ngày hiện tại × hệ số tăng tốc (${nf(k.k,2)}) × ngày công còn lại (${c.rem}). Hệ số lấy từ T10 toàn Miền và áp cho mọi ASM. Cam kết mặc định bằng dự kiến, sửa ô để nhập cam kết (lưu trên trình duyệt). Tổng SO/ngày cần của 5 ASM = ${ty(b2.needSum)} tỷ, bằng Toàn Miền ${ty(b2.needAll)} tỷ.</div>`)+
   sec(3,'Mốc theo tuần · '+esc(lab(S.asm)),block3(c))+
   sec(4,'Điểm nóng: NPP, SS và quầy cần xử lý trước · '+esc(lab(S.asm)),block4b(c))+
   sec(5,'Đòn bẩy SO: ASO · PC · LPPC · Hội viên · Combo, khoan sâu NPP/SS · '+esc(lab(S.asm)),blockDrv(c),'cơ hội theo chỉ số, ước tính')+
   sec(6,'Giải pháp cụ thể',block4(c,hv,cb,cat,nb,g),'việc, phụ trách, KPI live, hạn · trạng thái lưu trên trình duyệt')+
   sec(7,'Cơ hội định lượng, giả định sửa được và kịch bản · '+esc(lab(S.asm)),block5(c,k,gap))+
   sec(8,'Timeline triển khai',block7(c,k),'theo ngày công còn lại')+
   sec(9,'KPI theo dõi hằng ngày theo ASM',block8(k))+
   sec(10,'Tháng 12 · Toàn Miền',block6(core('all'),b2.cam));
}
function render(){
  const pg=document.getElementById('pgGp'); if(!pg||!SNAP||typeof T11==='undefined')return;
  let host=document.getElementById('gpHost'); if(!host){host=document.createElement('div');host.id='gpHost';pg.appendChild(host);}
  const A=ASMS_(); const m=build();
  host.innerHTML=`<div class="panel" style="margin-top:14px;border-top:3px solid #0EA5E9"><div class="t8norm" style="margin-bottom:8px"><b>Ngày cắt dữ liệu:</b> SO T11 đến hết <b>${T11_META.last_date}</b> (${T11_META.mtd_days}/${T11_META.days_total} ngày công) · Hội viên đến hết ${HVT11.meta.asof} · Tăng DS đến hết ${TDS11.meta.asof} · Combo đến ${COMBO11.meta.asof} · SO T7–T10 và AP Quý 4 là số đã chốt trong dashboard.</div>
   <div class="flt2" style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-end"><div class="fg"><label>Phạm vi</label><div class="seg" id="gpScope"><button data-v="all">Toàn Miền</button>${A.map(a=>`<button data-v="${esc(a)}">${esc(lab(a))}</button>`).join('')}</div></div><div style="flex:1"></div><button type="button" class="v3btn on" id="gpPrint" style="height:34px;padding:0 14px">🖨 Xuất 1 trang họp ASM</button></div></div>`+body(m);
  [...host.querySelectorAll('#gpScope button')].forEach(b=>b.classList.toggle('on',b.dataset.v===S.asm));
  host.querySelector('#gpScope').onclick=e=>{const b=e.target.closest('button');if(b){S.asm=b.dataset.v;render();}};
  host.querySelector('#gpPrint').onclick=openPrint;
  host.querySelectorAll('input[data-gp]').forEach(i=>{i.onchange=()=>{const [t,id]=i.dataset.gp.split('|'); const v=pn(i.value);
    if(t==='cam'){ if(v==null)LS.d('cam:'+id); else LS.s('cam:'+id,String(v)); }
    else LS.s(i.dataset.gp,v==null?'':String(v)); render();};});
  host.querySelectorAll('input[data-gpt]').forEach(i=>{i.onchange=()=>{LS.s(i.dataset.gpt,i.value);};});
  host.querySelectorAll('select[data-gpst]').forEach(s=>{s.onchange=()=>{LS.s('st|'+s.dataset.gpst,s.value);render();};});
}
/* ---- Xuất 1 trang họp ASM (dùng khung in sẵn #v3print / .v3pp) ---- */
function printHtml(a){
  const keep=S.asm; S.asm=a;
  try{
    const m=build(), {c,k,hv,cb,cat,nb,g}=m; const P=plans(c,hv,cb,cat,nb,g); const warn=c.need>c.mx&&c.mx>0;
    const kp=(l,v,s)=>`<div class="pk"><div class="l">${l}</div><div class="v">${v}</div><div class="s">${s||''}</div></div>`;
    const cam=a==='all'?m.b2.cam:camVal(a,forecast(c,k.k));
    const mo=mocDates().map(x=>{const w=Math.max(x.wd,c.d),so=c.mtd+c.need*(w-c.d);return `<tr><td>${x.d}/11</td><td>${x.wd}/${c.D}</td><td>${ty(so)}</td><td>${pc(so,c.tg)}</td></tr>`;}).join('');
    return `<div class="v3pp"><div class="pph"><div><div class="eb">Masan Consumer · Kênh GT · Miền Trung</div><h1>Họp ASM · Giải pháp T11–T12 <small>${esc(lab(a))}</small></h1></div><div class="meta">SO T11 đến hết ${T11_META.last_date}<br>ngày công ${c.d}/${c.D}</div></div>`+
     `<h2>1. Hiện trạng</h2><div class="pks">${kp('SO MTD',ty(c.mtd)+' tỷ',pc(c.mtd,c.tg)+' chỉ tiêu '+ty(c.tg)+' tỷ')}${kp('SO/ngày hiện tại',ty(c.cur)+' tỷ','cần '+ty(c.need)+' tỷ để đạt 100%')}${kp('Ngày công còn lại',c.rem,'time gone '+pc(c.d,c.D))}${kp('Dự kiến giữ đà (ước tính)',ty(forecast(c,k.k))+' tỷ',pc(forecast(c,k.k),c.tg)+' · hệ số '+nf(k.k,2))}${kp('Cam kết',nf(cam,2)+' tỷ',pc(cam*1e9,c.tg)+' chỉ tiêu')}${kp('SO/ngày cao nhất T7–T10',ty(c.mx)+' tỷ',warn?'⚠ cần cao hơn '+nf((c.need/c.mx-1)*100,1)+'%':'trong khả năng')}</div>`+
     `<h2>2. Mốc theo tuần (ước tính theo đường về đích)</h2><table class="pt"><thead><tr><th>Mốc</th><th>Ngày công</th><th>SO lũy kế (tỷ)</th><th>%Đạt chỉ tiêu</th></tr></thead><tbody>${mo}</tbody></table>`+
     `<h2>3. Giải pháp</h2><table class="pt"><thead><tr><th>Giải pháp</th><th>Phụ trách</th><th>KPI đo</th><th>Hạn</th><th>Trạng thái</th></tr></thead><tbody>${P.map(p=>`<tr><td><b>${esc(p[1])}</b><br>${br(p[2])}</td><td>${esc(p[3])}</td><td>${esc(p[4])}</td><td>${esc(p[5])}</td><td>${esc(LS.g('st|'+p[0])||'Chưa làm')}</td></tr>`).join('')}</tbody></table>`+
     `<footer>Nguồn: dashboard Sell-out Miền Trung. Dự kiến và mốc là ước tính từ số liệu, cần ASM xác nhận cam kết.</footer></div>`;
  }finally{S.asm=keep;}
}
function openPrint(){
  let ov=document.getElementById('v3print'); if(!ov){ov=document.createElement('div');ov.id='v3print';document.body.appendChild(ov);}
  const A=ASMS_(), cur=S.asm;
  ov.innerHTML=`<div class="pbar"><label>Phạm vi <select id="gpPrSel"><option value="all"${cur==='all'?' selected':''}>Toàn Miền</option>${A.map(x=>`<option value="${esc(x)}"${x===cur?' selected':''}>${esc(x)}</option>`).join('')}</select></label><button type="button" class="v3btn on" id="gpPrGo">In / Lưu PDF</button><button type="button" class="v3btn" id="gpPrX">Đóng</button></div><div id="gpPrBody"></div>`;
  const draw=()=>{document.getElementById('gpPrBody').innerHTML=printHtml(document.getElementById('gpPrSel').value);};
  draw(); document.getElementById('gpPrSel').onchange=draw;
  document.getElementById('gpPrX').onclick=()=>{ov.remove();document.body.classList.remove('v3printing');};
  document.getElementById('gpPrGo').onclick=()=>{document.body.classList.add('v3printing');window.print();};
  ov.hidden=false;
}
window.renderGp=function(){try{render();}catch(e){console.error('GP',e);}};
window.GPX={accel,drv,agg,hvCb,par,BM,srOf,ASMS_,lab,SHORT,pn,LS};
window.gpExport=function(){
  const D=drv(), A=agg().ss, out=[];
  D.R.forEach(x=>{const t=ssTier(x), a=A.find(z=>z.asm===x.asm&&z.ss===x.ss)||{}, sr=GP11.rows.filter(q=>{const m=srOf(q[0]);return m[2]===x.asm&&m[4]===x.ss;}).length;
    out.push({asm:x.asm,npp:x.npp,ss:x.ss,srn:sr,mcp:x.mcp,aso:x.m.aso,pc:x.m.pc,li:x.m.li,so:x.m.so,tg:a.tg||0,B:x.B,
      cypc:x.cy.pc,cyli:x.cy.li,cyso:x.cy.so,gf:t.q.frq,gl:t.q.lp,gs:t.q.spl,w:t.w,hv:t.h.hv,cb:t.h.cb});});
  return {rows:out,meta:{d:D.d,rem:D.rem,k:D.k,hc:par('hc'),P50:D.P50,last:T11_META.last_date}};
};

})();
