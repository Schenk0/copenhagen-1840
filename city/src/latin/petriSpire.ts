import {type Frame,type P,type V} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {mould,outline,pointed,sphere,tongue,turnings} from '../trinity/carving'
import {type Chapel,gilt,rake} from './craft'
import {lettering} from './inscriptions'
import {at,axis,spire,towerAt} from './petriSite'
import {around} from './petriTower'
import {tau} from './site'

const patina=0x638278,green=0x426858,verdigris=0x709487

// Boye Junge’s spire rises from a clipped square through a lantern to
// a regular octagonal point. The hips and rolled edges follow each course.
function jacket(w:Chapel,c:number,levels:V[]){
  const p=w.body.get('sheet')
  const ring=([h,r,k]:V)=>{
    const u=r*k
    return [[-u,-r],[u,-r],[r,-u],[r,u],[u,r],[-u,r],[-r,u],[-r,-u]].map(([x,n])=>at(towerAt+x,h,n))
  }
  let offset=0
  for(let i=1;i<levels.length;i++){
    const [y0,r0]=levels[i-1],[y,r]=levels[i]
    const before=ring(levels[i-1]),after=ring(levels[i]),len=Math.hypot(y-y0,r-r0)
    for(let j=0;j<8;j++){
      const k=(j+1)%8
      const a=before[j],b=before[k],u=after[j],v=after[k]
      const width=(Math.hypot(a[0]-b[0],a[2]-b[2])+Math.hypot(u[0]-v[0],u[2]-v[2]))*.5
      const q:P=[width,offset],r:P=[width,offset+len]
      p.tri(j%2?green:c,a,u,b,[0,offset],[0,offset+len],q)
      p.tri(j%2?green:c,b,u,v,q,[0,offset+len],r)
      if(y-y0>.18)rod(w.trim.iron,green,a,u,.038,5)
    }
    offset+=len
  }
}

function blind(w:Chapel,f:Frame){
  const p=w.body.get('sheet'),edges=w.trim.iron
  p.box(green,f,0,39.824,.074,2.964,3.669,.117)
  p.box(patina,f,0,39.776,.143,2.626,3.299,.087)
  for(const s of sides){
    p.box(green,f,1.937*s,40.113,.163,.504,4.063,.279)
    p.box(verdigris,f,1.937*s,40.113,.32,.294,3.646,.057)
    tongue(edges,patina,f,0,0,.207,[[1.46*s,39.063],[1.046*s,39.173],[.471*s,39.499],[0,39.547]],.079)
    for(const y of [38.092,41.841]){
      w.body.iron.box(0x465b4d,f,1.943*s,y,.233,.684,.171,.476)
    }
  }
  const h=41.715
  for(let i=0;i<24;i++){
    const p=(j:number)=>f.pos(.997*Math.cos(tau*j/24),h+.997*Math.sin(tau*j/24),.447)
    w.body.iron.tri(0x1e302d,f.pos(0,h,.447),p(i),p(i+1))
  }
  for(const [r,t] of [[1.292,.124],[1.116,.135],[.897,.067]]){
    outline(w.body.iron,t===.135?verdigris:patina,f,0,h,.521,r,r,t,22)
  }
  for(let k=-2;k<3;k++){
    const u=k*.344,d=Math.sqrt(.81-u*u)
    rod(edges,green,f.pos(u,h-d,.528),f.pos(u,h+d,.528),.034)
    rod(edges,green,f.pos(-d,h+u,.528),f.pos(d,h+u,.528),.026)
  }
}

function openLights(w:Chapel,f:Frame){
  const b=w.body.get('sheet')
  const shadow=0x28362e
  const crown=pointed(f,0,48.986,1.101,1.161)
  mould(b,patina,crown,[[-.169,-.721],[-.149,.049],[-.085,.211],[.027,.276],[.192,.234],[.294,-.321]],16)
  for(const s of sides){
    b.box(patina,f,s*1.521,47.769,-.235,1.147,6.392,1.157)
    b.box(green,f,s*1.534,47.819,.348,.711,6.132,.284)
    b.box(patina,f,s*1.533,47.838,.495,.477,5.658,.129)
    for(const y of [44.898,48.945,50.124]){
      b.box(verdigris,f,s*1.532,y,.432,.895,.179,.331)
    }

    rod(w.trim.wood,shadow,f.pos(s*.971,44.632,-1.194),f.pos(s*.971,50.643,-1.194),.112)
    rod(w.trim.wood,shadow,f.pos(s*.98,45.017,-1.189),f.pos(-s*.983,48.981,-1.189),.108)
  }
  b.box(green,f,0,50.584,-.112,3.926,1.046,.438)
  const section:P[]=[[-.163,-.318],[-.163,.226],[-.096,.526],[.096,.563],[.15,-.167]]
  const l:P=[-2.453,50.879],r:P=[2.453,50.879],top:P=[0,51.986]
  rake(b,patina,f,l,top,section)
  rake(b,patina,f,top,r,section)
  b.tri(green,f.pos(...l,.227),f.pos(...top,.227),f.pos(...r,.227))
  course(b,patina,f,-2.131,2.131,50.918,[[-.268,-.33],[-.186,.331],[-.021,.535],[.081,.535],[.133,-.491]])
  outline(w.body.iron,gilt,f,0,49.94,.584,.592,.727,.061)
  lettering(w.trim.iron,gilt,f,0,49.631,.663,'F5',.534,.705)
  for(const s of sides){
    tongue(w.trim.iron,gilt,f,0,49.967,.641,[[0,.641],[.723*s,.591],[.829*s,.397],[.613*s,0],[.897*s,-.376]],.062)
    rod(w.trim.iron,gilt,f.pos(.742*s,49.883,.637),f.pos(.687*s,49.155,.633),.048)
  }
  for(let i=-1;i<=1;i++)sphere(w.trim.iron,gilt,f,i*.266,50.803-.119*Math.abs(i),.643,.116,6)
}

