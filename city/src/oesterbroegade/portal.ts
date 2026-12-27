import {position} from '../gates/site'
import {along,dist,type Frame,type P} from '../geometry'
import {arch,archFace,bead,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {frame,leaf} from '../nyhavn/lodging/joinery'
import type {YardWork} from '../wing'
import type {carriage} from './plan'

const oak=0x5c4231,stone=0xb6a486,chalk=0xe0d4b8,lead=0x483e35

// Both façades follow the survey. Keep each jamb parallel to its mate
// where the far wall is skewed, including the spring line of the vault.
export function port(f:Frame,c:P,d:P,gate:typeof carriage){
  const {x,w,h,rise}=gate
  const rear=along(c,d),len=dist(c,d),[u]=position(f,c),[t]=position(f,d)
  const scale=len/(u-t),back=(k:number)=>(u-k)*scale
  const near={x,y:-.094,h:h+.094,w},far={...near,x:back(x),w:w*scale}
  const spring=h-rise
  function vault(work:YardWork,colour:number){
    const {body,trim}=work
    const broad=w>3
    const rim=(f:Frame,p:typeof near,fine:boolean)=>{
      const r=fine?.38:.192
      const ring=archFace(f,p.x,spring,p.w*.5,rise)
      for(let i=0;i<24;i++){
        const a=ring(i*Math.PI/24,0,-.004),b=ring((i+1)*Math.PI/24,0,-.004)
        body.stone.quad(stone,a,b,[b[0],h+.009,b[2]],[a[0],h+.009,a[2]])
      }
      arch(body.stone,fine?chalk:stone,ring,0,r,-.024,.162,fine?17:11)
      bead(trim.stone,0x948066,ring,.056,.127,.026)
      if(fine)bead(trim.stone,chalk,ring,r-.064,.116,.077)
      for(const s of sides){
        const u=p.x+s*(p.w+r)*.5
        body.stone.box(stone,f,u,spring*.5,.027,r,spring,.161)
        for(let i=0;i<(fine?8:6);i++){
          const y=spring/(fine?8:6)
          raised(trim.stone,i<2?0xa39580:fine?chalk:stone,f,u,y*(i+.5),.091,r,y-.006,.048,.009)
        }
        course(body.stone,chalk,f,u-r*.5-.065,u+r*.5+.065,spring,
          [[-.155,.022],[-.153,.214],[-.098,.214],[-.064,.242],[.017,.242],[.021,.001]])
        if(fine){
          const p=f.point(u-s*.118,.192)
          body.stone.post(0x88796b,p,-.051,.643,.218,.116,10)
          trim.stone.post(0xa19279,p,.638,.714,.116,.014,10)
        }
      }
      return ring
    }
    const a=rim(f,near,broad),b=rim(rear,far,false),v=body.get('whitewash')
    for(let i=0;i<24;i++){
      const l=i*Math.PI/24,r=(i+1)*Math.PI/24
      v.quad(0xdacdb1,a(l,0,0),a(r,0,0),b(Math.PI-r,0,0),b(Math.PI-l,0,0),.109,3.8)
    }
    for(const z of [.212,gate.depth-.163])bead(body.wood,oak,a,-.072,-z,.074)
    for(const s of sides){
      const edge=x+s*w*.5
      const p=f.point(edge,0),q=rear.point(back(edge),0)
      const side=s<0?along(p,q):along(q,p),length=dist(p,q)
      wall(v,0xd3c5a7,side,0,length,-.052,spring)
      body.wood.box(broad?0x7b867d:0x73614e,side,length*.5,.498,.009,length,1.008,.036)
      for(const z of [.099,1.012,spring-.092]){
        body.wood.box(z>1.3?oak:colour,side,length*.5,z,.057,length,.124,.088)
      }
      for(const t of [.235,.732]){
        body.stone.box(stone,side,length*t,spring*.5,.042,.261,spring,.111)
        trim.stone.box(chalk,side,length*t,spring-.142,.081,.343,.193,.131)
      }
      const door=length*(broad?.453:.357),ww=broad?1.373:1.034
      frame(work,side,door,.111,ww,2.218,oak)
      leaf(work,along(side.point(door-ww*.5,.071),side.point(door,.071)),ww,.124,2.212,colour)
      body.stone.box(0x807667,side,door,.072,.118,ww+.201,.138,.222)
      // Leaves lie folded inside the covered way.
      const hinge=along(f.point(edge-s*.089,-.119),f.point(edge-s*.084,-1.487))
      leaf(work,hinge,w*.5-.029,.052,spring-.127,colour)
      for(const y of [.363,spring-.332]){
        trim.iron.box(lead,hinge,w*.21,y,-.066*s,w*.361,.056,.042)
        rod(trim.iron,lead,hinge.pos(0,y-.078,0),hinge.pos(0,y+.078,0),.041,8)
      }
      for(const r of [0,.414])body.stone.box(r?0x7d7161:0x988875,f,edge-s*(.222+r),.022,-length*.5,r?.074:.324,.039,length+.063)
    }
    const l=x-w*.5,r=x+w*.5,n=.023
    body.get('graniteSetts').quad(0xc0ad96,f.pos(l,.021,n),rear.pos(back(l),.021,n),
      rear.pos(back(r),.021,n),f.pos(r,.021,n),gate.depth*.448,w*.448)
  }
  return {rear,len,near,far,vault}
}
