import * as T from 'three'
import {box,performer,piece,smooth,staging} from '../gadeliv/stage'
import {iron,oak,pine,tar} from '../gammelholm/timber'
import {frame} from '../geometry'
import {rod} from '../moulding'
import {skin} from './launch'
import {caulkingHits,caulkingCycle,launch} from './signals'

const {min,max,sin,cos}=Math

// Place the blade on a plank seam and put the mallet's end against the
// iron. Both palms follow the tools, including the small after-bounce.
export function shipwright(parent:T.Group){
  const u=.042,n=-1.988
  const p=launch.point(u,n),yaw=Math.atan2(launch.dz,-launch.dx)
  const f=frame(p,-launch.dx,-launch.dz)
  const stage=staging(parent,{p,yaw,f,at:(x,z)=>f.point(x,-z)},'Gamle Dok · Kalfatring')
  stage.occupy(0,0,.574,.412)
  const {pose,plant,grasp,expression}=performer(stage.root,3,4)
  const {pelvis,spine,chest,head}=pose
  const tool=piece(stage.root,b=>{
    box(b,0x645e55,0,0,-.031,.076,.013,.062)
    rod(b,iron,[0,0,-.04],[0,0,-.224],.014,8)
    rod(b,0x62584f,[0,0,-.168],[0,0,-.218],.022,9)
    rod(b,0xa39a8b,[0,0,-.209],[0,0,-.224],.025,10)
  })
  const mallet=piece(stage.root,b=>{
    rod(b,oak,[0,0,-.005],[0,0,-.226],.054,12)
    rod(b,pine,[0,0,0],[0,0,-.006],.05,12)
    rod(b,pine,[0,0,-.226],[0,0,-.231],.051,12)
    for(const z of [-.045,-.176])rod(b,iron,[0,0,z],[0,0,z+.023],.057,12)
    rod(b,pine,[-.021,.024,-.115],[.256,-.218,-.115],.018,8)
    rod(b,tar,[.197,-.167,-.115],[.265,-.227,-.115],.022,8)
  })
  const palm=new T.Vector3(),tip=new T.Vector3()
  stage.cue((time,d)=>{
    const t=time%caulkingCycle
    const ready=smooth(t,.032,.739)-smooth(t,6.392,7.416)
    const advance=smooth(t,3.126,4.039)
    let lift=0,blow=0,bounce=0
    for(const hit of caulkingHits){
      const a=t-hit
      if(a<-.421||a>.417)continue
      lift+=smooth(a,-.42,-.151)*max(0,1-(max(0,a+.151)/.151)**2)
      blow+=1-min(1,Math.abs(a)/(a<0?.117:.208))
      bounce+=a<0?0:Math.exp(-a*16)*sin(38*a)
    }
    const slide=.094-.183*advance,breath=.5+.5*cos(time*2.813)
    const x=u-slide
    const [a,h,b]=skin(x,6/9,-1)
    const z=(a-p[0])*launch.dz-(b-p[1])*launch.dx
    tool.position.set(slide*ready-.243*(1-ready),h*ready+(1-ready)*(.981+.064*breath),
      z*ready+.428*(1-ready)-.008*bounce)
    tool.rotation.set(-.38*ready-.226,.171*(1-ready),0)
    palm.set(0,0,-.127).applyQuaternion(tool.quaternion).add(tool.position)
    tip.set(0,0,-.224).applyQuaternion(tool.quaternion).add(tool.position)
    mallet.position.set(tip.x+.227*lift+.479*(1-ready),tip.y+.286*lift+.259*(1-ready),
      tip.z-.271*lift-.173*(1-ready)-.046*bounce-.021*(1-blow))
    mallet.rotation.set(tool.rotation.x+.688*lift+.429*(1-ready),.468*lift,-.524*lift,'YXZ')
    pelvis.bone.position.set(.007+.064*slide,.921-.062*ready-.018*blow,.031+.103*ready)
    spine.bone.rotation.set(.144+.164*ready-.049*lift+.034*blow,.14*ready-.251*lift,-.063*ready)
    chest.bone.rotation.set(.053*breath,-.082*ready-.176*lift,.038*lift)
    head.bone.rotation.set(.271+.112*ready+.034*breath-.078*lift,slide-.138*ready,.069*ready)
    plant(0,-.176,.093,.132,0,-.154,1)
    plant(1,.182,.093,-.148,0,.292,1)
    grasp(0,palm.x,palm.y,palm.z,-1.364,.217,.151)
    palm.set(.173,-.147,-.115).applyQuaternion(mallet.quaternion).add(mallet.position)
    grasp(1,palm.x,palm.y,palm.z,-1.027+.434*lift,-.321,-.24)
    expression(time,d,.048+.072*(1-ready),.372+.489*blow)
  })
  return stage.finish()
}
