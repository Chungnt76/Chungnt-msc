# Dựng data/MCP12.js từ file "Visit Schedule Report by Distributor - Sales Rep - Customer" (MCP tháng 12) + file MCP T11 để so sánh
import pandas as pd,numpy as np,json,zlib,base64,sys
new,old,out=sys.argv[1:4]; asof=sys.argv[4] if len(sys.argv)>4 else '10/12'
T7=['Canteen','Giải trí','Máy bán hàng tự động','Quán nước','Quốc lộ','Thể thao','Vận chuyển hành khách']
LB=T7+['On khác','Off truyền thống']
def prep(f):
    d=pd.read_pickle(f) if f.endswith('.pkl') else pd.read_excel(f,sheet_name='Export')
    d=d[d.iloc[:,16].isin(['Kênh Off Premise','Kênh On Premise'])].copy()   # bỏ kênh Vãng lai (F24) như call plan T11
    g=pd.DataFrame({'asm':d.iloc[:,28].values,'npp':d.iloc[:,10].values,'ss':d.iloc[:,8].astype(str).str.strip().values,
      'sr':d.iloc[:,6].values,'src':d.iloc[:,5].values,'oo':(d.iloc[:,16]=='Kênh On Premise').astype(int).values,
      'vip':d.iloc[:,26].map({'LẺ':0,'VIP3':1,'VIP5':2,'VIPSI':3}).fillna(0).astype(int).values,
      'ow':d.iloc[:,33].values})
    l2=d.iloc[:,17].values
    g['lt']=[8 if o==0 else (T7.index(x) if x in T7 else 7) for o,x in zip(g.oo,l2)]
    for i in range(6): g['d%d'%i]=(d.iloc[:,19+i]=='Y').values
    ev=g.ow.isin(['Both','Even Week']).values; od=g.ow.isin(['Both','Odd Week']).values
    for i in range(6):
        g['e%d'%i]=(g['d%d'%i].values&ev).astype(int); g['o%d'%i]=(g['d%d'%i].values&od).astype(int)
    g['q']=1
    return g
K=['asm','npp','ss','sr','src','oo','vip','lt']
V=['q']+['e%d'%i for i in range(6)]+['o%d'%i for i in range(6)]
a=prep(new).groupby(K)[V].sum(); b=prep(old).groupby(K)[V].sum()
m=a.join(b,how='outer',lsuffix='',rsuffix='_p').fillna(0).astype(int)
asm=sorted({k[0] for k in m.index}); npp=sorted({k[1] for k in m.index}); ss=sorted({k[2] for k in m.index})
rows=[]
for k,r in m.iterrows():
    rows.append([asm.index(k[0]),npp.index(k[1]),ss.index(k[2]),k[3],k[4],k[5],k[6],k[7]]+[int(r[v]) for v in V]+[int(r[v+'_p']) for v in V])
D={'meta':{'asof':asof,'src':'Visit Schedule Report (MCP T12) so với MCP T11','types':LB,'cols':'asm,npp,ss,srName,srCode,oo(0 Off/1 On),vip(0 LẺ/1 VIP3/2 VIP5/3 VIPSI),loại hình,[T12: q, e0..e5 (Thứ 2..7, tuần chẵn), o0..o5 (tuần lẻ)],[T11: cùng cấu trúc]'},'asm':asm,'npp':npp,'ss':ss,'rows':rows}
z=base64.b64encode(zlib.compress(json.dumps(D,ensure_ascii=False,separators=(',',':')).encode(),9)).decode()
open(out,'w').write('/* MCP tháng 12 theo ĐDKD × kênh × VIP × loại hình (so với MCP T11) — sinh bởi tools/build_mcp12.py */\nconst MCP12 = __z("'+z+'");\n')
print(len(rows),sum(r[8] for r in rows),sum(r[21] for r in rows),len(z))
