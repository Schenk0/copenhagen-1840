import type {Frame,P,V} from '../geometry'
import {arch,archFace,shifted} from '../mason'
import {course,rod,raised} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {faces} from './site'
import {type Castle,oxide,tin} from './lead'
import {red,light,stone,shadow,lightwell} from './face'

// The gables in From's view are interlocking scrolls with a figure in
// a central niche. The flanking ornaments predate Meldahl's zinc casts.
function scroll(w:Castle,f:Frame,u:number,h:number,n:number,s:number,r:number){
  const at=(i:number)=>{
    const a=1.48-i*2.733*Math.PI/21
    const radius=r*(.08+.92*(21-i)/21)
    return f.pos(u+s*radius*Math.cos(a),h+radius*Math.sin(a),n)
  }
  for(let i=0;i<21;i++)rod(w.detail.stone,light,at(i),at(i+1),.064*r+.019,5)
  sphere(w.detail.stone,light,f,u,h,n,.096)
}

function finial(w:Castle,f:Frame,x:number,h:number,scale:number){
  const p:P[]=[[0,.145],[.148,.145],[.192,.191],[.218,.191],[.24,.099],[.441,.142],[.689,.071],[.751,.106],[.838,.104],[1.369,.012]]
  turnings(w.body.stone,stone,f,x,-.081,p.map(([y,r])=>[h+y*scale,r*scale]),7)
  sphere(w.detail.stone,light,f,x,h+1.362*scale,-.081,.059*scale)
}

export function statue(w:Castle,f:Frame,x:number,h:number,n:number,size:number){
  const p=(u:number,y:number,d=0)=>f.pos(x+size*u,h+size*y,n+d*size)
  const part=(a:V,b:V,r:number,c=light)=>rod(w.detail.stone,c,p(...a),p(...b),r*size,7)
  const levels:P[]=[[.06,.186],[.11,.145],[.463,.142],[.634,.106],[.721,.165],[.756,.079],[.823,.042]]
  turnings(w.body.stone,stone,f,x,n,levels.map(([y,r])=>[h+y*size,r*size]),7)
  sphere(w.body.stone,light,f,x+.027*size,h+.863*size,n+.012*size,.083*size,8,.117*size)
  for(const s of faces){
    const t=s>0?.05:.18
    part([.116*s,.702,0],[.184*s,.563+t,.107],.052)
    part([.184*s,.563+t,.107],[.112*s,.41+t*2,.132],.039)
    part([.068*s,.646,.077],[.121*s,.121,.121],.029)
  }
  w.body.stone.box(stone,f,x,h+.031*size,n,.376*size,.105*size,.367*size)
}

function niche(w:Castle,f:Frame,x:number,h:number,s:number){
  const at=archFace(f,x,h+1.284*s,.481*s,.509*s)
  const b=w.body.stone,p=f.pos
  b.box(shadow,f,x,h+.649*s,.023,.99*s,1.321*s,.085)
  for(let i=0;i<12;i++){
    b.tri(shadow,p(x,h+1.284*s,.068),at(i*Math.PI/12,0,.068),at((i+1)*Math.PI/12,0,.068))
  }
  arch(w.detail.stone,light,at,0,.125*s,.064,.186,9,1)
  for(const side of faces)b.box(stone,f,x+side*.549*s,h+.649*s,.114,.131*s,1.312*s,.204)
  raised(w.body.stone,stone,f,x,h-.019,.056,1.275*s,.149*s,.362*s,.024)
  statue(w,f,x,h+.052*s,.246,1.523*s)
}

function parapet(w:Castle,f:Frame,points:P[]){
  for(let i=1;i<points.length;i++){
    const [y0,r0]=points[i-1],[y1,r1]=points[i]
    const p=f.pos
    for(const n of [0,-.339]){
      w.body.get('red').quad(red,p(-r0,y0,n),p(-r1,y1,n),p(r1,y1,n),p(r0,y0,n))
    }
    for(const s of faces){
      const a=s*r0,b=s*r1
      w.body.stone.quad(stone,p(a,y0,.104),p(b,y1,.104),p(b,y1,-.401),p(a,y0,-.401))
      rod(w.body.stone,stone,p(a,y0,.077),p(b,y1,.077),.109,6)
      rod(w.detail.stone,light,p(a,y0,.159),p(b,y1,.159),.051,5)
      rod(w.detail.stone,tin,p(a,y0,-.365),p(b,y1,-.365),.064,5)
    }
  }
}