function weathercock(w:Chapel){
  const b=w.body.iron
  b.post(0x473a29,axis.point(towerAt,0),68.581,76.117,.089,.059,10)
  for(const [h,r] of [[69.423,.191],[70.328,.141],[71.672,.501],[72.853,.133],[73.223,.314],[74.871,.179]]){
    sphere(b,gilt,axis,towerAt,h,0,r,12)
  }
  const [f]=around(0)
  const p=(x:number,y:number,d=0)=>f.pos(x,75.226+y,d)
  const edge:P[]=[[-.043,-.063],[-.591,-.233],[-1.056,.054],[-1.344,.457],[-.735,.409],[-1.028,.867],
    [-.499,.683],[-.311,.439],[.433,.317],[.426,.927],[.771,1.118],[.746,1.286],[.946,1.178],
    [1.046,1.266],[1.179,.966],[1.069,.821],[1.419,.639],[1.086,.558],[.961,.626],[.674,.031],[.384,-.122]]
  for(let i=0;i<edge.length;i++){
    const q=edge[i],r=edge[(i+1)%edge.length]
    for(const s of sides)b.tri(gilt,p(...q),p(...r),p(.315,.245,.173*s))
  }
  for(const s of sides){
    tongue(w.trim.iron,gilt,f,0,75.219,0,[[-.418,.461],[-.649,.913],[-1.284,.976],[-1.454,.691],[-1.379,.314*s]],.077)
    rod(b,gilt,p(.085*s,0),p(.251*s,-.353),.047)
  }
}

export function steeple(w:Chapel){
  jacket(w,patina,[
    [spire-.062,4.863,.996],[32.115,5.108,.981],[32.376,5.219,.944],[32.719,4.579,.83],
    [33.223,3.841,.747],[33.74,3.591,.713],[34.383,3.976,.711],[34.97,4.289,.723],
    [35.545,4.313,.728],[36.153,4.117,.746],[36.628,3.801,.729],[37.381,3.178,.712],
    [37.671,3.197,.704],[37.731,3.316,.728],[37.919,3.316,.728],[38.035,3.034,.718],
    [42.191,3.064,.718],[42.437,3.335,.712],[42.648,3.357,.701],[42.791,3.161,.703],
    [44.148,3.092,.682],[44.286,3.278,.681],[44.581,3.061,.682],[44.621,0,.68],
  ])
  for(const f of around(3.045))blind(w,f)
  for(const f of around(2.759))openLights(w,f)
  jacket(w,patina,[
    [50.783,.001,.636],[50.799,3.096,.682],[51.057,3.108,.642],[51.526,2.78,.612],
    [52.048,2.121,.593],[52.603,2.073,.552],[53.062,2.337,.491],[53.497,2.376,.468],
    [54.276,2.098,.431],[54.798,1.891,.414],[55.013,1.903,.414],[55.119,2.043,.414],
    [55.291,2.041,.414],[55.372,1.617,.414],[55.409,0,.414],
  ])
  for(let i=0;i<8;i++){
    const a=(i+.5)*tau/8
    sphere(w.body.iron,0xd3a647,axis,towerAt+1.714*Math.cos(a),55.879,1.714*Math.sin(a),.535,11)
  }
  turnings(w.body.get('sheet'),patina,axis,towerAt,0,[
    [55.331,.761],[56.249,.761],[56.41,2.187],[56.534,2.311],[56.825,2.328],
    [57.352,2.227],[57.989,1.874],[58.321,1.594],[59.091,1.429],[59.239,1.578],
    [59.443,1.571],[59.679,1.321],[62.471,.803],[68.814,.229],[69.251,.173],[69.294,0],
  ],8,tau/16)
  weathercock(w)
}
