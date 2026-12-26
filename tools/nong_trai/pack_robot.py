# Nen luoi robot va tram sac cho trang web: gian luoc tam giac, ma hoa int16, gom theo khop
import base64,pickle,json,sys,numpy as np, fast_simplification as fs
def weld(V,F,q=.02):
    k=np.round(V/q).astype(np.int64); _,i,inv=np.unique(k,axis=0,return_index=True,return_inverse=True); V=V[i]; F=inv.reshape(-1)[F]
    F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,2]!=F[:,0])]; return V,F
def normals(V,F,cos=np.cos(np.radians(38))):
    a,b,c=V[F[:,0]],V[F[:,1]],V[F[:,2]]; n=np.cross(b-a,c-a); A=np.linalg.norm(n,axis=1); ok=A>1e-9; F,n,A=F[ok],n[ok],A[ok]; u=n/A[:,None]
    order=np.argsort(F.reshape(-1),kind='stable'); vs=F.reshape(-1)[order]; fs_=order//3; st=np.r_[0,np.flatnonzero(np.diff(vs))+1,len(vs)]
    N=np.zeros((len(F)*3,3))
    for s,e in zip(st[:-1],st[1:]):
        f=fs_[s:e]; W=(u[f]@u[f].T)>cos; N[order[s:e]]=W@n[f]
    N/=np.maximum(np.linalg.norm(N,axis=1),1e-9)[:,None]; P=V[F.reshape(-1)]; return P,N
