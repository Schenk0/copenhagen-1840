import {along,type Frame} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {lamp} from '../nikolaj/fire'
import {Textiles} from '../nyhavn/lodging/textiles'
import {outline,sphere} from '../trinity/carving'
import {type Frelsers} from './fabric'
import {berths,dais,shaft,stand,timberTop as y} from './landings'

const pine=0x9c6a45,red=0x853929,linen=0xe0ceaa,iron=0x443329,ochre=0xb47642
const {sin,cos}=Math

function quilt(cloth:Textiles,g:Frame,sign:number){
  const k=sign
  cloth.cushion(0xcebea1,g,k*1.006,y+.582,-.438,1.872,.237,.811,0,2)
  cloth.cushion(0xf1dfbe,g,k*1.612,y+.771,-.436,.514,.252,.663,-.043,1)
  // Pull the striped cover over the front edge of the straw tick.
  const at=(u:number,v:number)=>{
    const x=.093+u*1.397+.048*sin(3*v)+.002*sin(6*u+v*11)
    const drop=Math.max(v-.721,0)
    const w=sin(21*u-6*v+sin(u*5+v*7))
    const z= -.867+Math.min(v,.733)*1.018+.046*w*drop+.039*sin(9*v+2*u)
    const h=.729+.014*sin(9*v+8*u)+.011*w-.883*drop+.046*cos(11*u+v)*drop
    return g.pos(k*x,y+h,z)
  }
  for(const [a,d,c] of [[0,.088,red],[.088,.116,linen],[.116,.162,red],[.162,.184,linen],
    [.184,.786,red],[.786,.811,linen],[.811,.882,red],[.882,.912,linen],[.912,1,red]]){
    cloth.patch(c,Math.max(3,Math.ceil(43*(d-a))),16,[d-a,1],(u,v)=>at(a+(d-a)*u,v))
  }
}

function alcove(w:Frelsers,g:Frame,cloth:Textiles,s:number){
  const b=w.room.wood,t=w.fittings.wood
  const p=(u:number,h:number,n:number)=>g.pos(u*s,y+h,n)
  const c=s>0?0x65746d:0x5c6e67
  b.box(pine,g,1.013*s,y+.442,-.461,1.973,.121,.916)
  b.box(c,g,1.011*s,y+.271,0,1.991,.546,.111)
  b.box(c,g,1.011*s,y+1.746,0,1.988,.207,.111)
  b.box(0x664630,g,2.025*s,y+.936,-.436,.069,1.867,.911)
  for(const u of [.461,1.485]){
    raised(t,0x44463a,g,u*s,y+.314,.055,.861,.29,.034,.014)
    raised(t,c,g,u*s,y+.314,.089,.783,.224,.042,.022)
    sphere(w.fittings.iron,iron,g,u*s,y+.312,.159,.036)
  }
  for(const u of [.058,1.937]){
    const x=u*s
    t.box(c,g,x,y+.917,.044,.123,1.856,.095)
    for(const z of [.521,1.595])t.box(0x947a55,g,x,y+z,.092,.146,.094,.084)
  }
  for(const v of [.069,.546,1.617,1.861]){
    course(t,0x816341,g,Math.min(0,2.061*s),Math.max(0,2.061*s),y+v,
      [[-.076,.036],[-.057,.115],[-.023,.129],[.022,.127],[.057,.158],[.064,.042]])
  }
  quilt(cloth,g,s)
  b.box(0x392613,g,s*1.011,y+1.021,-.956,2.045,1.836,.058)
  for(let i=0;i<10;i++){
    const u=.102+i*.202
    b.box(i%2?pine:0x926443,g,u*s,y+1.021,-.907,.199,1.842,.062)
  }
  b.box(pine,g,1.029*s,y+1.791,-.437,2.028,.116,.901)
  cloth.patch(0xccb28a,22,17,[.522,1.212],(u,v)=>{
    const tuck=.127*sin(Math.PI*v)
    const width=s>0?.37:.55
    const x=1.925-u*width+tuck*u+.003*cos(9*u+3*v)
    const n=.019+.041*sin(34*u+1.31*v)*(.71+.31*v)-.187*tuck
    return p(x,1.631-v*1.126+.018*cos(9*u)*v,n)
  },s>0?2:1,.17)
  rod(w.fittings.wood,ochre,p(1.919,.969,.054),p(s>0?1.662:1.482,.956,.04),.019)
}

export function sleepingPlaces(w:Frelsers){
  // A low platform brings the watchman's eyes level with the west oculus.
  const [l,r,a,b]=dais
  for(let i=0;i<3;i++){
    const end=r-.173*i,u=(l+end)*.5,n=(a+b)*.5,h=y+stand*(i+1)/3
    w.room.wood.box(0x875736,shaft,u,h-.129,n,end-l,.177,b-a)
    w.room.wood.box(0xa97b51,shaft,u+.012,h-.021,n,end-l+.024,.042,b-a+.048)
    for(const z of [a+.053,b-.053])
      w.fittings.iron.post(iron,shaft.point(end-.044,z),h,h+.006,.009,.009,6)
  }
  const front=berths[2]
  const g=along(shaft.point(0,front),shaft.point(-1,front))
  const cloth=new Textiles()
  for(const s of sides)alcove(w,g,cloth,s)
  cloth.finish(w.fittings.group)
  lamp(w,g,1.158,-.421,y+1.852,.848)
  const h=y+1.984
  const m=w.fittings.iron
  m.post(0x604937,g.point(-.682,-.497),y+1.851,h+.071,.082,.094,10)
  outline(m,iron,g,-.799,h,-.502,.067,.054,.013)
  m.post(0x5b482e,g.point(-1.122,-.47),y+1.851,h+.117,.087,.085,12)
  m.post(0x594328,g.point(-1.122,-.47),h+.114,h+.248,.086,.029,12)
  m.post(0x5f4b24,g.point(-1.122,-.47),h+.23,h+.323,.028,.026,10)
}
