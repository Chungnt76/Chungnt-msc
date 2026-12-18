// node tools/build_combo12.js <repo> <file.xlsx>  → data/COMBO12.js (dùng buildCombo của T11, không động đến COMBO11/CBT11)
const fs=require('fs'),path=require('path'),zlib=require('zlib'),XLSX=require('xlsx');
const [REPO,f]=process.argv.slice(2),L=require(path.resolve(REPO,'js/mt-lib.js'));
const ld=k=>{const s=fs.readFileSync(path.join(REPO,'data',k+'.js'),'utf8');return JSON.parse(zlib.inflateSync(Buffer.from(s.match(/__z\("([^"]+)"\)/)[1],'base64')));};
const ctx={COMBO11:ld('COMBO11'),HVT11:ld('HVT11'),TDS11:ld('TDS11')};
const wb=XLSX.read(fs.readFileSync(f),{type:'buffer',dense:true}),sh=wb.Sheets[wb.SheetNames[0]];
const aoa=XLSX.utils.sheet_to_json(sh,{header:1,raw:true,blankrows:false});
const r=L.buildCombo(aoa,ctx),D=r.COMBO11;D.meta.src='PROMOTION - OUTLET DETAIL (Combo) · T12/2026';
const z=zlib.deflateSync(Buffer.from(JSON.stringify(D)),{level:9}).toString('base64');
fs.writeFileSync(path.join(REPO,'data/COMBO12.js'),'/* Combo T12 — cùng cấu trúc COMBO11: [srIdx, mã KH, tên KH, nhóm(0 OFF/1 ON/2 NHÀ HÀNG), idx CT, ngày, suất, SL mua, DS, trong tuyến] */\nconst COMBO12 = __z("'+z+'");\n');
console.log(r.info,D.rows.length,D.meta.asof,D.sr.length,D.sr.filter(x=>x[2]==='Chưa gán SS').length);
const s=D.rows.reduce((a,x)=>[a[0]+x[6],a[1]+x[7],a[2]+x[8]],[0,0,0]);console.log(s);console.log(JSON.stringify(D.sr.slice(0,2)),JSON.stringify(D.promos.slice(0,2)).slice(0,300));
