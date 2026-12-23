import {frame, type P} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {sphere, turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {crossing as f} from './plan'
import {bronze, copper, gilding, iron} from './stonework'

const {PI, sin, cos}=Math
const pitch=PI/4, patina=0x75a290, oxide=0x446156

// The two open lanterns of the crossing. Offset the octagon half a face
// so we see the bells through it when approaching along either axis.
export function lanterns({body,trim}:YardWork){
  const sheet=body.get('sheet')
  function cap(profile:P[],ribbed=false){
    turnings(sheet,copper,f,0,0,profile,8,pitch*.5)
    if(!ribbed)return
    for(let i=0;i<8;i++){
      const a=pitch*(i+.5)
      const path=profile.map(([h,r])=>f.pos(cos(a)*r,h,sin(a)*r))
      for(let j=1;j<path.length;j++)rod(body.iron,patina,path[j-1],path[j],.041)
    }
  }
  function stage(r:number,y:number,top:number,w:number){
    for(let i=0;i<8;i++){
      const a=pitch*(i+.5),x=r*cos(a),z=r*sin(a)
      const p=f.point(x,z)
      body.iron.post(oxide,p,y,top,w,w,8)
      for(const h of [y,top-.26]){
        body.iron.post(copper,p,h,h+.24,w*1.41,w*1.33,8)
        trim.iron.post(patina,p,h+.111,h+.174,w*1.49,w*1.49)
      }
      const c=f.pos(x,top-.48,z)
      for(const s of sides){
        const b=a+s*.198
        rod(trim.iron,oxide,c,f.pos(r*cos(b),top-.016,r*sin(b)),.088)
      }
      rod(trim.iron,patina,f.pos((r+w)*cos(a),y,(r+w)*sin(a)),f.pos((r+w)*cos(a),top,(r+w)*sin(a)),.03)
    }
  }
  cap([[14.63,1.93],[17.78,1.93],[17.82,2.035],[17.97,2.035],[18.06,2.225],[18.22,2.225],
    [18.29,1.994],[18.42,1.99],[18.46,0]])
  stage(1.812,18.36,20.56,.169)
  for(const s of sides){
    const y=s===1?18.69:19.01,r=s===1?.92:.69
    turnings(body.iron,bronze,f,s*.734,.074,
      [[y,.781*r],[y+.083,.769*r],[y+.17,.637*r],[y+.458,.535*r],[y+.95*r,.431*r],
        [y+1.06*r,.336*r],[y+1.14*r,.127*r],[y+1.26*r,.081*r],[20.65,.081*r]],16)
    sphere(body.iron,iron,f,s*.734,y,.074,.144)
  }
  body.wood.box(iron,f,0,20.273,0,3.586,.276,.24)
  cap([[20.39,0],[20.39,1.991],[20.49,2.126],[20.55,2.063],[20.68,2.32],[20.78,2.363],[20.869,2.23]])
  cap([[20.86,2.23],[20.97,2.095],[21.21,2.043],[21.64,1.985],[22,1.866],[22.33,1.681],
    [22.66,1.416],[22.915,1.244],[23.173,1.105],[23.45,1.046]],true)
  cap([[23.442,1.046],[23.47,1.165],[23.565,1.21],[23.67,1.012],[24.02,1.019],[24.08,1.21],
    [24.19,1.235],[24.28,1.347],[24.39,1.345],[24.45,1.178],[24.45,0]])
  stage(1.047,24.42,26.964,.134)
  cap([[26.91,0],[26.91,1.188],[27.053,1.292],[27.11,1.434],[27.21,1.434],[27.311,1.222],[27.454,1.183]])
  cap([[27.45,1.183],[27.529,1.053],[27.736,.906],[28.114,.765],[28.931,.566],[30.13,.418],
    [31.68,.275],[32.998,.132]],true)
  body.iron.post(bronze,f.point(0,0),32.93,36.64,.077,.037)
  sphere(body.iron,gilding,f,0,33.2,0,.298,12,.344)
  sphere(body.iron,gilding,f,0,36.634,0,.089)
  const flag=frame(f.point(0,0),.955,.297)
  for(const h of [35.34,36.18])rod(body.iron,gilding,flag.pos(-.033,h,0),flag.pos(1.14,h,0),.044)
  // Openwork crown and Frederik IV's cipher.
  body.iron.box(gilding,flag,.173,35.764,0,.074,.82,.055)
  body.iron.box(gilding,flag,.385,36.065,0,.478,.076,.057)
  body.iron.box(gilding,flag,.331,35.803,0,.344,.073,.056)
  for(const s of sides)rod(body.iron,gilding,flag.pos(.849,35.46,0),flag.pos(.849+s*.241,35.991,0),.054)
  body.iron.quad(gilding,flag.pos(1.11,35.3,0),flag.pos(1.11,36.194,0),flag.pos(2.18,36.109,0),flag.pos(1.496,35.79,0))
  body.iron.tri(gilding,flag.pos(1.11,35.3,0),flag.pos(1.496,35.79,0),flag.pos(2.18,35.39,0))
  sphere(body.iron,gilding,f,0,35.259,0,.108)
}