GREEN='#8fbf3f'; DARK='#2b2b2b'
def build(parts,out,link,skip,ratio,joints=None):
    G={}
    for p in parts:
        n=p['name'] if not p['name'].startswith('solid') else p['path'][-2]
        n=n.replace(' 0','') ; key=(p['path'][1] if p['path'][1] in('xich_trai','xich_phai','tay_trai','tay_phai') else '',n)
        if any(s in n for s in skip): continue
        M=p['M']; L=link(key,M)
        for c,(V,F) in p['mesh'].items():
            c=c or(DARK if 'Servo' in n else GREEN); V,F=weld(V,F); r=ratio(n,len(F))
            sets=[(c,F)]
            if n=='Than de':
                t=(V[F][:,:,1]<-270.2).all(1); sets=[(c,F[~t]),('#fbf6e6',F[t])]
            for c2,f in sets:
                if not len(f): continue
                v,g=weld(V,f,1.6 if('SO-101' in n or 'Servo' in n) else .5 if len(f)>2000 else .02)
                if r<1 and c2==c and len(g)>150: v,g=fs.simplify(v.astype(np.float32),g.astype(np.int32),1-r,agg=8)
                if '-v' in sys.argv: print(n,len(f),'->',len(g))
                v=v@M[:3,:3].T+M[:3,3]
                if np.linalg.det(M[:3,:3])<0: g=g[:,::-1]
                G.setdefault((L,c2),[]).append(normals(np.asarray(v,float),np.asarray(g)))
    buf=bytearray(); idx=[]; tt=0
    for (l,c),L in G.items():
        P=np.vstack([x[0] for x in L]); N=np.vstack([x[1] for x in L]); q=np.round(np.c_[P*8,np.zeros(len(P))]).astype('<i2'); nn=np.round(np.c_[N*127,np.zeros(len(N))]).astype('i1')
        u,inv=np.unique(np.c_[q[:,:3].astype(int),nn[:,:3].astype(int)],axis=0,return_inverse=True); inv=inv.reshape(-1)
        qv=np.c_[u[:,:3],np.zeros(len(u),int)].astype('<i2'); nv=np.c_[u[:,3:],np.zeros(len(u),int)].astype('i1')
        e=dict(link=l,color=c,nv=len(u),ni=len(inv),off=len(buf)); buf+=qv.tobytes()+nv.tobytes()+inv.astype('<u4').tobytes(); idx.append(e); tt+=len(inv)//3
    json.dump(dict(luoi=base64.b64encode(buf).decode(),scale=.125,groups=idx,joints=joints or []),open(out+'.json','w'),separators=(',',':')); print(out,len(idx),'nhom',tt,'tam giac',len(buf)//1000,'KB')
R=pickle.load(open('robot.pkl','rb')); T=pickle.load(open('tram.pkl','rb'))
W=dict(zip(('Banh keo','Banh dan huong xich','Banh do'),('lan_keo','lan_dan','lan_do')))
FIX={'Tay SO-101 - de':'nang','Tay SO-101 - vai':'shoulder_pan','Tay SO-101 - bap tay':'shoulder_lift','Tay SO-101 - cang tay':'elbow_flex','Tay SO-101 - co tay':'wrist_flex','Tay SO-101 - ngam co dinh':'wrist_roll','Tay SO-101 - ngam dong':'gripper','Cong cong cu':'wrist_roll','Camera co tay':'wrist_roll'}
cnt={}
def link(key,M):
    a,n=key
    if a.startswith('xich'):
        for k,w in W.items():
            if n.startswith(k): return a+'.'+w+('' if w=='lan_keo' else {-205:'_a',205:'_b',-110:'_a',0:'_b',110:'_c'}[round(M[1,3])])
        return a+'.lan_keo' if n in('Op mam do','Sao vang') else 'base'
    if a.startswith('tay'):
        for k,w in FIX.items():
            if n.startswith(k): return w if w=='nang' else a+'.'+w
        i=cnt[a]=cnt.get(a,-1)+1  # servo theo thu tu de,vai,tren,duoi,kep,co
        w=('nang','shoulder_pan','shoulder_lift','elbow_flex','wrist_roll','wrist_flex')[i]; return w if w=='nang' else a+'.'+w
    for ks,l in((('Mam quay','Tam lung','Truc vit','Dong co nang','Dong co xoay','Mu cot','Tru nhom'),'xoay_cot'),(('Op mam do','Sao vang','Con truot','Dai oc','Banh dan huong','Xa vai','Nap dau','Op nguc','O cam','Chot khoa','De tay'),'nang'),(('Cang hai',),'tay_phai.wrist_roll'),(('Nhip mem bat sau - ngon co',),'tay_trai.wrist_roll'),(('Nhip mem bat sau - ngon dong',),'tay_trai.gripper'),(('Co xoay',),'xoay_dau'),(('Dau cam','Mat kinh','Ong kinh','Ang-ten','Bong lua'),'cui_dau')):
        if any(n.startswith(k) for k in ks): return l
    return 'base'
# khop: diem va truc, lay tu ma tran dat chi tiet trong STEP va khung noi trong ban ve chi tiet
f=lambda s:next(p['M'] for p in R if tuple(p['path'][1:])==s)
J=[dict(name='xoay_cot',p=[0,130,0],a=[0,0,1],v0=0,lim=[-180,180]),dict(name='nang',p=[0,0,0],a=[0,0,1],v0=470,lim=[0,480],slide=1),dict(name='xoay_dau',p=[0,130,0],a=[0,0,1],v0=0,lim=[-100,100]),dict(name='cui_dau',p=[0,130,1165],a=[-1,0,0],v0=15,lim=[-10,40])]
for s,x in(('xich_trai',174),('xich_phai',-174)):
    for w,y,z in(('lan_keo',0,215),('lan_dan_a',-205,66),('lan_dan_b',205,66),('lan_do_a',-110,52),('lan_do_b',0,52),('lan_do_c',110,52)): J.append(dict(name=f'{s}.{w}',p=[x,y,z],a=[1,0,0],v0=0))
for s in('tay_trai','tay_phai'):
    for nm,part,o,z,v0,lim in(('shoulder_pan','de',(38.84,0,62.4),(0,0,-1),0,(-110,110)),('shoulder_lift','vai',(-30.4,-18.28,-54.2),(0,1,0),-15,(-60,100)),('elbow_flex','bap tay',(-112.57,-28,0),(0,0,1),55,(-97,97)),('wrist_flex','cang tay',(-134.9,5.2,0),(0,0,1),-60,(-95,95)),('wrist_roll','co tay',(0,-61.1,18.1),(0,1,0),0,(-157,163)),('gripper','ngam co dinh',(20.2,18.8,-23.4),(0,-1,0),20,(-10,100))):
        M=f((s,'Tay SO-101 - '+part)); J.append(dict(name=f'{s}.{nm}',p=[round(float(v),3) for v in M[:3,:3]@o+M[:3,3]],a=[round(float(v),6) for v in M[:3,:3]@z],v0=v0,lim=list(lim)))
def ratio(n,k):
    if 'Servo' in n: return .1
    if 'SO-101' in n: return .16
    return 1 if k<900 else .45
kep={s:[round(float(x),6) for x in f((s,'Tay SO-101 - ngam co dinh')).T.reshape(-1)] for s in('tay_trai','tay_phai')}
build(R,'web/robot',link,['Dai xich','Pin LiFe','Bo nao','San lap','Dong co keo','Thap do','Dong co nang','Dai oc'],ratio,J)
d=json.load(open('web/robot.json')); d['kep']=kep; json.dump(d,open('web/robot.json','w'),separators=(',',':'))
build(T,'web/tram',lambda k,M:'base',['Bộ điện','Bình lưu','Cọc xoắn','Chốt sạc'],lambda n,k:1 if k<900 else .3)
