import {sides,type Work} from '../mason'
import {axis,bays,block,floor,maker,point,shelf} from './plan'
import {top} from './salon'
import {Sculpture,type Place} from './sculpture'

const {sin,cos,exp,PI,abs}=Math
const tau=2*PI
const walnut=0x613720,rosewood=0x48251e,gold=0xd6ac60
const ebony=0x39211b,auburn=0x914e2e,flax=0xc8a461,chestnut=0x643624
const jade=0x39716c,silk=0xa44944,pearl=0xffedd1
type Style='loops'|'bands'|'ringlets'|'plait'|'gentleman'|'work'

// The ordinates start at the foot of the shoulders. The last three
// measurements are the two radii and the fore-and-aft shift of the centre.
const profile=[
  [-.314,.158,.083,0],[-.293,.173,.087,0],[-.261,.146,.079,0],
  [-.227,.079,.061,-.008],[-.191,.046,.048,-.011],[-.149,.043,.046,-.012],
  [-.111,.047,.054,-.008],[-.103,.04,.067,.017],[-.091,.046,.085,.014],
  [-.077,.052,.09,.009],[-.057,.062,.093,.007],[-.049,.066,.094,.005],
  [-.036,.073,.095,.003],[-.025,.077,.098,.002],[-.009,.079,.098,0],
  [.003,.08,.096,0],[.016,.081,.099,0],[.029,.082,.101,-.001],
  [.069,.078,.093,-.002],[.098,.058,.068,-.002],[.115,.02,.026,-.004]
]
function face(b:Sculpture,at:Place,man:boolean){
  const wax=man?0xe4c49e:0xf7dec1
  const square=(x:number)=>x*x
  b.form(wax,32,profile.length-1,(u,v)=>{
    const [y,rx,rz,k]=profile[Math.round(v*(profile.length-1))]
    const theta=u*tau-.557*sin(u*tau)
    const x=rx*sin(theta),z=rz*cos(theta)+k
    const ridge=.025*exp(-square(x/.012)-square((y+.027)/.017))
    const bridge=.012*exp(-square(x/.009)-square(y/.031))
    const eyes=.009*exp(-square((abs(x)-.033)/.019)-square(y/.014))
    return at(x*(man?1.086:1),y,z+(z>0?ridge+bridge-eyes:0))
  })
  for(const s of sides){
    const u=s*(man?.035:.032)
    b.oval(wax,at,s*(man?.084:.076),-.022,-.006,.011,.024,.014)
    b.oval(wax,at,s*.008,-.034,.105,.007,.006,.007)
    b.oval(0xc79477,at,s*.0073,-.038,.108,.003,.0015,.002)
    // Tinted wood brows, a curved closed lid and a fine lower lip.
    b.lock(0x98674a,t=>at(u+s*(t-.5)*.043,.017+.006*sin(PI*t),.101-.019*t),
      t=>.0006+.0022*sin(PI*t),7,4,0)
    b.lock(0x805945,t=>at(u+s*(t-.5)*.032,-.001-.004*sin(PI*t),.093-.011*t),
      t=>.0006+.0011*sin(PI*t),7,4,0)
    b.lock(man?0xae7056:0xb96557,t=>at(s*t*.021,-.054+.002*sin(1.81*t*PI),.101-.004*t*t),
      t=>.0007+.0026*(1-t*t),6,5,0)
  }
  b.oval(0xc98673,at,0,-.061,.099,.016,.003,.003)
}

// Separate temple curls on a centre-parted cap. Leave the nape lower
// than the forehead, and cut a small notch along the parting.
function crown(b:Sculpture,at:Place,c:number){
  b.form(c,35,12,(u,v)=>{
    const a=tau*u
    const start=-.073+.148*((1+cos(a))*.5)**1.39-.013*exp(-((sin(a)*11)**2))
    const t=.023+v*(Math.acos(start/.145)-.023)
    const ripple=1+.016*cos(18*a+2.55*sin(t))-.055*exp(-((sin(a)*14)**2))
    return at(.095*sin(a)*sin(t)*ripple,.145*cos(t)*ripple,-.008+.126*cos(a)*sin(t)*ripple)
  },3)
  for(const s of sides){
    for(let i=0;i<3;i++){
      b.lock(c,t=>{
        const a=t*PI
        return at(s*(.012+.073*sin(a)),.088+.021*i-(.062+.008*i)*sin(a)-.059*t,
          -.01+(.104-.018*i)*cos(a))
      },t=>.007+.017*sin(PI*t),13,7)
    }
  }
}

function curls(b:Sculpture,at:Place,c:number,long:boolean){
  for(const s of sides)for(let i=0;i<3;i++){
    const length=(long?.197:.116)+.025*sin(2.44*i+s)
    b.lock(c,t=>{
      const a=s*(tau*(long?3.25:2.28)*t+i*1.472)
      const r=.013+.006*(1-t)
      return at(s*(.083+i*.012+r*cos(a)),.066-.013*i-length*t,
        .058-.031*i+r*sin(a)+.012*t)
    },t=>.001+.014*(1-t**4),long?24:17,6)
  }
}

