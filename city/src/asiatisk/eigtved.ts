import {type Frame,along,random} from '../geometry'
import {arch,archFace,bead,sash,shifted,sides,wall,cornice} from '../mason'
import {course,rod} from '../moulding'
import {pierced} from '../palace/masonry'
import {type Light,doorLeaf,reveal} from '../holmen/stonework'
import {plank} from '../holmen/yard/exterior'
import {pitched} from '../pitched'
import {type YardWork} from '../wing'
import {glass,warehouse} from '../windows'
import {eigtved} from './site'

const height=13.873
const white=0xe0d5bb,shade=0xd4c4a8,stone=0xbeb099,lead=0x6a6561,clay=0xac5434
const shutters=0x3c453e,iron=0x372d25
const rows=[[5.223,1.139],[7.933,1.339],[10.913,1.351]]
const lifts=[1,4,8,12,16,20,23]

function lintel(work:YardWork,f:Frame,x:number,v:Light){
  const {w,y,h,rise=0}=v
  const head=y+h-rise,at=archFace(f,x,head,w*.5,rise)
  reveal(work,f,v,.327,shade)
  arch(work.body.stone,white,at,.015,.243,-.064,.162,15)
  bead(work.trim.stone,stone,at,.014,.078,.056)
  for(const s of sides){
    const u=x+s*(w*.5+.116)
    work.body.stone.box(white,f,u,head*.5,.052,.249,head,.129)
    work.body.stone.box(white,f,u,head-.066,.091,.35,.152,.176)
    work.body.stone.box(stone,f,u,.255,.077,.338,.523,.183)
  }
  wall(work.body.wood,0x211c16,f,x-w/2,x+w/2,head-.037,head+rise,-.272)
  bead(work.body.wood,shutters,at,-.156,-.279,.127)
  for(let i=1;i<8;i++){
    const a=at(Math.PI*i/8,-.091,-.229)
    rod(work.trim.wood,0x847960,a,f.pos(x,head-.014,-.229),.029,5)
  }
  work.body.wood.box(shutters,f,x,head-.036,-.207,w,.153,.127)
}

function door(work:YardWork,f:Frame,x:number,height:number){
  const {body,trim}=work
  const y=height,w=1.48,h=2.013,rise=.281
  wall(body.wood,0x201e18,f,x-w/2,x+w/2,y,y+h,.227)
  plank(work,f,{x,y,w:w-.141,h:h-.134,tone:shutters},.256)
  body.stone.box(white,f,x,y-.065,.212,w+.37,.143,.392)
  const at=archFace(f,x,y+h-.09,w/2,rise)
  for(let j=0;j<16;j++)body.wood.tri(shutters,at(Math.PI*j/16,0,.245),at(Math.PI*(j+1)/16,0,.245),f.pos(x,y+h-.139,.244))
  bead(trim.stone,shade,at,0,.237,.124)
  for(const s of sides){
    body.wood.box(iron,f,x+s*(w/2-.041),y+h/2,.247,.097,h,.092)
    trim.stone.box(white,f,x+s*(w/2+.116),y+h/2,.207,.232,h,.183)
  }
}

function hoist(work:YardWork,f:Frame,x:number){
  const {body,trim}=work
  const p=f.pos,half=1.689,top=height+2.519,peak=top+1.611
  wall(body.get('render'),white,f,x-half,x+half,height-.51,top,.185)
  body.stone.tri(white,p(x-half,top,.185),p(x,peak,.185),p(x+half,top,.185))
  for(const s of sides){
    const u=x+s*half
    body.stone.quad(shade,p(u,height-.119,.18),p(u,top,.18),p(u,top,-5.22),p(u,height-.119,-5.22))
    const h=p(u+s*.167,top-.084,.48)
    body.roof.quad(clay,h,p(x,peak+.096,.48),p(x,peak+.096,-5.932),p(u+s*.167,top-.084,-5.932),1.2,3.012)
    const cap=p(x,peak+.055,.444)
    rod(body.stone,white,h,cap,.149,5)
    rod(trim.stone,lead,p(u+s*.138,top-.189,.401),p(x,peak-.156,.401),.046,6)
    body.stone.box(white,f,u-s*.113,top-.163,.113,.62,.186,.724)
  }
  rod(body.wood,clay,p(x,peak+.101,.487),p(x,peak+.101,-5.911),.092)
  door(work,f,x,height-.124)
  const high=top-.057
  body.wood.box(0x482f22,f,x,high,.803,.184,.236,1.62)
  rod(trim.iron,iron,p(x,high-.126,1.521),p(x,high-.328,1.521),.026)
  rod(trim.wood,0x66442a,p(x-.073,high-.381,1.521),p(x+.073,high-.381,1.521),.116,11)
}

