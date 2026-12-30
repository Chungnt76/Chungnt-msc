/* T12 — bảng khoan sâu thống nhất ASM → NPP → SS → ĐDKD cho mọi tab tháng 12.
   Một bộ số liệu duy nhất (Chỉ tiêu, SO, Active, PC, LPPC, Hội viên, Combo…) gom từ RAW_DATA + TARGETACTUAL + MCP + HV + Combo;
   mỗi tab chỉ khác bộ cột và đèn cảnh báo. */
(function(){
var H=window.T12H;if(!H)return;
var f0=H.f0,GR='background:#dcfce7;color:#166534',AM='background:#fef3c7;color:#92400e',RD='background:#fee2e2;color:#b91c1c;font-weight:700';
var NG=['Gia vị','Mì','Cafe','Nutrition','Bev','Meat','HPC','Bia'],TYN=['Canteen','Giải trí','Máy bán hàng tự động','Quán nước','Quốc lộ','Thể thao','Vận chuyển hành khách','On khác'];
var pc1=function(x){return isFinite(x)?(x*100).toFixed(1).replace('.',',')+'%':'–';},n1=function(x){return isFinite(x)?x.toLocaleString('vi-VN',{minimumFractionDigits:1,maximumFractionDigits:1}):'–';},n2=function(x){return isFinite(x)?x.toLocaleString('vi-VN',{minimumFractionDigits:2,maximumFractionDigits:2}):'–';},tr=function(x){return f0(x/1e6)};
var st={},NUM=['tg','so','aso0','aso1','mcp0','mcp1','pc','ln','pcx','lnx','cp','hvkh','hvtg','hvbase','hvtot','l1','l2','l3','pt','cbsu','cbkh','cbds','ndd'];
function rate(a,b,hi,mid){return function(o){var v=o[a]/o[b];if(!isFinite(v)||!o[b])return '';return v>=hi?GR:v>=mid?AM:RD;};}
/* ---------- dữ liệu ---------- */
function build(){
  var F=H.flt(),D=SO12,M=H.mc(),md=D.meta.mtd_days,vm={all:-1,'LẺ':0,VIP3:1,VIP5:2,VIPSI:3}[F.vip],oi=F.oo==='all'?-1:(F.oo==='ON'?1:0);
  var mq={},mty={},cp={};
  M.R.forEach(function(r){if(oi>=0&&(r[5]?1:0)!==oi)return;if(vm>=0&&r[6]!==vm)return;var c=r[4],a=mq[c]||(mq[c]=[0,0]);a[r[5]?1:0]+=r[8];if(r[5]){var t=mty[c]||(mty[c]=[0,0,0,0,0,0,0,0]);t[r[7]]+=r[8];}
    var s=0;for(var d=1;d<=D.meta.asof_day;d++)if(new Date(Date.UTC(2026,11,d)).getUTCDay()!==0)s+=H.cpDay(r,2026,12,d,false);cp[c]=(cp[c]||0)+s;});
  var L={};
  function leaf(code,asm,npp,ss,nm){var o=L[code];if(!o){o={code:code,a:asm,n:npp,s:ss,nm:nm,sn:[0,0,0,0,0,0,0,0],tn:[0,0,0,0,0,0,0,0],ty:[0,0,0,0,0,0,0,0],mt:[0,0,0,0,0,0,0,0]};NUM.forEach(function(k){o[k]=0});L[code]=o;}return o;}
  var byKey={};
  D.sm.forEach(function(s,i){var asm=D.asm[s[0]];if(!H.fSel(asm))return;var o=leaf(s[4],asm,D.npp[s[1]],D.ss[s[2]],s[3]);o.i=i;byKey[D.ss[s[2]]+'|'+s[3].trim().toLowerCase()]=o;var q=mq[s[4]]||[0,0];o.mcp0=q[0];o.mcp1=q[1];o.cp=cp[s[4]]||0;if(mty[s[4]])o.mt=mty[s[4]];o.ndd=(q[0]+q[1]>0)?1:0;});
  var ix={};Object.keys(L).forEach(function(k){ix[L[k].i]=L[k]});
  D.r.forEach(function(r){var o=ix[r[0]];if(!o)return;if(oi>=0&&r[1]!==oi)return;if(vm>=0&&r[2]!==vm)return;var x=F.ex?4:0;
    o.so+=r[3+x];o.aso0+=r[1]?0:r[4+x];o.aso1+=r[1]?r[4+x]:0;o.pc+=r[5+x];o.ln+=r[6+x];o.pcx+=r[9];o.lnx+=r[10];});
  D.ty.forEach(function(r){var o=ix[r[0]];if(o&&r[1]<8)o.ty[r[1]]+=r[3];});
  TG12.rows.forEach(function(r){var o=byKey[TG12.ss[r[2]]+'|'+r[4].trim().toLowerCase()];if(!o)return;for(var i=0;i<8;i++){o.sn[i]+=r[5+i];o.tn[i]+=r[13+i];if(!(F.ex&&(i===5||i===7)))o.tg+=r[13+i];}});
  if(typeof HVM12!=='undefined')HVM12.rows.forEach(function(r){var o=L[HVM12.sm[r[0]][0]];if(!o)return;o.hvkh++;o.hvtg+=r[4];o.hvbase+=r[5];o.hvtot+=r[6];if(r[8]>=1)o['l'+r[8]]++;o.pt+=r[9];});
  if(typeof COMBO12!=='undefined'){var kh={};COMBO12.rows.forEach(function(r){var o=L[COMBO12.sr[r[0]][0]];if(!o)return;if(oi>=0&&(r[3]===0?0:1)!==oi)return;o.cbsu+=r[6];o.cbds+=r[8];var k=o.code+'|'+r[1];if(!kh[k]){kh[k]=1;o.cbkh++;}});}
  var p11={};try{T11.forEach(function(x){var v=(x.v||{})[(F.ex?'x':'a')+'|'+(oi<0?'all':(oi?'ON':'OFF'))+(F.vip==='all'?'':'|'+F.vip)];if(v)p11[x.asm+'|'+x.ss]=(p11[x.asm+'|'+x.ss]||0)+v.so;});}catch(e){}
  var sk=(F.ex?'x':'a')+'|'+(oi<0?'all':(oi?'ON':'OFF'))+(F.vip==='all'?'':'|'+F.vip),pm=[[typeof T9!=='undefined'?T9:[],24],[typeof T10!=='undefined'?T10:[],27],[typeof T11!=='undefined'?T11:[],25]].map(function(a){var m={};a[0].forEach(function(x){var v=(x.v||{})[sk];if(v){var k=x.asm+'|'+x.ss,e=m[k]||(m[k]={so:0,pc:0,ln:0,sm:0});e.so+=v.so;e.pc+=v.pc;e.ln+=v.lines;e.sm+=v.sm;}});return {d:a[1],m:m};});
  return {pm:pm,tgOK:oi<0&&vm<0,L:Object.keys(L).map(function(k){return L[k]}).filter(function(o){return o.so||o.tg||o.mcp0+o.mcp1||o.hvkh||o.cbsu}),p11:p11,md:md,tot:D.meta.days_total,F:F};
}
function node(name,lv,key){var o={name:name,lv:lv,key:key,ch:[],lf:[],ss:{},sn:[0,0,0,0,0,0,0,0],tn:[0,0,0,0,0,0,0,0],ty:[0,0,0,0,0,0,0,0],mt:[0,0,0,0,0,0,0,0]};NUM.forEach(function(k){o[k]=0});return o;}
function add(o,l){NUM.forEach(function(k){o[k]+=l[k]});for(var i=0;i<8;i++){o.sn[i]+=l.sn[i];o.tn[i]+=l.tn[i];o.ty[i]+=l.ty[i];o.mt[i]+=l.mt[i];}o.ss[l.a+'|'+l.s.replace(/^[^-]*-/,'')]=1;o.lf.push(l);}
function tree(B){var root=node('Toàn Miền',-1,'r'),A={};
  B.L.forEach(function(l){add(root,l);var a=A[l.a]||(A[l.a]=node(l.a,0,'a'+l.a));if(!a._n)a._n={};add(a,l);
    var np=a._n[l.n]||(a._n[l.n]=node(l.n,1,a.key+'|'+l.n));if(!np._s)np._s={};add(np,l);
    var ss=np._s[l.s]||(np._s[l.s]=node(l.s.replace(/^[^-]*-/,''),2,np.key+'|'+l.s));add(ss,l);
    var d=node(l.nm,3,ss.key+'|'+l.code);d.code=l.code;add(d,l);d.leaf=true;ss.ch.push(d);});
  Object.keys(A).forEach(function(k){var a=A[k];root.ch.push(a);Object.keys(a._n).forEach(function(n){var np=a._n[n];a.ch.push(np);Object.keys(np._s).forEach(function(s){np.ch.push(np._s[s]);});});});
  return root;}
/* bình quân T9–T11 (cùng bộ SS có mặt đủ 3 tháng, cùng bộ lọc): SO/ngày, PC/ngày/ĐDKD, LPPC; số T12 cũng tính trên đúng bộ SS đó để so sánh cùng cơ sở; ĐDKD so với bình quân/ĐDKD của SS (không có số ĐDKD các tháng trước) */
function lk(l){return l.a+'|'+l.s.replace(/^[^-]*-/,'')}
function bq(o){if(o._bq)return o._bq;var lv=o.lv===3,ks=Object.keys(o.ss||{}).filter(function(k){return B.pm.every(function(P){var e=P.m[k];return e&&e.so>0&&e.sm>0})}),set={};ks.forEach(function(k){set[k]=1});
  var r={so:NaN,pcd:NaN,lppc:NaN,cso:0,cpc:0,cln:0,cn:0};
  if(!ks.length)return o._bq=r;
  (o.leaf?[o]:o.lf).forEach(function(l){var L=o.leaf?o.lf[0]:l;if(set[lk(L)]){r.cso+=l.so;r.cpc+=l.pc;r.cln+=l.ln;r.cn+=l.ndd||1;}});
  var so=[],pc=[],lp=[];
  B.pm.forEach(function(P){var a=0,c=0,l=0,m=0;ks.forEach(function(k){var e=P.m[k];a+=e.so;c+=e.pc;l+=e.ln;m+=e.sm});so.push(a/P.d/(lv?m:1));pc.push(c/P.d/m);if(c)lp.push(l/c);});
  var av=function(x){return x.length?x.reduce(function(p,q){return p+q},0)/x.length:NaN};
  r.so=av(so);r.pcd=av(pc);r.lppc=av(lp);return o._bq=r;}
/* ---------- cột ---------- */
function ndd(o){return o.ndd||1;}
var C={
 tg:{l:'Chỉ tiêu (tr)',v:function(o){return o.tg},f:function(v){return f0(v/1e6)}},
 so:{l:'SO (tr)',v:function(o){return o.so},f:function(v){return f0(v/1e6)}},
 dat:{l:'%Đạt CT',v:function(o){return o.tg?o.so/o.tg:NaN},f:pc1,fl:function(o){return !o.tg?'':(o.so/o.tg>=1?GR:o.so/o.tg>=B.md/B.tot?AM:RD)}},
 gap:{l:'Còn thiếu CT (tr)',v:function(o){return Math.max(0,o.tg-o.so)},f:function(v){return v?f0(v/1e6):'–'},fl:function(o){return o.tg&&o.so<o.tg*0.95?RD:''}},
 spd:{l:'SO/ngày LV (tr)',v:function(o){return o.so/B.md},f:function(v){return n1(v/1e6)}},
 need:{l:'Cần/ngày để đạt CT (tr)',v:function(o){return Math.max(0,o.tg-o.so)/(B.tot-B.md)},f:function(v){return v?n1(v/1e6):'–'}},
 g11:{l:'SO/ngày vs T11',v:function(o){if(o.lv===3||!o.ss)return NaN;var s=0,k;for(k in o.ss)s+=B.p11[k]||0;return s?(o.so/B.md)/(s/25)-1:NaN;},f:function(v){return isFinite(v)?(v>=0?'+':'')+(v*100).toFixed(1).replace('.',',')+'%':'–'},fl:function(o,v){return isFinite(v)?(v>=0.05?GR:v>=0?AM:RD):''}},
 bqs:{l:'BQ T9–11: SO/ngày (tr)',v:function(o){return bq(o).so},f:function(v){return isFinite(v)?n1(v/1e6):'–'}},
 dbs:{l:'SO/ngày vs BQ T9–11',v:function(o){var q=bq(o);return q.so&&q.cso?(q.cso/B.md)/q.so-1:NaN},f:function(v){return isFinite(v)?(v>=0?'+':'')+(v*100).toFixed(1).replace('.',',')+'%':'–'},fl:function(o,v){return isFinite(v)?(v>=0.03?GR:v>=-0.03?AM:RD):''}},
 bqp:{l:'BQ T9–11: PC/ngày/ĐDKD',v:function(o){return bq(o).pcd},f:n1},
 dbp:{l:'PC/ngày/ĐDKD vs BQ',v:function(o){var q=bq(o);return isFinite(q.pcd)&&q.cn?q.cpc/B.md/q.cn-q.pcd:NaN},f:function(v){return isFinite(v)?(v>=0?'+':'')+n1(v):'–'},fl:function(o,v){return isFinite(v)?(v>=0?GR:v>=-0.5?AM:RD):''}},
 bql:{l:'BQ T9–11: LPPC',v:function(o){return bq(o).lppc},f:n2},
 dbl:{l:'LPPC vs BQ',v:function(o){var q=bq(o);return isFinite(q.lppc)&&q.cpc?q.cln/q.cpc-q.lppc:NaN},f:function(v){return isFinite(v)?(v>=0?'+':'')+n2(v):'–'},fl:function(o,v){return isFinite(v)?(v>=0?GR:v>=-0.2?AM:RD):''}},
 a0:{l:'Active Off',v:function(o){return o.mcp0?o.aso0/o.mcp0:NaN},f:pc1,fl:function(o,v){return isFinite(v)?(v>=.95?GR:v>=.9?AM:RD):''}},
 a1:{l:'Active On',v:function(o){return o.mcp1?o.aso1/o.mcp1:NaN},f:pc1,fl:function(o,v){return isFinite(v)?(v>=.7?GR:v>=.6?AM:RD):''}},
 aso:{l:'ASO (quầy có đơn)',v:function(o){return o.aso0+o.aso1},f:f0},
 mcp:{l:'MCP (quầy)',v:function(o){return o.mcp0+o.mcp1},f:f0},
 pc:{l:'PC (lượt)',v:function(o){return o.pc},f:f0},
 pcd:{l:'PC/ngày/ĐDKD',v:function(o){return o.pc/B.md/ndd(o)},f:n1,fl:function(o,v){return v>=12?GR:v>=11?AM:RD}},
 lppc:{l:'LPPC (có Meat&Bia)',v:function(o){return o.ln/o.pc},f:n2,fl:function(o,v){return isFinite(v)?(v>=6.5?GR:v>=6?AM:RD):''}},
 lppx:{l:'LPPC (ko Meat&Bia)',v:function(o){return o.lnx/o.pcx},f:n2,fl:function(o,v){return isFinite(v)?(v>=5.3?GR:v>=5?AM:RD):''}},
 cp:{l:'Call plan (lượt)',v:function(o){return o.cp},f:f0},
 hs:{l:'Hiệu suất PC/call plan',v:function(o){return o.cp?o.pc/o.cp:NaN},f:pc1,fl:function(o,v){return isFinite(v)?(v>=.6?GR:v>=.55?AM:RD):''}},
 hvkh:{l:'KH hội viên',v:function(o){return o.hvkh},f:f0},
 hvtg:{l:'Đã tham gia',v:function(o){return o.hvtg},f:f0},
 hvb:{l:'Chỉ tiêu nền (tr)',v:function(o){return o.hvbase},f:function(v){return f0(v/1e6)}},
 hvt:{l:'DS hội viên (tr)',v:function(o){return o.hvtot},f:function(v){return f0(v/1e6)}},
 hvd:{l:'%Đạt nền HV',v:function(o){return o.hvbase?o.hvtot/o.hvbase:NaN},f:pc1,fl:function(o,v){return isFinite(v)?(v>=.95?GR:v>=B.md/B.tot?AM:RD):''}},
 hvl:{l:'KH đạt mức',v:function(o){return o.l1+o.l2+o.l3},f:f0},
 hvr:{l:'% KH đạt mức',v:function(o){return o.hvkh?(o.l1+o.l2+o.l3)/o.hvkh:NaN},f:pc1,fl:function(o,v){return isFinite(v)?(v>=.7?GR:v>=.3?AM:RD):''}},
 hvp:{l:'Điểm thưởng (tr)',v:function(o){return o.pt},f:function(v){return f0(v/1e6)}},
 cbs:{l:'Suất combo',v:function(o){return o.cbsu},f:f0},
 cbk:{l:'KH nhận combo',v:function(o){return o.cbkh},f:f0},
 cbd:{l:'DS đơn combo (tr)',v:function(o){return o.cbds},f:function(v){return f0(v/1e6)}},
 cbp:{l:'Suất/ĐDKD',v:function(o){return o.cbsu/ndd(o)},f:n1}
};
NG.forEach(function(n,i){C['ng'+i]={l:n+' %Đạt',v:function(o){return o.tn[i]?o.sn[i]/o.tn[i]:NaN},f:pc1,fl:function(o,v){return isFinite(v)?(v>=1?GR:v>=.9?AM:RD):''}};});
TYN.forEach(function(n,i){C['ty'+i]={l:n+' ASO/MCP',v:function(o){return o.mt[i]?o.ty[i]/o.mt[i]:NaN},f:function(v){return isFinite(v)?pc1(v):'–'},fl:function(o,v){return isFinite(v)?(v>=.7?GR:v>=.6?AM:RD):''}};});
var B={};
var PRE={
 ov:['tg','so','dat','gap','spd','bqs','dbs','a0','a1','pcd','dbp','lppx','hvd','cbs'],
 t11:['tg','so','dat','gap','spd','bqs','dbs','a0','a1','pcd','dbp','lppx','hvd','cbs'],
 so:['tg','so','dat','gap','spd','need','bqs','dbs'].concat(NG.map(function(x,i){return 'ng'+i})),
 cat:['so','dat'].concat(NG.map(function(x,i){return 'ng'+i})),
 pc:['pc','pcd','bqp','dbp','lppc','bql','dbl','lppx','aso','mcp','a0','a1'],
 hs:['cp','pc','hs','pcd','bqp','dbp','aso','mcp','a0','a1','spd','dbs'],
 on7:['a1','aso','mcp'].concat(TYN.map(function(x,i){return 'ty'+i})),
 r360:['dat','gap','dbs','a0','a1','pcd','dbp','lppx','hvd','cbs'],
 hvt:['hvkh','hvtg','hvb','hvt','hvd','hvl','hvr','hvp'],
 combo:['cbk','cbs','cbd','cbp','pc','aso']
};
var CAP={ov:'Tổng quan T12 — mọi chỉ số theo ASM → NPP → SS → ĐDKD',t11:'Tháng 12 MTD — mọi chỉ số theo ASM → NPP → SS → ĐDKD',so:'SO vs Chỉ tiêu theo ASM → NPP → SS → ĐDKD (kèm %Đạt từng ngành hàng)',cat:'Ngành hàng: %Đạt chỉ tiêu từng ngành theo ASM → NPP → SS → ĐDKD',pc:'PC & LPPC theo ASM → NPP → SS → ĐDKD',hs:'Hiệu suất bán hàng (call plan → PC → Active) theo ASM → NPP → SS → ĐDKD',on7:'Kênh On 7 loại hình: %ASO / MCP theo ASM → NPP → SS → ĐDKD',r360:'Review 360: điểm mạnh / yếu của từng ASM, SS, ĐDKD',hvt:'Hội viên Masan theo ASM → NPP → SS → ĐDKD',combo:'Combo theo ASM → NPP → SS → ĐDKD'};
var INS={ /* [tiêu đề, cấp(2=SS,3=ĐDKD), cột, hướng(1=thấp nhất,-1=cao nhất), điều kiện] */
 ov:[['SS còn thiếu chỉ tiêu nhiều nhất (tr)',2,'gap',-1],['ĐDKD còn thiếu chỉ tiêu nhiều nhất (tr)',3,'gap',-1],['SS có Active Off thấp nhất',2,'a0',1],['SS có Active On thấp nhất',2,'a1',1],['SS SO/ngày giảm mạnh nhất vs BQ T9–11',2,'dbs',1]],
 so:[['SS còn thiếu chỉ tiêu nhiều nhất (tr)',2,'gap',-1],['ĐDKD còn thiếu chỉ tiêu nhiều nhất (tr)',3,'gap',-1],['SS SO/ngày giảm mạnh nhất vs BQ T9–11',2,'dbs',1],['NPP còn thiếu chỉ tiêu nhiều nhất (tr)',1,'gap',-1]],
 cat:[['SS Cafe %Đạt thấp nhất',2,'ng2',1],['SS Meat %Đạt thấp nhất',2,'ng5',1],['SS Bia %Đạt thấp nhất',2,'ng7',1],['SS Bev %Đạt thấp nhất',2,'ng4',1]],
 pc:[['SS có PC/ngày/ĐDKD thấp nhất',2,'pcd',1],['ĐDKD có PC/ngày thấp nhất',3,'pcd',1],['SS có LPPC (ko Meat&Bia) thấp nhất',2,'lppx',1],['SS có PC/ngày/ĐDKD tụt xa BQ T9–11 nhất',2,'dbp',1]],
 hs:[['SS có hiệu suất PC/call plan thấp nhất',2,'hs',1],['ĐDKD có hiệu suất thấp nhất',3,'hs',1],['SS có Active Off thấp nhất',2,'a0',1],['ĐDKD có PC/ngày thấp hơn BQ SS nhiều nhất',3,'dbp',1]],
 on7:[['SS có Active On thấp nhất',2,'a1',1],['ĐDKD có Active On thấp nhất',3,'a1',1]],
 r360:[['SS yếu nhất theo %Đạt CT',2,'dat',1],['SS Active Off thấp nhất',2,'a0',1],['SS PC/ngày thấp nhất',2,'pcd',1]],
 hvt:[['SS có %Đạt nền hội viên thấp nhất',2,'hvd',1],['ĐDKD có % KH đạt mức thấp nhất',3,'hvr',1]],
 combo:[['SS ít suất combo/ĐDKD nhất',2,'cbp',1],['ĐDKD nhận ít suất combo nhất',3,'cbs',1]]
};INS.t11=INS.ov;
/* ---------- giao diện ---------- */
function flat(n,out){out.push(n);n.ch.forEach(function(c){flat(c,out)});return out;}
var TGC={tg:1,dat:1,gap:1,need:1,g11:0};NG.forEach(function(x,i){TGC['ng'+i]=1});
function cell(c,o,id){if(TGC[id]&&!B.tgOK)return '<td style="text-align:right;padding:4px 8px;color:#94a3b8" title="Chỉ tiêu không tách theo kênh / nhóm KH">–</td>';var v=c.v(o),fl=c.fl?c.fl(o,v):'';return '<td style="text-align:right;padding:4px 8px;white-space:nowrap;'+fl+'">'+(c.f?c.f(v):v)+'</td>';}
function insights(k,root){var all=flat(root,[]),h='';
  (INS[k]||[]).forEach(function(s){if(!B.tgOK&&TGC[s[2]])return;var c=C[s[2]],lv=s[1],ls=all.filter(function(n){if(n.lv!==lv)return false;var v=c.v(n);if(!isFinite(v))return false;if(lv===3&&!(n.mcp0+n.mcp1)&&!n.so)return false;if(s[2]==='a0')return n.mcp0>=20;if(s[2]==='a1')return n.mcp1>=10;if(/^ng/.test(s[2]))return n.tn[+s[2].slice(2)]>=5e6;if(s[2]==='pcd'||s[2]==='hs'||s[2]==='lppx')return n.mcp0+n.mcp1>0;return true;});
    ls.sort(function(a,b){return s[3]*(c.v(a)-c.v(b))});ls=ls.slice(0,5);if(!ls.length)return;
    h+='<div style="border:1px solid var(--line);border-radius:10px;padding:8px 10px;background:#fff"><div style="font-size:12px;font-weight:800;color:var(--muted);text-transform:uppercase;margin-bottom:4px">'+s[0]+'</div>'+ls.map(function(n,i){var cs=c.fl?c.fl(n,c.v(n)):'';return '<div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;padding:2px 0"><span>'+(i+1)+'. '+n.name+' <small style="color:var(--muted)">'+(lv>=2?n.key.split('|')[0].replace(/^a/,'').split(' ').slice(-1)[0]:'')+'</small></span><b style="padding:0 6px;border-radius:6px;'+cs+'">'+c.f(c.v(n))+'</b></div>';}).join('')+'</div>';});
  return h?'<h3>Cần xử lý ngay</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:10px">'+h+'</div>':'';}
function cards(k,root){var ids=PRE[k].slice(0,6).filter(function(x){return !/^ng|^ty/.test(x)&&(B.tgOK||!TGC[x])});return '<div class="ref">'+ids.map(function(i){var c=C[i],v=c.v(root),fl=c.fl?c.fl(root,v):'';return '<div>'+c.l+'<b style="'+(fl?fl+';border-radius:6px;padding:0 6px;display:inline-block':'')+'">'+c.f(v)+'</b></div>';}).join('')+'</div>';}
function rows(n,k,cols,sort,open,q,out,par,rank){
  var kids=n.ch.slice();if(kids.length&&sort){var c=C[sort.id];kids.sort(function(a,b){var x=c.v(a),y=c.v(b);x=isFinite(x)?x:-1e18;y=isFinite(y)?y:-1e18;return sort.dir*(y-x);});}
  kids.forEach(function(d,i){if(q&&!match(d,q))return;
    var id='x'+(st.seq=(st.seq||0)+1),isOpen=open[d.key]===true||(!!q&&d.ch.length>0),pad=8+d.lv*16;
    var nm=(d.ch.length?'<span data-t="'+id+'" style="cursor:pointer;color:var(--sky7);font-weight:800;display:inline-block;width:14px">'+(isOpen?'▾':'▸')+'</span>':'<span style="display:inline-block;width:14px"></span>')+(d.lv===0?'<b>'+d.name+'</b>':d.name)+(d.code?' <small style="color:var(--muted)">'+d.code+'</small>':'');
    var bg=d.lv===0?'background:var(--chip);':'';
    out.push('<tr data-id="'+id+'" data-k="'+d.key.replace(/"/g,'')+'" data-p="'+par+'" data-lv="'+d.lv+'" style="'+bg+'border-bottom:1px solid var(--line)"><td style="text-align:left;padding:4px 8px 4px '+pad+'px;position:sticky;left:0;background:'+(d.lv===0?'var(--chip)':'#fff')+';white-space:nowrap">'+(k==='r360'&&d.lv===0?'<b style="color:#d4a017">'+(i+1)+'.</b> ':'')+nm+'</td>'+cols.map(function(c){return cell(C[c],d,c)}).join('')+'</tr>');
    rows(d,k,cols,sort,open,q,out,id);});}
function match(d,q){if(d.name.toLowerCase().indexOf(q)>=0||(d.code&&d.code.toLowerCase().indexOf(q)>=0))return true;return d.ch.some(function(c){return match(c,q)});}
function html(k){
  if(typeof SO12==='undefined'||typeof TG12==='undefined')return '';
  B=build();var root=tree(B);root.lv=-1;st[k]=st[k]||{sort:{id:k==='so'||k==='ov'||k==='t11'||k==='r360'?'gap':PRE[k][0],dir:1},open:{},depth:0,q:''};var S=st[k];
  if(S.sort.id==='gap'&&k!=='so'&&k!=='ov'&&k!=='t11'&&k!=='r360')S.sort.id=PRE[k][0];
  root.ch.forEach(function(a){if(S.depth>0)a.open=1});
  var cols=PRE[k],out=[];st.seq=0;
  root.ch.forEach(function(a){});
  (function seed(n,d){n.ch.forEach(function(c){if(c.lv<S.depth&&S.open[c.key]===undefined)S.open[c.key]=true;seed(c,d)})})(root,0);
  var head='<tr style="background:var(--sky7,#0369a1);color:#fff"><th style="text-align:left;padding:6px 8px;position:sticky;left:0;background:#0369a1">ASM → NPP → SS → ĐDKD</th>'+cols.map(function(c){return '<th data-s="'+c+'" style="cursor:pointer;padding:6px 8px;text-align:right;white-space:nowrap;font-size:12px">'+C[c].l+(S.sort.id===c?(S.sort.dir>0?' ▼':' ▲'):'')+'</th>'}).join('')+'</tr>';
  var tot='<tr style="font-weight:800;background:#e0f2fe;border-bottom:2px solid #0369a1"><td style="text-align:left;padding:5px 8px;position:sticky;left:0;background:#e0f2fe">Toàn Miền</td>'+cols.map(function(c){return cell(C[c],root,c)}).join('')+'</tr>';
  rows(root,k,cols,S.sort,S.open,S.q,out,'');
  var tools='<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0"><span style="font-size:12px;color:var(--muted);font-weight:700">MỞ TỚI:</span>'+['ASM','NPP','SS','ĐDKD'].map(function(x,i){return '<button data-d="'+i+'" style="border:1px solid var(--line);border-radius:999px;padding:3px 12px;background:'+(S.depth===i?'#0ea5e9;color:#fff':'#fff')+';cursor:pointer">'+x+'</button>'}).join('')+'<input data-q placeholder="Tìm SS / ĐDKD / mã…" value="'+S.q+'" style="border:1px solid var(--line);border-radius:8px;padding:4px 10px;min-width:200px"><span style="font-size:12px;color:var(--muted)">Bấm tiêu đề cột để sắp xếp · bấm ▸ để mở từng cấp · ô đỏ = dưới mục tiêu, vàng = sát, xanh = đạt</span></div>';
  var legend='<p style="color:var(--muted);font-size:12.5px;margin:6px 0">Mốc đánh giá: %Đạt CT xanh ≥100% · vàng ≥ time gone '+(B.md/B.tot*100).toFixed(1).replace('.',',')+'% ('+B.md+'/'+B.tot+' ngày LV) · đỏ thấp hơn; Active Off ≥95%, Active On ≥70%; PC/ngày/ĐDKD ≥12; LPPC ≥6,5 (có Meat&Bia) / ≥5,3 (không); hiệu suất PC/call plan ≥60%. Nguồn: RAW_DATA đến '+SO12.meta.asof+' (SO = DS trước CK), TARGETACTUAL (chỉ tiêu), MCP 10/12, Hội viên '+(typeof HVM12!=='undefined'?HVM12.meta.asof:'–')+', Combo '+(typeof COMBO12!=='undefined'?COMBO12.meta.asof:'–')+'.</p> · <b>BQ T9–11</b> = trung bình SO/ngày LV (24, 27, 25 ngày), PC/ngày/ĐDKD và LPPC của 3 tháng cùng SS và cùng bộ lọc; ĐDKD so với mức bình quân/ĐDKD của SS (không có số ĐDKD các tháng trước).';
  return '<h3 style="color:var(--sky7)">'+CAP[k]+'</h3>'+H.fNote()+cards(k,root)+insights(k,root)+'<h3>Bảng khoan sâu</h3>'+tools+'<div data-x style="overflow:auto;max-height:78vh;border:1px solid var(--line);border-radius:10px"><table style="width:100%;border-collapse:collapse;font-size:13px"><thead style="position:sticky;top:0;z-index:2">'+head+'</thead><tbody>'+tot+out.join('')+'</tbody></table></div>'+legend;}
function vis(pg){var rs=pg.querySelectorAll('tr[data-id]'),open={};rs.forEach(function(r){var t=r.querySelector('[data-t]');open[r.dataset.id]=t&&t.textContent==='▾';});
  var par={};rs.forEach(function(r){par[r.dataset.id]=r.dataset.p;});
  rs.forEach(function(r){var p=r.dataset.p,ok=true;while(p){if(!open[p]){ok=false;break}p=par[p];}r.style.display=ok?'':'none';});}
function bind(pg,k){
  if(!PRE[k])return;vis(pg);var S=st[k];
  var redo=function(){pg.__keep=pg.scrollTop;var x=pg.querySelector('[data-x]');window.T12X.rerender(k);};
  pg.querySelectorAll('th[data-s]').forEach(function(t){t.onclick=function(){var id=t.dataset.s;S.sort=S.sort.id===id?{id:id,dir:-S.sort.dir}:{id:id,dir:1};snap(pg,S);redo();};});
  pg.querySelectorAll('button[data-d]').forEach(function(b){b.onclick=function(){S.depth=+b.dataset.d;S.open={};redo();};});
  var q=pg.querySelector('[data-q]');if(q)q.oninput=function(){S.q=q.value.trim().toLowerCase();snap(pg,S);redo();var n=pg.querySelector('[data-q]');n.focus();n.setSelectionRange(n.value.length,n.value.length);};
  pg.querySelectorAll('[data-t]').forEach(function(t){t.onclick=function(){t.textContent=t.textContent==='▾'?'▸':'▾';var tr=t.closest('tr');S.open[tr.dataset.k]=t.textContent==='▾';vis(pg);};});}
function snap(pg,S){pg.querySelectorAll('tr[data-id]').forEach(function(r){var t=r.querySelector('[data-t]');if(t)S.open[r.dataset.k]=t.textContent==='▾';});}
window.T12X={agg:function(){B=build();return {B:B,root:tree(B)}},ok:function(k){return !!PRE[k]&&typeof SO12!=='undefined'&&typeof TG12!=='undefined';},html:html,bind:bind,rerender:function(k){window.t12Render(k)}};
})();
