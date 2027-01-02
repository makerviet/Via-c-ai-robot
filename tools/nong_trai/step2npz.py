# STEP -> danh sach chi tiet (ten, ma tran, mau, luoi tam giac)
import sys,time,pickle,numpy as np
from OCP.STEPCAFControl import STEPCAFControl_Reader
from OCP.TDocStd import TDocStd_Document
from OCP.TCollection import TCollection_ExtendedString
from OCP.XCAFDoc import XCAFDoc_DocumentTool,XCAFDoc_ColorType,XCAFDoc_ColorTool
from OCP.TDataStd import TDataStd_Name
from OCP.TDF import TDF_Label,TDF_ChildIterator
from OCP.Quantity import Quantity_Color,Quantity_TypeOfColor
from OCP.BRepMesh import BRepMesh_IncrementalMesh
from OCP.TopExp import TopExp_Explorer
from OCP.TopAbs import TopAbs_FACE,TopAbs_REVERSED
from OCP.TopoDS import TopoDS
from OCP.TopLoc import TopLoc_Location
from OCP.BRep import BRep_Tool
src,out,defl=sys.argv[1],sys.argv[2],float(sys.argv[3])
t=time.time(); d=TDocStd_Document(TCollection_ExtendedString('x')); r=STEPCAFControl_Reader(); r.SetColorMode(True); r.SetNameMode(True)
r.ReadFile(src); r.Transfer(d); print('read',time.time()-t,flush=True)
st=XCAFDoc_DocumentTool.ShapeTool_s(d.Main()); ct=XCAFDoc_DocumentTool.ColorTool_s(d.Main())
def nm(l):
    a=TDataStd_Name(); return a.Get().ToExtString() if l.FindAttribute(TDataStd_Name.GetID_s(),a) else '?'
def kids(l):
    it=TDF_ChildIterator(l,False); o=[]
    while it.More(): o.append(it.Value()); it.Next()
    return o
def mat(l):
    tr=st.GetLocation_s(l).Transformation(); M=np.eye(4)
    for i in range(3):
        for j in range(4): M[i,j]=tr.Value(i+1,j+1)
    return M
def hexc(q):
    v=q.Values(Quantity_TypeOfColor.Quantity_TOC_sRGB); return '#%02x%02x%02x'%tuple(max(0,min(255,round(x*255))) for x in v)
def lcol(l):
    q=Quantity_Color()
    for k in(XCAFDoc_ColorType.XCAFDoc_ColorSurf,XCAFDoc_ColorType.XCAFDoc_ColorGen):
        if XCAFDoc_ColorTool.GetColor_s(l,k,q): return hexc(q)
def scol(s):
    q=Quantity_Color()
    for k in(XCAFDoc_ColorType.XCAFDoc_ColorSurf,XCAFDoc_ColorType.XCAFDoc_ColorGen):
        if ct.GetColor(s,k,q): return hexc(q)
cache={}
def mesh(l):
    k=nm(l)+str(l.Tag())
    if k in cache: return cache[k]
    s=st.GetShape_s(l); s.Location(TopLoc_Location()) if False else None
    BRepMesh_IncrementalMesh(s,defl,False,.35,True); base=lcol(l) or scol(s); G={}
    e=TopExp_Explorer(s,TopAbs_FACE)
    while e.More():
        f=TopoDS.Face_s(e.Current()) if hasattr(TopoDS,'Face_s') else TopoDS.Face(e.Current()); L=TopLoc_Location(); tr=BRep_Tool.Triangulation_s(f,L)
        if tr is not None:
            T=L.Transformation(); n=tr.NbNodes(); P=np.array([(p.X(),p.Y(),p.Z()) for p in(tr.Node(i+1).Transformed(T) for i in range(n))])
            I=np.array([tr.Triangle(i+1).Get() for i in range(tr.NbTriangles())])-1
            if f.Orientation()==TopAbs_REVERSED: I=I[:,::-1]
            G.setdefault(scol(f) or base,[]).append((P,I))
        e.Next()
    o={}
    for c,L in G.items():
        k0=0;V=[];F=[]
        for p,i in L: V.append(p);F.append(i+k0);k0+=len(p)
        o[c]=(np.vstack(V),np.vstack(F))
    cache[k]=o; return o
P=[]
def walk(l,M,path):
    ref=TDF_Label(); c=nm(l)
    if st.GetReferredShape_s(l,ref): M=M@mat(l); l=ref
    ch=[k for k in kids(l) if st.IsComponent_s(k)]
    if ch:
        for k in ch: walk(k,M,path+[c])
    elif st.IsShape_s(l): P.append(dict(path=path+[c],name=nm(l),M=M,mesh=mesh(l)))
for l in kids(st.Label()):
    if st.IsFree_s(l) and st.IsShape_s(l): walk(l,np.eye(4),[])
pickle.dump(P,open(out,'wb')); print('done',time.time()-t,len(P))
for p in P: print(p['path'][1:],'|',p['name'],[round(x,1) for x in p['M'][:3,3]],{c:len(m[1]) for c,m in p['mesh'].items()})