// Short, broad side rolls and a coronet plait, after Købke's 1838 study.
function plait(b:Sculpture,at:Place,c:number){
  b.oval(c,at,0,.137,-.033,.076,.033,.055,1)
  for(let i=0;i<3;i++){
    b.lock(c,t=>{
      const a=tau*t,p=8*a+i*tau/3,r=.064+.009*cos(p)
      return at(r*cos(a),.141+.011*sin(p),-.031+.79*r*sin(a))
    },()=>.011,49,6)
  }
  for(const s of sides)for(let j=0;j<2;j++){
    b.lock(c,t=>{
      const a=s*(tau*2.35*t+j)
      return at(s*(.087+j*.018+.011*cos(a)),.034-.117*t+j*.029,
        .046-.045*j+.011*sin(a)+.012*t)
    },t=>.019-.014*t**5,21,8)
  }
}

function coiffure(b:Sculpture,at:Place,c:number,style:Style){
  crown(b,at,c)
  if(style==='work'){
    for(const s of sides)for(let j=0;j<5;j++){
      b.lock(j%2?0x804226:c,t=>{
        const tuck=(1-t)**21
        return at(s*(.081+.044*t+.009*sin(2*PI*t+.52*j)-.035*tuck),
          .071-.329*t+.032*tuck+.021*sin(j*2.784)*t**3,
          .033-.028*j-.017*t+.011*cos(5.2*t+j))
      },t=>.001+.022*(1-t**4),16,7)
    }
    return
  }
  if(style==='plait')return plait(b,at,c)
  if(style==='gentleman'){
    for(let j=0;j<5;j++)b.lock(c,t=>{
      const a=t*PI
      return at(.042-.019*j+.043*cos(a),.073+.053*sin(a)+j*.003,.078-.012*j+.018*cos(a))
    },t=>.011+.017*sin(t*PI),10,7)
    for(const s of sides)b.lock(c,t=>at(s*(.085-.016*t),.03-.113*t,.029+.033*t),
      t=>.019-.011*t,8,7)
    return
  }
  const low=style==='bands'
  const y=low?.042:.146,z=low?-.124:-.069
  b.oval(c,at,0,y,z,.082,.056,.055,1)
  if(low){
    // Wide swathes cross low at the nape and meet a coiled plait.
    for(const s of sides){
      b.lock(c,t=>at(s*(.012+.089*sin(PI*t)),.085-.109*sin(t*2.83),.09-.234*t),
        t=>.007+.021*sin(t*PI),17,9)
      b.lock(c,t=>at(.078*cos(tau*t+s*.159),y+.052*sin(tau*t),z+.009*sin(8*tau*t+s*PI/2)),
        ()=>.012,31,6)
    }
  }else{
    curls(b,at,c,style==='ringlets')
    for(const s of sides){
      const size=style==='loops'?.086:.052
      b.lock(c,t=>{
        const a=t*tau
        return at(s*(.051+.048*sin(a)-.024*cos(a)),.139+size*(.52-.66*cos(a)),
          -.037+.026*cos(a-.48))
      },t=>.019+.005*sin(PI*t),21,8)
    }
  }
  const bow=style==='ringlets'?silk:jade
  for(const s of sides){
    b.lock(bow,t=>at(s*(.081+.041*sin(t*PI)),y+.019*cos(tau*t),z+.03*cos(PI*t)),
      t=>.009+.007*sin(t*PI),9,7,0)
    b.oval(gold,at,s*.087,y+.012,z+.031,.009,.009,.008)
    for(let j=0;j<4;j++)b.oval(pearl,at,s*(.009+.019*j),y+.019-j*.005,z+.077,.006,.006,.006)
  }
}

export function displays(work:Work,b:Sculpture){
  const street=Math.atan2(axis.dz,-axis.dx)
  function show(x:number,d:number,base:number,height:number,angle:number,style:Style,c:number){
    const centre=point(x,d)
    const [px,pz]=centre,y=base+height
    const dx=cos(angle),dz=sin(angle)
    const at:Place=(x,h,z)=>[px+x*dx+z*dz,y+h,pz+z*dx-x*dz]
    const wood=work.wood
    const bench=style==='work'
    const w=bench?.098:.144
    const stem=bench?y-.149:y-.307
    wood.post(rosewood,centre,base,base+.029,w,w-.004,14)
    work.iron.post(gold,centre,base+.027,base+.041,w-.016,w-.012,14)
    wood.post(walnut,centre,base+.041,base+.067,w-.016,.055,14)
    wood.post(rosewood,centre,base+.065,stem-.022,.049,.034,12)
    work.iron.post(gold,centre,stem-.037,stem-.023,.049,.041,12)
    wood.post(walnut,centre,stem-.023,stem,.042,w,14)
    if(bench){
      wood.post(0xba864e,centre,stem,y-.094,.046,.056,14)
      b.oval(0xc6975b,at,0,.002,0,.086,.129,.102)
    }else face(b,at,style==='gentleman')
    coiffure(b,at,c,style)
  }
  // Stagger the heads between muntins. The lower pair frame a view
  // through to the maker. The other window carries the more ornate work.
  show(bays[0]-.841,.409,shelf,.502,street-.379,'gentleman',ebony)
  show(bays[0]+.844,.34,shelf,.559,street+.436,'bands',auburn)
  show(bays[1]-.847,.471,shelf,.473,street-.741,'ringlets',chestnut)
  show(bays[1]-.29,.317,shelf,.621,street+.234,'loops',ebony)
  show(bays[1]+.339,.413,shelf,.507,street+.748,'bands',flax)
  show(bays[1]+.919,.351,shelf,.592,street-.294,'plait',auburn)
  show(maker.x+block.reach,maker.d,top+.012,block.eye-.012-(top-floor),
    Math.atan2(axis.dx,axis.dz),'work',auburn)
}