export function gable(w:Castle,f:Frame){
  const points:P[]=[[14.131,5.156],[14.339,5.17],[14.347,4.846],[14.742,4.815],[15.191,4.577],
    [15.471,4.22],[15.826,3.396],[16.158,3.046],[16.511,2.966],[16.565,3.166],[16.75,3.176],
    [16.781,2.822],[17.904,2.818],[17.936,3.066],[18.142,3.072],[18.162,2.656],
    [18.521,2.374],[19.027,2.073],[19.682,1.788],[20.162,1.676],[20.187,1.796],
    [20.331,1.809],[20.355,1.571],[21.232,1.57],[21.272,1.753],[21.515,1.755],
    [21.54,1.422],[21.797,1.143],[22.33,.908],[22.418,.946],[22.532,.683],[22.638,.627],[23.075,.291],[23.108,0]]
  parapet(w,f,points)
  for(const [h,r] of [[14.217,5.193],[16.593,3.164],[18.073,3.084],[20.262,1.822],[21.398,1.741]]){
    course(w.body.stone,stone,f,-r,r,h,[[-.093,-.061],[-.086,.092],[-.034,.146],[.048,.173],[.095,.092],[.108,-.148]])
  }
  for(const s of faces){
    finial(w,f,4.918*s,14.265,.966)
    statue(w,f,2.862*s,18.212,-.068,1.117)
    finial(w,f,1.569*s,21.515,.772)
    scroll(w,f,3.987*s,15.004,.095,s,.637)
    scroll(w,f,1.46*s,15.954,.121,-s,.593)
    scroll(w,f,1.094*s,18.839,.093,s,.542)
    scroll(w,f,.791*s,21.941,.111,s,.357)
    lightwell(w,shifted(f,0,.189),s*1.204,16.798,s+39,.673,.861,false)
    const p=f.pos
    for(const [x,h,r] of [[.031,20.735,.325],[.649,20.748,.22],[1.186,20.766,.132]]){
      const mid=x*s
      for(let j=0;j<12;j++){
        const at=(k:number)=>p(mid+r*Math.cos(k*Math.PI/6),h+r*1.066*Math.sin(k*Math.PI/6),.089)
        rod(w.detail.stone,light,at(j),at(j+1),.052,5)
      }
    }
  }
  niche(w,f,0,14.409,1.121)
  niche(w,f,0,18.246,1.004)
  finial(w,f,0,23.041,1.312)
}

export function dormer(w:Castle,f:Frame){
  const b=w.body.get('red'),p=f.pos
  for(const s of faces){
    b.quad(red,p(2.103*s,14.1,-.12),p(2.103*s,17.716,-.12),p(2.103*s,17.716,-2.603),p(2.103*s,14.1,-2.603))
    w.body.get('sheet').quad(oxide,p(2.146*s,17.67,0),p(0,20.327,0),p(0,20.327,-4.421),p(2.146*s,17.67,-4.421),3.431,4.357)
  }
  const points:P[]=[[14.148,2.685],[14.389,2.706],[14.566,2.246],[14.997,2.114],[17.296,2.094],[17.387,2.346],
    [17.641,2.33],[17.665,2.097],[18.141,2.071],[18.653,1.921],[18.946,1.659],[19.314,1.118],
    [19.767,1.072],[19.814,1.23],[19.936,1.193],[20.139,.783],[20.491,.572],[20.661,0]]
  parapet(w,f,points)
  lightwell(w,shifted(f,0,.172),0,15.022,82,1.437,1.956,false)
  for(const s of faces){
    scroll(w,f,2.267*s,14.793,.126,-s,.451)
    scroll(w,f,1.529*s,18.256,.112,s,.52)
    w.body.stone.box(stone,f,2.026*s,15.936,.041,.199,2.913,.154)
  }
  w.body.stone.box(stone,f,0,17.524,.134,4.756,.161,.423)
  niche(w,f,0,17.78,.913)
  finial(w,f,0,20.646,1.066)
}
