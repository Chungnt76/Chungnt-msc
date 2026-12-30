# data/SO12.js từ RAW_DATA đơn hàng T12 (5 tỉnh). python3 tools/build_so12.py raw12n.pkl data/SO12.js 29/12
# SO = DS_trước_CK (khớp Sale_out của file TARGETACTUAL); ASO = KH có SO>0; PC = KH×ngày có đơn; Lines = (đơn,SKU) không phải hàng tặng.
import pandas as pd,json,zlib,base64,sys,warnings,datetime
warnings.filterwarnings('ignore')
src,out,asof=sys.argv[1:4]
d=pd.read_pickle(src); d=d[(d.free=='N')&(d.dstruoc>0)].copy()
m=pd.read_pickle('/tmp/mcp12.pkl').drop_duplicates('RAWDATA_ADMIN[Outlet_code]')
VM={str(a):{'LẺ':0,'VIP3':1,'VIP5':2,'VIPSI':3}.get(b,0) for a,b in zip(m['RAWDATA_ADMIN[Outlet_code]'],m['MCP_MASTER[VIP MCH]'])}
d['vip']=d.kh.astype(str).map(VM).fillna(0).astype(int)  # nhóm KH theo MCP T12 (LẺ/VIP3/VIP5/VIPSI); KH ngoài MCP = LẺ
d['so']=d.dstruoc; d['k']=(d.l1=='Kênh On Premise').astype(int)
ASM={'T. Gia Lai':'Nguyễn Thanh Hải','T. Đắk Lắk':'Nguyễn Văn Quyền','TP. Đà Nẵng':'Nguyễn Thành Nhuận','T. Khánh Hòa':'Lê Nguyễn Thành Vinh','T. Quảng Ngãi':'Đặng Quang Vinh'}
AL=sorted(set(ASM.values())); d['asm']=d.prov.map(ASM)
d['ex']=~d['div'].isin(['Processed Meats','Beer'])
TYPES=['Canteen','Giải trí','Máy bán hàng tự động','Quán nước','Quốc lộ','Thể thao','Vận chuyển hành khách','On khác','Off truyền thống']
d['ty']=d.apply(lambda r: 8 if r.k==0 else (TYPES.index(r.l2) if r.l2 in TYPES[:7] else 7),axis=1) if False else 0
d.loc[d.k==0,'ty']=8
d.loc[d.k==1,'ty']=d.loc[d.k==1,'l2'].map(lambda x:TYPES.index(x) if x in TYPES[:7] else 7)
d['ssk']=d.ssu+'-'+d.ssn
smk=d.groupby('pos').agg(asm=('asm','first'),npp=('npp','first'),ss=('ssk','first'),nm=('smn','first')).reset_index()
SS=sorted(d.ssk.unique()); NPP=sorted(d.npp.unique()); pos=list(smk.pos); pi={p:i for i,p in enumerate(pos)}
SM=[[AL.index(r.asm),NPP.index(r.npp),SS.index(r.ss),r.nm,r.pos] for r in smk.itertuples()]
def agg(g,keys):
    o=g.groupby(keys)
    so=o.so.sum(); aso=o.kh.nunique()
    pc=g.drop_duplicates(keys+['kh','date']).groupby(keys).size()
    ln=g.drop_duplicates(keys+['ord','prod']).groupby(keys).size()
    return so,aso,pc,ln
so,aso,pc,ln=agg(d,['pos','k','vip'])
e=d[d.ex]; so2,aso2,pc2,ln2=agg(e,['pos','k','vip'])
R=[]
for (p,k,v) in so.index:
    g=lambda s:int(round(s.get((p,k,v),0)))
    R.append([pi[p],k,v,g(so),g(aso),g(pc),g(ln),g(so2),g(aso2),g(pc2),g(ln2)])
# On theo loại hình + Off (không tách nhóm KH)
so_t,aso_t,pc_t,ln_t=agg(d,['pos','ty'])
TY=[[pi[p],int(t),int(round(so_t[(p,t)])),int(aso_t[(p,t)]),int(pc_t[(p,t)])] for (p,t) in so_t.index]
# theo ngày × ASM
dd=d.copy(); dd['day']=dd.date.dt.day
a_so=dd.groupby(['asm','day']).so.sum(); a_pc=dd.drop_duplicates(['asm','day','kh']).groupby(['asm','day']).size()
a_ex=dd[dd.ex].groupby(['asm','day']).so.sum()
DAY=[[AL.index(a),int(x),int(round(v)),int(a_pc.get((a,x),0))] for (a,x),v in a_so.items()]
# theo ngành × SM (SO)
DIV=['Seasoning','Convenience Foods','Coffee','Nutrition','Refreshment Drinks','Processed Meats','Home Care','Beer']
dv=d.groupby(['pos','div']).so.sum(); DV=[[pi[p],DIV.index(v),int(round(s))] for (p,v),s in dv.items()]
# ASO theo ngành × ASM (KH có SO ngành)
da=d.groupby(['asm','div']).kh.nunique(); DA=[[AL.index(a),DIV.index(v),int(n)] for (a,v),n in da.items()]
# tổng KH duy nhất / ASM
ua=d.groupby('asm').kh.nunique().to_dict(); UA=[int(ua.get(a,0)) for a in AL]
dmax=int(asof.split('/')[0]); wd=[x for x in range(1,dmax+1) if datetime.date(2026,12,x).weekday()!=6]
D={'meta':{'asof':asof,'asof_day':dmax,'mtd_days':len(wd),'days_total':27,'so':'DS_trước_CK (khớp Sale_out TARGETACTUAL)','types':TYPES,'div':DIV,'rows':len(d)},'asm':AL,'npp':NPP,'ss':SS,'sm':SM,'r':R,'ty':TY,'day':DAY,'dv':DV,'da':DA,'ua':UA}
z=base64.b64encode(zlib.compress(json.dumps(D,ensure_ascii=False,separators=(',',':')).encode(),9)).decode()
open(out,'w').write('/* SO T12 từ RAW_DATA đơn hàng — r: [smIdx,kênh(0 Off/1 On),nhóm KH(0 LẺ/1 VIP3/2 VIP5/3 VIPSI),SO,ASO,PC,Lines,SO(ko Meat&Bia),ASO(ko),PC(ko),Lines(ko)]; ty: [sm,loại hình,SO,ASO,PC]; day: [asm,ngày,SO,KH]; dv: [sm,ngành,SO]; da: [asm,ngành,ASO] — tools/build_so12.py */\nconst SO12 = __z("'+z+'");\n')
print(len(SM),len(R),len(z),d.so.sum()/1e9,d.kh.nunique(),wd.__len__())
