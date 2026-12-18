# Dựng data/HVM12.js từ file "PERFORMANCE CHI TIẾT THEO NHÃN HÀNG – HỘI VIÊN" (CT Hội viên Masan tháng 12; 1 dòng = KH × nhãn hàng)
import pandas as pd,json,zlib,base64,sys,warnings
warnings.filterwarnings('ignore')
src,out,asof=sys.argv[1:4]
d=pd.read_excel(src); d=d[d.iloc[:,3].notna()].copy()
d.columns=['sm','smn','m','kh','khn','ct','st','br','bt','paid','b1','tot','net','lv','pt','dsr','base']
BR=['Omachi','Vinacafe','Wake up 247','Bupnon TEA365','Others']
P=d.pivot_table(index='kh',columns='br',values='paid',aggfunc='sum').reindex(columns=BR).fillna(0)
k=d.groupby('kh').agg(sm=('sm','first'),smn=('smn','first'),khn=('khn','first'),ct=('ct','first'),st=('st','first'),tot=('tot','first'),base=('base','first'),net=('net','sum'),lv=('lv','max'),pt=('pt','max'),dsr=('dsr','max')).join(P)
sms=sorted(k.sm.unique()); names={r.sm:r.smn for r in k.drop_duplicates('sm').itertuples()}
rows=[]
for kh,r in k.iterrows():
    rows.append([sms.index(r.sm),int(kh),str(r.khn),0 if r.ct=='BRAND_VIP' else 1,1 if r.st=='Đã tham gia' else 0,int(round(r.base)),int(round(r.tot)),int(round(r.net)),int(r.lv),int(round(r.pt)),int(round(r.dsr))]+[int(round(r[b])) for b in BR])
D={'meta':{'asof':asof,'month':12,'year':2026,'brands':BR,'src':'PERFORMANCE chi tiết theo nhãn hàng – Hội viên Masan T12','cols':'smIdx,KH,tên,loại(0 VIP/1 Đại sứ),tham gia,chỉ tiêu nền,DS Paid/Invoiced tích lũy,DS net (gồm chờ),mức đạt 0-3,điểm thưởng dự kiến,DS tính thưởng,DS 5 nhãn (Omachi,Vinacafe,Wake up 247,Bupnon TEA365,Others)'},
   'sm':[[c,names[c]] for c in sms],'rows':rows}
z=base64.b64encode(zlib.compress(json.dumps(D,ensure_ascii=False,separators=(',',':')).encode(),9)).decode()
open(out,'w').write('/* Hội viên Masan T12 — 1 dòng = KH (tổng hợp từ file KH × nhãn hàng) — sinh bởi tools/build_hvm12.py */\nconst HVM12 = __z("'+z+'");\n')
print(len(rows),len(sms),round(sum(r[6] for r in rows)/1e9,2),round(sum(r[5] for r in rows)/1e9,2),len(z))
