# Nén lưới VIA C Full (v0.4) và VIA C mini từ gói dựng phim sang định dạng của trang (int16, gộp theo khớp)
import base64,json,sys,re,numpy as np,fast_simplification as fs
src=open('tools/pack_robot.py').read(); exec(src[src.index('def weld'):src.index("GREEN=")])
V='/mnt/project-files/via_com/video/'
def ghi(G,out,scale,**k):
    buf=bytearray(); idx=[]; tt=0
    for (l,c),L in G.items():
        P=np.vstack([x[0] for x in L]); N=np.vstack([x[1] for x in L]); q=np.round(P/scale).astype(int); nn=np.round(N*127).astype(int)
        u,inv=np.unique(np.c_[q,nn],axis=0,return_inverse=True); inv=inv.reshape(-1)
        qv=np.c_[u[:,:3],np.zeros(len(u),int)].astype('<i2'); nv=np.c_[u[:,3:],np.zeros(len(u),int)].astype('i1')
        idx.append(dict(link=l,color=c,nv=len(u),ni=len(inv),off=len(buf))); buf+=qv.tobytes()+nv.tobytes()+inv.astype('<u4').tobytes(); tt+=len(inv)//3
    json.dump(dict(luoi=base64.b64encode(buf).decode(),scale=scale,groups=idx,**k),open(f'web/{out}.json','w'),separators=(',',':')); print(out,len(idx),'nhom',tt,'tam giac',len(buf)//1000,'KB')
def gian(P,F,q,r,nmin=150):
    v,g=weld(P,F,q)
    if r<1 and len(g)>nmin: v,g=fs.simplify(v.astype(np.float32),g.astype(np.int32),1-r,agg=7)
    return normals(np.asarray(v,float),np.asarray(g))
# --- Full ---
d=json.load(open(V+'nguon-phim/robot.json')); b=open(V+'nguon-phim/robot.bin','rb').read(); G={}
for e in d['groups']:
    P=np.frombuffer(b,'<f4',e['nv']*3,e['off']).reshape(-1,3).astype(float); F=np.frombuffer(b,'<u4',e['ni'],e['off']+e['nv']*24).reshape(-1,3)
    l=e['link']; c=e['color']; tay=l.startswith('tay') or (l=='khop_eo' and c in('#8fbf3f','#2b2b2b')); n=len(F)
    r=.13 if tay else .5 if n>1500 else 1
    if c=='#dcae63': r=.75
    G.setdefault((l,c),[]).append(gian(P,F,1.2 if tay else .05,r,300))
ghi(G,'full',.125,joints=[{**j,'p':[round(x,3) for x in j['p']],'a':[round(x,6) for x in j['a']]} for j in d['joints']],kep=d['kep'])
# --- mini: giữ tư thế đứng, bỏ chi tiết nằm kín bên trong ---
d=json.load(open(V+'nguon-phim-nam-moi-2027/r.json')); b=open(V+'nguon-phim-nam-moi-2027/r.bin','rb').read(); G={}
BO=('Pin','Loa','Khung giữ','Thanh kẹp','Cánh servo','Chân trượt','Servo 360','Cửa pin')
for e in d:
    if e['n'].startswith(BO) or (e['n'].startswith('Vít') and e['l']=='base') or (e['n']=='Servo SG90' and e['l']=='base'): continue
    P=np.frombuffer(b,'<f4',e['k']*3,e['off']).reshape(-1,3).astype(float); F=np.arange(e['k']).reshape(-1,3); n=len(F)
    r=.06 if e['n'].startswith('Vít') else .12 if e['n'].startswith(('Servo','Đốt tay','Bàn tay')) else .2 if n>600 else .5
    G.setdefault(('base',e['c']),[]).append(gian(P,F,.05,r,80))
ghi(G,'mini',.02)
