# data/TG12.js từ file TARGETACTUAL BY STD SKU - BY SM (SO + Chỉ tiêu T12 theo SM × SKU). python3 tools/build_tg12.py <xlsx> <out.js> <nhãn ngày>
import pandas as pd,json,zlib,base64,sys,warnings
warnings.filterwarnings('ignore')
src,out,asof=sys.argv[1:4]
d=pd.read_excel(src,sheet_name='Export')
d.columns=['ym','ymd','reg','st','std','dist','prov','asm','ss','pos','sm','team','div','brand','kpi','sku','skun','so','tg']
d=d[d['div'].notna()].copy(); d[['so','tg']]=d[['so','tg']].fillna(0)
DIV=['Seasoning','Convenience Foods','Coffee','Nutrition','Refreshment Drinks','Processed Meats','Home Care','Beer']
NAME=['Gia vị','Mì','Cafe','Nutrition','Bev','Meat','HPC','Bia']
d['di']=d['div'].map({x:i for i,x in enumerate(DIV)})
d['sm']=d['sm'].fillna('(Vacant)')
keys=['asm','std','ss','pos','sm']
A=sorted(d.asm.unique()); S=sorted(d.ss.unique())
rows={}
for r in d.itertuples():
    k=(r.asm,r.std,r.ss,r.pos,r.sm); a=rows.setdefault(k,[0]*16)
    a[r.di]+=r.so; a[8+r.di]+=r.tg
R=[[A.index(k[0]),k[1],S.index(k[2]),k[3],k[4]]+[int(round(x)) for x in v] for k,v in rows.items()]
# SKU nhóm KPI top
D={'meta':{'asof':asof,'div':NAME,'src':'TARGETACTUAL BY STD SKU – BY SM · T12/2026','note':'SO = [Sale_out], Chỉ tiêu = [TARGET_SO]; 8 ngành hàng: '+', '.join(NAME)},'asm':A,'ss':S,'rows':R}
z=base64.b64encode(zlib.compress(json.dumps(D,ensure_ascii=False,separators=(',',':')).encode(),9)).decode()
open(out,'w').write('/* SO + Chỉ tiêu T12 theo SM × ngành hàng: [asmIdx, kho NPP, ssIdx, mã vị trí SM, tên SM, SO×8, CT×8] — sinh bởi tools/build_tg12.py */\nconst TG12 = __z("'+z+'");\n')
print(len(R),len(z),sum(sum(r[5:13]) for r in R)/1e9,sum(sum(r[13:21]) for r in R)/1e9)