// The middle five arches form the shop. The other ground-floor doors
// have deep, dark fanlights and the seven vertical rows of hatchways
// continue into the roof. The store backs onto the naval dock.
export function limestone(work:YardWork){
  const {body,trim}=work
  const {p,w,depth}=eigtved
  const r=random(1750)
  for(let j=0;j<4;j++){
    const f=along(p[j],p[(j+1)%4]),end=j%2===1,front=j===0
    const width=end?depth:w,count=end?5:25,pitch=width/count
    const holes:Light[]=[]
    for(let i=0;i<count;i++){
      const x=pitch*(i+.5),show=front&&Math.abs(i-12)<=2
      const lift=end?i===2:lifts.includes(i)
      const store=front||lift
      const a={x,w:store?(show?1.893:2.613):1.074,h:store?4.113:1.291,y:store?.168:1.632,rise:store?1.265:0}
      holes.push(a)
      if(!store){
        sash(body,trim,f,{x,y:a.y,width:a.w,h:a.h,id:2400+i,frame:shade,small:true,room:warehouse})
      }else if(show&&lift){
        doorLeaf(work,f,a,.293,0x614831)
        arch(body.stone,white,archFace(f,x,a.y+a.h-a.rise,a.w/2,a.rise),0,.278,.021,.194,17)
        for(let y=0;y<2;y++)body.stone.box(stone,f,x,.052+.062*y,.443-.177*y,3.61-.417*y,.12+y*.077,1.037-y*.419)
      }else{
        lintel(work,f,x,a)
        if(show){
          body.stone.box(shade,f,x,.457,-.071,a.w,.802,.506)
          const b=f.pos,d=a.w*.5
          glass(body.panes,0xd4c9a9,i,b(x-d,.831,-.206),b(x-d,2.965,-.206),b(x+d,2.965,-.206),b(x+d,.831,-.206),warehouse,true)
          for(let k=-3;k<=3;k++)trim.iron.box(iron,f,x+k*.25,1.926,-.094,.027,2.169,.036)
          trim.iron.box(iron,f,x,1.923,-.086,a.w,.043,.039)
        }else plank(work,f,{x,y:a.y,w:a.w-.064,h:a.h-a.rise-.02,tone:r()>.564?0x38423e:0x434942},-.216)
      }
      if(lift){
        body.stone.box(white,f,x,9.221,.067,2.896,8.975,.174)
        for(const y of [5.06,7.879,10.876])door(work,f,x,y)
        hoist(work,f,x)
      }else for(const [k,[y,h]] of rows.entries()){
        const q={x,y,w:1.171,h}
        holes.push(q)
        sash(body,trim,f,{x,y,h,width:q.w,id:1770+90*j+3*i+k,frame:0xe9e5d7,room:warehouse,small:true})
      }
      if(front||end){
        const edge=i*pitch
        if(!i)continue
        const base=show?1.231:Math.min(a.w*.5+.321,1.546)
        for(const s of sides){
          const width=pitch*.5-base
          if(width>.124)for(let k=0;k<11;k++)trim.stone.box(k%3?shade:white,f,edge+s*width*.5,.219+k*.406,.037,width,.388,.092)
        }
        body.stone.box(white,f,edge,9.286,.021,.295,8.982,.121)
      }
    }
    pierced(body.get('render'),f,width,white,height,holes)
    course(body.stone,shade,f,-.127,width+.127,4.637,[[-.223,0],[-.186,.145],[-.101,.229],[-.017,.233],[.083,.315],[.197,.313],[.209,.011]])
    cornice(body,f,width,height-.066,white)
    for(let i=0;i<count;i++){
      if(end?i!==2:!lifts.includes(i))continue
      const x=(i+.5)*pitch
      body.stone.box(white,f,x,height-.181,.176,3.061,.463,.167)
    }
    if(!end)for(const i of [3,10,15,22]){
      const u=pitch*i
      const v=shifted(f,u,.158)
      rod(body.iron,lead,v.pos(0,.29,0),v.pos(0,height-.263,0),.061,8)
      for(let k=0;k<6;k++)trim.iron.box(lead,v,0,.736+k*2.35,.032,.182,.087,.169)
    }
  }
  pitched(body,p,height,6.432,clay,.46)
}
