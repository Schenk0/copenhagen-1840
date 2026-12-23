import {type Frame,type P, type V} from '../geometry'
import {raised,rod} from '../moulding'
import {beam} from '../timbers'
import {outline,sphere,turnings} from '../trinity/carving'
import {type Tower,sides} from './masonry'
import {axis,face,inner,ledge,watch} from './site'
import {lanterns,pump,signals,tiers} from './stair'

const tar=0x392b24,iron=0x3e3a32,tin=0x888276,brass=0xb88749,pine=0xa3744c,oak=0x63442e
const red=0x873727,leather=0x5e3b2b,rope=0xa8895f
const p=axis.pos

export function lamp(w:Tower,g:Frame,x:number,n:number,y:number,k=1){
  const m=w.fittings.iron
  const side=.277*k,h=y+.365*k
  const t=(u:number,z:number,v:number)=>g.pos(x+u*k,y+z*k,n+v*k)
  const d=.124*k
  const base=(u:number)=>g.point(x+u*k,n)
  for(const z of [.026,.354])m.box(iron,g,x,y+z*k,n,side,.046*k,side)
  w.fittings.get('crownGlass').box(0xddcf9f,g,x,y+.188*k,n,side*.857,.323*k,side*.857)
  for(const s of sides){
    for(const a of sides)m.box(tin,g,x+s*d,y+.192*k,n+a*d,.019*k,.329*k,.019*k)
    m.tri(tin,t(s*.146,.37,-.146),t(s*.146,.37,.146),t(0,.548,0))
    m.tri(0x70695c,t(-.146,.37,s*.146),t(.146,.37,s*.146),t(0,.548,0))
  }
  for(const u of [-.077,0,.077]){
    m.post(brass,base(u),y+.043*k,y+.077*k,.027*k)
    w.fittings.get('whitewash').post(0xe4cf9f,base(u),y+.075*k,h-.093*k,.018*k,.016*k,6)
  }
  m.post(iron,base(0),y+.474*k,y+.536*k,.051*k,.046*k,8)
  m.post(tin,base(0),y+.537*k,y+.551*k,.062*k,.052*k,8)
  outline(m,iron,g,x,y+.604*k,n,.057*k,.072*k,.009*k,8)
}

// The 1835 inventory counts 16 signal lanterns, each taking three
// candles. They are kept ready for the night watch, unlit in daylight.
function lanternStore(w:Tower){
  const [l,r,s,n]=lanterns
  const g=face(l,(s+n)*.5,l,s-1),y=tiers[6]
  const b=w.room.wood,t=w.fittings
  const d=r-l,len=n-s
  b.box(0x61452e,g,0,y+1.232,.057,len,2.471,.096)
  for(const h of [.134,.761,1.583,2.395]){
    b.box(oak,g,0,y+h,.24,len,.072,d-.021)
    b.box(pine,g,0,y+h+.036,.472,len,.063,.043)
  }
  for(const u of [-len*.491,0,len*.491]){
    b.box(oak,g,u,y+1.206,.267,.069,2.408,d-.082)
    b.box(0x775439,g,u,y+1.151,.478,.092,2.257,.047)
  }
  for(let i=0;i<8;i++){
    const u=(i-3.5)*.406
    for(const h of [.799,1.621])lamp(w,g,u,.281+.027*Math.sin(i),y+h)
  }
  for(let i=0;i<4;i++){
    const u=(i-1.5)*.82
    raised(t.wood,0x795941,g,u,y+.453,.443,.788,.522,.037,.026)
    t.iron.box(iron,g,u,y+.526,.495,.116,.061,.008)
    outline(t.iron,brass,g,u,y+.49,.514,.048,.045,.009,9)
  }
}

function colours(w:Tower){
  const [l,,s,n]=signals
  const f=face(l,(n+s)*.5,l,s)
  const b=w.room.wood,m=w.fittings.iron,c=w.fittings.get('whitewash')
  for(const h of [.074,.324,1.753]){
    b.box(oak,f,0,watch+h,.21,2.268,.079,.364)
    b.box(pine,f,0,watch+h+.051,.382,2.286,.124,.068)
  }
  for(const u of [-1.093,0,1.093])b.box(oak,f,u,watch+.948,.067,.088,1.895,.108)
  // Seven red and seven white flags, rolled around their six-alen
  // staves so the narrow way to the eastern openings remains clear.
  for(let i=0;i<14;i++){
    const u=(i-6.5)*.149,n=.211+Math.sin(7*i)*.049
    const base=watch+.115,top=base+3.759
    const p=f.point(u,n)
    b.post(i%3?pine:0xad804d,p,base,top,.025,.02,6)
    m.post(iron,p,base-.009,base+.126,.029,.03,6)
    sphere(m,brass,f,u,top+.011,n,.034,6)
    const col=i<7?i%2?0xa73c29:0x8e3524:i%3?0xf0dec0:0xd9cdae
    const edge=top-1.642-.038*Math.sin(i)
    turnings(c,col,f,u,n,[[edge,.025],[edge+.073,.055],[edge+.214,.059],[edge+.227,.048],
      [edge+.625,.064],[edge+1.29,.061],[edge+1.318,.05],[top-.062,.061],[top-.037,.026]],7,i)
    for(const v of [.228,1.317]){
      m.post(rope,p,edge+v-.011,edge+v+.013,.055,.057,7)
      rod(w.fittings.wood,rope,f.pos(u,edge+v,n+.049),f.pos(u-.014,edge+v-.137,n+.084),.005,4)
    }
    const a=top-1.391,d=.189+.151*Math.cos(i*13.63),t=.047*Math.sin(i*9.39)
    const fly=(x:number,v:number)=>f.pos(u+x+t*v,a-v*d,n+.048+.052*Math.sin(v*1.78))
    c.quad(col,fly(-.044,0),fly(.027,0),fly(.033,.618),fly(-.051,.514))
    c.quad(col,fly(-.051,.514),fly(.033,.618),fly(.048,.919),fly(-.043,1.169))
  }
}

