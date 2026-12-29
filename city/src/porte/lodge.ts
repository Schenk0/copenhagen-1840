import {random,type Frame} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'

// Small lights laid on the pitch, high on the tiled roof of the watch.
function rooflight({body,trim}:YardWork,f:Frame,x:number,high:number,slope:number){
  const at=(u:number,d:number,z:number)=>f.pos(x+u,high+(d+2.613)*slope+z,-d-2.282)
  const pane=(u:number,d:number,w:number,h:number,z:number,c:number)=>{
    body.iron.quad(c,at(u,d,z),at(u,d+h,z),at(u+w,d+h,z),at(u+w,d,z))
  }
  pane(-.428,-.427,.856,.846,.029,0x443329)
  pane(-.321,-.386,.642,.722,.047,0x263336)
  pane(-.294,-.371,.277,.323,.053,0x474944)
  pane(.027,.04,.281,.277,.053,0x505150)
  for(const s of sides){
    rod(body.wood,0x987450,at(s*.36,-.401,.092),at(s*.36,.371,.092),.051,5)
    rod(body.iron,0x807566,at(-.409,.389*s,.08),at(.409,.389*s,.08),.049,6)
    rod(trim.iron,0x33281e,at(.322*s,-.369,.019),at(.322*s,.369,.019),.04,5)
  }
  rod(trim.iron,0x584532,at(0,-.389,.081),at(0,.348,.081),.021,5)
  rod(trim.iron,0x584532,at(-.33,0,.073),at(.33,0,.073),.022,5)
}

// Work in the front wall's own frame, with its original door, eaves
// and sill heights. The watch posts stay in their original places.
export function lodgeDetail(w:YardWork,f:Frame,width:number,top:number,door:number,lightSlope=0){
  const {body,trim}=w
  const r=random(Math.round(width*511))
  const chalk=0xd6c4a4,grey=0x9e8a73,tar=0x483a2d
  const yaw=Math.atan2(f.dz,f.dx)
  groundContact(f.point(0,.164),yaw,width+.76,1.228,.71)
  groundContact(f.point(door,.411),yaw,2.638,1.122,.59)
  // The door fits behind a pale stone architrave. A timber board
  // protects the foot of each leaf.
  for(const s of sides){
    const x=door+s*.973
    body.stone.box(grey,f,x,1.402,.107,.194,2.786,.228)
    raised(trim.stone,chalk,f,x,1.494,.178,.168,2.077,.104,.019)
    body.stone.box(0x877466,f,x,.231,.119,.253,.477,.316)
    trim.stone.box(chalk,f,x,2.563,.144,.281,.121,.319)
    trim.wood.box(0x4e3e2e,f,door+s*.389,.265,.116,.742,.138,.047)
    if(lightSlope)rooflight(w,f,s*width*.179,3.492,lightSlope)
  }
  course(body.stone,chalk,f,door-1.159,door+1.159,top-.017,
    [[0,.01],[.048,.226],[.124,.241],[.145,.307],[.193,.388],[.264,.388],[.292,0]])
  body.stone.box(0x887967,f,door,.063,.17,2.146,.23,.514)
  raised(trim.stone,0xb5a089,f,door,.144,.298,2.117,.089,.242,.023)
  for(const s of sides){
    const end=s*width*.5
    const l=s<0?end:door+1.104,h=s<0?door-1.104:end
    trim.stone.box(grey,f,(l+h)*.5,.479,.03,h-l,.09,.124)
    for(let i=l;i<h-.012;){
      const size=Math.min(.57+r()*.647,h-i)
      raised(trim.stone,r()>.36?0x887969:0x9d8b72,f,i+size/2,.196,.006,size-.008,.464,.067+.023*r(),.016)
      i+=size
    }
    const p=end-.278*s
    groundContact(f.point(p,.422),yaw,.853,1.273,.746)
    for(const d of sides)trim.stone.box(grey,f,p+.102*d,.085,.445,.069,.151,.791)
    trim.stone.box(0x524c41,f,p,.037,.459,.171,.033,.748)
    trim.iron.box(tar,f,p,.373,.122,.22,.067,.219)
  }
}
