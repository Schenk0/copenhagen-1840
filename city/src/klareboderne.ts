import type {Front} from './designs'
import type {Batch} from './geometry'
import {course,raised,rod} from './moulding'

// The anonymous view down Klareboderne shows a long sweep of uninterrupted
// plaster, with the masonry picked out at the corners and at the gateway.
export function mansionFront(b:Batch,iron:Batch,{face,w,h,base,bw,edge,entry}:Front){
  if(!entry)return
  const {pos}=face
  const mid=w*.5,top=h-.33,skin=0xd9c496
  const finish=0xbaa689
  const crown=h-.035
  for(const s of [-1,1]){
    for(const x of [mid+s*bw*1.53,mid+s*(mid-.267)]){
      const size=.455
      raised(b,skin,face,x,(top+base)*.5,.004,size,top-base,.129,.027)
      b.box(finish,face,x,base*.5,.066,size+.048,base,.222)
      course(b,edge,face,x-.274,x+.274,base,[
        [-.133,.043],[-.12,.166],[-.043,.164],[-.018,.198],[.025,.194],[.112,.117]
      ])
      raised(b,edge,face,x,top-.318,.126,.352,.429,.073,.023)
      raised(b,finish,face,x,top-.321,.193,.279,.311,.021,.01)
      course(b,edge,face,x-.302,x+.302,top-.594,[
        [-.142,.14],[-.097,.219],[-.044,.24],[-.025,.271],[.031,.252],[.047,.113]
      ])
      // A hanging swag and tassel below each small rectangular capital.
      const at=(i:number)=>pos(x+.047*(i-5),top-.747-.265*Math.sin(i*Math.PI/10),.178)
      for(let j=0;j<10;j++)rod(b,finish,at(j),at(j+1),.041+.015*Math.sin(j*Math.PI/9),6)
      raised(b,edge,face,x,top-1.071,.157,.099,.311,.08,.032)
      raised(b,edge,face,x,top-1.25,.148,.115,.137,.132,.045)
      for(const d of [-1,1])raised(b,edge,face,x+d*.191,top-.791,.151,.117,.141,.129,.04)
    }
  }
  const span=1.714*bw
  course(b,edge,face,mid-span-.108,mid+span+.108,crown,[
    [-.314,.038],[-.29,.21],[-.193,.226],[-.112,.266],[-.063,.33],[.033,.362],[.102,.015]
  ])
  // Rusticated blocks radiate outwards from the crown of the carriage arch.
  const {top:lintel,rise,half,width}=entry
  const spring=lintel-rise
  for(let i=0;i<15;i++){
    const a=i/15*Math.PI+.004,r=(i+1)/15*Math.PI-.004
    const l=i===7?.392:.215
    const palette=i===7?edge:i%2?0xb4a084:0xbda88c
    const at=(a:number,size:number,n:number)=>pos(mid+(half+size)*Math.cos(a),
      spring+(rise+size)*Math.sin(a),n)
    const n=i===7?.303:.19
    b.quad(palette,at(a,0,n),at(a,l,n),at(r,l,n),at(r,0,n))
    for(const d of [0,l])b.quad(palette,at(a,d,-.01),at(a,d,n),at(r,d,n),at(r,d,-.01))
    for(const u of [a,r])b.quad(0x887961,at(u,0,.089),at(u,l,.089),at(u,l,n),at(u,0,n))
  }
  raised(b,edge,face,mid,lintel+.317,.225,.384,.404,.146,.039)
  for(const s of [-1,1]){
    const x=mid+s*(width-.065)
    course(b,finish,face,x-.183,x+.183,spring,[
      [-.159,.162],[-.104,.198],[-.086,.223],[-.05,.212],[-.017,.257],[.039,.26],[.059,-.014]
    ])
    raised(b,finish,face,x,spring*.5,.093,.239,spring-.176,.081,.013)
    const [gx,gz]=face.point(x,.316)
    b.post(0x71624f,[gx,gz],-.027,.152,.213,.183,10)
    b.post(0x877761,[gx,gz],.152,.533,.183,.156,10)
    b.post(0x9b8e77,[gx,gz],.533,.615,.156,.041,10)
    const at=(a:number)=>pos(x+s*(.162+.283*a),spring-.344-.165*a,.214+.505*a)
    rod(iron,0x423e30,at(0),at(1),.021,5)
    rod(iron,0x423e30,pos(x,spring-.83,.155),at(.91),.018,5)
  }
}