function trestle(w:Tower,g:Frame,y:number,length:number){
  const b=w.room.wood,m=w.fittings.iron
  for(const s of sides){
    const u=s*(length*.5-.071)
    for(const z of [.071,.404])b.box(oak,g,u,y+.475,z,.108,.952,.092)
    b.box(pine,g,u,y+.939,.239,.149,.112,.437)
  }
  for(let i=0;i<3;i++)b.box(pine,g,0,y+.975,.074+.149*i,length,.072,.143)
  b.box(oak,g,0,y+.259,.251,length-.103,.137,.126)
  for(const u of [-length*.25,length*.25]){
    raised(b,oak,g,u,y+.796,.326,length*.5-.018,.24,.084,.013)
    m.box(iron,g,u,y+.809,.413,.136,.111,.022)
    outline(m,brass,g,u,y+.79,.446,.049,.043,.009,7)
  }
}

// Roll up the district signals and store the tackles, ropes and
// iron arms used to suspend them from the open bell arches.
function tackle(w:Tower){
  const y=tiers[6],g=face(.149,-inner,1,-inner)
  const b=w.room.wood,m=w.fittings.iron
  trestle(w,g,y,6.527)
  b.box(oak,g,0,y+2.106,.054,6.169,.167,.112)
  for(let j=0;j<7;j++){
    const u=(j-3)*.919
    rod(m,iron,g.pos(u,y+2.099,.074),g.pos(u,y+2.099,.336),.024)
    rod(m,iron,g.pos(u,y+2.092,.332),g.pos(u,y+2.179,.332),.021)
    if(j%2){
      for(let i=0;i<4;i++){
        const d=.143+.044*i
        outline(w.fittings.wood,rope,g,u,y+1.678,d,.26-.011*i,.413,.026,14)
      }
      rod(m,leather,g.pos(u-.239,y+1.738,.329),g.pos(u+.248,y+1.747,.332),.026)
    }else{
      outline(m,iron,g,u,y+2.031,.197,.119,.099,.022)
      const r=u+(j===0?.104:-.062)
      rod(m,iron,g.pos(u,y+1.949,.197),g.pos(r,y+1.232,.191),.025)
      rod(m,iron,g.pos(r,y+1.247,.191),g.pos(r+.205,y+1.241,.203),.024)
      rod(m,iron,g.pos(r+.198,y+1.241,.203),g.pos(r+.185,y+1.412,.231),.022)
    }
  }
  for(const [x,n] of [[-.94,.18],[1.193,.251]]){
    const a=g.pos(x-.945,y+1.104,n),z=g.pos(x+.945,y+1.104,n)
    const point=(t:number):V=>[a[0]+t*(z[0]-a[0]),a[1],a[2]+t*(z[2]-a[2])]
    const count=x<0?8:2
    for(let i=0;i<count;i++)rod(w.fittings.get('whitewash'),i%2?0xe0cfae:red,point(i/count),point((i+1)/count),.093,9)
    for(const f of [.131,.826])rod(m,leather,point(f),point(f+.017),.099,9)
  }
}

function buckets(w:Tower){
  const y=tiers[2],f=face(7.965,-inner,9,-inner)
  const b=w.room.wood,m=w.fittings.iron
  for(const base of [.94,1.936])b.box(oak,f,0,y+base,.047,2.66,.163,.093)
  for(let i=0;i<8;i++){
    const u=((i%4)-1.5)*.597,h=y+(i<4?.939:1.946),n=.231
    rod(m,iron,f.pos(u,h,.073),f.pos(u,h,.272),.021)
    outline(m,leather,f,u,h-.179,n,.176,.208,.014,9)
    const profile:P[]=[[h-.74,.018],[h-.74,.142],[h-.403,.179],[h-.36,.19],[h-.36,.17],[h-.667,.126],[h-.668,0]]
    turnings(w.fittings.wood,i%3?tar:0x53332d,f,u,n,profile,11)
    for(const [z,r] of [[h-.711,.154],[h-.389,.189]]){
      turnings(m,leather,f,u,n,[[z-.017,r-.012],[z-.017,r],[z+.017,r],[z+.017,r-.012]],11)
    }
    m.box(brass,f,u,h-.513,n+.171,.056,.074,.009)
  }
}

