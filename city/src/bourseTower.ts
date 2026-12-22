import { frame, type Frame } from './geometry'
import { Work,sides,wall,archFace,bead } from './mason'
import { bourse, exchangeAxis as axis } from './boursePlan'
import { place } from './models'
import { rod,raised,course } from './moulding'

const lead=0x75797c
const white=0xaba9a4
const recess=0x5c6366

// Scale the lantern stages to Amberg's 1870 elevation of the spire.
// Eight facets, two lights per facet and braces across the open interior.
export function lantern(body:Work,trim:Work){
  const ring=(i:number,r:number)=>{
    const a=i*Math.PI/4
    return axis.point(Math.sin(a)*r,Math.cos(a)*r)
  }
  const half=3.354*Math.tan(Math.PI/8)
  const wallFace=(i:number):Frame=>{
    const a=i*Math.PI/4
    return frame(ring(i,3.354),axis.dx*Math.cos(a)-axis.dz*Math.sin(a),
      axis.dz*Math.cos(a)+axis.dx*Math.sin(a))
  }
  const metal=body.iron,lt=trim.iron
  for(let i=0;i<8;i++){
    const f=wallFace(i)
    wall(metal,lead,f,-half,half,13.909,22.07)
    for(const s of sides){
      const x=half*s*.5
      const top=archFace(f,x,20.884,.479,.568)
      wall(lt,recess,f,x-.479,x+.479,17.465,20.892,.023)
      for(let j=0;j<12;j++){
        lt.tri(recess,f.pos(x,20.879,.023),top(Math.PI*j/12,0,.023),top(Math.PI*(j+1)/12,0,.023))
      }
      bead(lt,white,top,.005,-.05,.113,12)
      for(const q of sides)lt.box(white,f,x+q*.501,19.178,.061,.084,3.52,.146)
    }
    const ledge=[[-.234,-.198],[-.231,.04],[-.118,.086],[-.028,.24],
      [.079,.26],[.117,.079],[.227,.079],[.291,-.135]] as [number,number][]
    course(metal,lead,f,-half-.091,half+.091,21.975,ledge)
    course(metal,white,f,-half-.091,half+.091,26.345,ledge)
    for(const [h,y,w]of [[22.377,.257,.16],[23.38,.118,.049],[25.824,.296,.211],[26.171,.265,.321]]){
      metal.box(lead,f,0,h,-.072,2*half+w*.747,y,.164+w)
    }
    for(const x of [0,half]){
      const k=x===0?.81:1.168
      const p=f.point(x,0)
      metal.box(lead,f,x,24.073,0,.163*k,3.933,.233*k)
      for(const [y,h,r,d]of [[22.404,22.573,.222,.177],[22.573,23.28,.177,.097],
         [23.284,23.616,.183,.143],[23.526,25.353,.153,.102],[25.255,25.547,.123,.208],
         [25.486,25.703,.208,.186]]){
        lt.post(white,p,y,h,r*k,d*k,8)
      }
    }
    for(let j=0;j<2;j++){
      const x=(j-.5)*half
      const y=25.318
      const rr=half*.392
      const at=archFace(f,x,y,rr,.343)
      for(const s of sides){
        const edge=x+s*rr
        wall(metal,lead,f,edge-.072,edge+.072,y-.161,25.774,.127)
        raised(lt,recess,f,edge,y-.094,.122,.138,.212,.079,.023)
      }
      bead(lt,lead,at,0,-.099,.214,9)
      bead(lt,white,at,.044,.116,.046,9)
    }
    for(const s of sides)if(i<4)rod(metal,recess,f.pos(0,22.228,-.17),f.pos(half*s,25.877,-1.381),.085,5)
  }
  for(const [y,t,r,d] of [[21.96,22.254,3.84,3.55],[25.783,26.224,3.603,3.83],[26.27,26.731,3.788,4.031]]){
    metal.post(lead,bourse,y,t,r,d,8)
  }
  place('dragons',[bourse[0],26.708,bourse[1]],-Math.atan2(axis.dz,axis.dx))
}