function bucketPump(w:Tower){
  const [l,r,s,n]=pump
  const x=(l+r)*.5,z=(s+n)*.5,y=tiers[2]
  const m=w.room.iron,b=w.room.wood
  const profile:P[]=[[y,.046],[y,.413],[y+.628,.56],[y+.637,.511],[y+.077,.364],[y+.077,0]]
  turnings(b,oak,axis,x,z,profile,18)
  for(const [h,r] of [[y+.076,.448],[y+.47,.538],[y+.598,.568]]){
    turnings(m,iron,axis,x,z,[[h-.022,r-.025],[h-.022,r],[h+.024,r],[h+.024,r-.022]],20)
  }
  b.box(pine,axis,x,y+.647,z,1.363,.062,.28)
  turnings(m,brass,axis,x,z,[[y+.277,.078],[y+.67,.079],[y+.701,.114],[y+.987,.114],[y+1.034,.095],[y+1.049,.016]],14)
  rod(m,iron,p(x,y+1.045,z),p(x,y+1.217,z),.024)
  rod(m,brass,p(x,y+.849,z),p(x,y+.861,z+.314),.042)
  rod(m,brass,p(x,y+.891,z+.291),p(x,y+.834,z+.406),.064)
  rod(m,iron,p(x+.234,y+.601,z),p(x+.234,y+1.252,z),.036)
  beam(b,pine,p(x-.766,y+1.108,z),p(x+.654,y+1.314,z),.063,.083)
  rod(m,iron,p(x+.235,y+1.249,z-.106),p(x+.235,y+1.249,z+.11),.033)
}

function ladders(w:Tower){
  const b=w.room.wood,y=tiers[2]
  for(const x of [7.631,10.869]){
    b.box(oak,axis,x,y+.825,3.719,.126,1.649,.13)
    b.box(oak,axis,x,y+.042,3.599,.157,.084,.418)
    beam(b,pine,p(x,y+.059,3.429),p(x,y+.579,3.695),.084,.093)
    b.box(oak,axis,x,y+.617,3.59,.131,.121,.377)
  }
  for(const h of [.742,1.387])beam(b,red,p(7.107,y+h,3.556),p(11.714,y+h,3.556),.098,.124)
  for(let i=0;i<14;i++){
    const x=7.28+i*.322
    rod(b,red,p(x,y+.783,3.556),p(x,y+1.347,3.556),.03)
  }
  for(const [n,h] of [[-2.077,3.871],[-3.037,4.562]]){
    for(const s of sides){
      const z=n+s*.336
      beam(b,pine,p(4.938,y,z),p(5.347,y+h,z),.101,.086)
    }
    for(let i=.232;i<h-.11;i+=.304){
      const x=4.938+.409*i/h
      rod(b,oak,p(x,y+i,n-.331),p(x,y+i,n+.331),.031)
    }
  }
}

function hose(w:Tower){
  const g=face(.042,-inner,1,-inner),y=ledge
  const b=w.room.wood,m=w.fittings.iron
  b.box(oak,g,0,y+2.726,.064,4.107,.203,.127)
  for(const u of [-1.513,-.507,.492,1.498]){
    b.box(oak,g,u,y+1.613,.043,.114,2.775,.086)
    rod(b,pine,g.pos(u,y+2.728,.094),g.pos(u,y+2.728,.411),.072,9)
  }
  const route:P[]=[[-1.742,.865]]
  for(let j=0;j<7;j++){
    const x=j*.501-1.513
    for(let i=0;i<=7;i++){
      const a=i/7*Math.PI
      route.push([x-.236*Math.cos(a),j%2?.978-.531*Math.sin(a):2.452+.367*Math.sin(a)])
    }
  }
  route.push([1.727,1.072])
  for(let i=1;i<route.length;i++){
    const [u,h]=route[i-1],[x,z]=route[i]
    const point=(u:number,h:number,n:number)=>g.pos(u,h+y,n+.23+.047*Math.sin(2*u+h))
    rod(b,leather,point(u,h,0),point(x,z,0),.061,8)
    rod(b,rope,point(u,h,.059),point(x,z,.059),.006,4)
  }
  for(const i of [0,route.length-1]){
    const [x,h]=route[i]
    const n=.23+.047*Math.sin(2*x+h)
    turnings(m,brass,g,x,n,[[h+y-.163,.056],[h+y-.111,.056],[h+y-.107,.089],[h+y-.019,.089],[h+y+.033,.063]],9)
  }
}

export function fireEquipment(w:Tower){
  colours(w)
  lanternStore(w)
  tackle(w)
  buckets(w)
  bucketPump(w)
  ladders(w)
  hose(w)
}
