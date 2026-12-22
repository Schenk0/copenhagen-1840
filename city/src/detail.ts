import { roofline } from './attics'
import { lights, windowWidth } from './facade'
import * as T from 'three'
import { along, Batch, type Frame } from './geometry'
import { course, raised,rod } from './moulding'
import type { Front } from './designs'
import { opened } from './windows'

export const casement=new T.MeshStandardMaterial({
  transparent:true,opacity:.32,depthWrite:false,roughness:.088,metalness:.334,
  color:0x546862,side:T.DoubleSide
})
const zinc=0x5d5a50
const boot=0x373a35

function spout(iron:Batch,{face,h,w,seed}:Front){
  const u=.125
  const p=face.point(u,.182)
  const at=(y:number,n:number)=>face.pos(u,y,n)
  iron.post(zinc,p,.256,h-.42,.064,.058,9)
  for(let y=.36;y<h-.5;y+=2.78){
    iron.post(boot,p,y,y+.086,.074,.071)
    iron.post(0x807567,p,y+.06,y+.087,.074)
    iron.box(boot,face,u,y+.04,.08,.048,.057,.16)
  }
  rod(iron,zinc,at(h-.43,.182),at(h-.126,.357),.058,9)
  iron.post(0x504839,face.point(u,.342),h-.167,h-.021,.088,.132)
  rod(iron,zinc,at(.26,.182),at(.128,.339),.062,9)
  rod(iron,boot,at(.163,.308),at(.126,.342),.069)
  rod(iron,zinc,face.pos(-.035,h+.041,.329),face.pos(w+.035,h+.041,.329),.077,8)
  for(let a=.47;a<w;a+=2.73+seed%5*.03)
    rod(iron,boot,face.pos(a,h+.041,.329),face.pos(a+.046,h+.041,.329),.087)
}

function fixtures(wood:Batch,iron:Batch,stone:Batch,front:Front){
  const {face,seed,y,base,door:x,bw,edge,join,bottom}=front
  if(bw<1.58)return
  const h=base+y-.33
  const hh=h-.49-bottom
  const c=seed%2===0?join:0x443427
  const mid=(h+bottom-.49)/2
  // Multiple moulded rails and two raised fields per leaf.
  for(const s of [-1,1]){
    const u=x+s*.32
    for(const j of [0,1]){
      const cy=bottom+hh*(j?.73:.254)
      const height=hh*(j?.48:.29)
      raised(wood,join,face,u,cy,.142,.389,height-.108,.036,.023)
      for(const k of [-1,1]){
        wood.box(c,face,u+.254*k,cy,.126,.026,height+.021,.048)
        wood.box(join,face,u,cy+height*.501*k,.127,.53,.024,.044)
      }
    }
    raised(stone,edge,face,x+.778*s,(bottom+h)/2,.144,.164,h-bottom+.047,.058,.019)
    raised(stone,edge,face,x+.777*s,bottom+.164,.158,.205,.33,.083,.012)
    course(stone,edge,face,x+.777*s-.117,x+.777*s+.117,h-.45,[
      [-.111,.174],[-.043,.184],[-.017,.226],[.006,.25],[.032,.25],[.041,.175]
    ])
    for(const y of [mid-hh*.35,mid+hh*.35]){
      iron.post(boot,face.point(x+s*.677,.132),y-.064,y+.082,.017)
    }
    wood.box(0x231e17,face,x+s*.623,mid,.117,.012,hh-.01,.02)
  }
  raised(wood,join,face,x,mid,.1,.047,hh,.053,.013)
  raised(wood,c,face,x,bottom+.066,.102,1.339,.11,.053,.013)
  raised(stone,edge,face,x,h+.025,.188,1.829,.163,.052,.009)
  course(stone,edge,face,x-.982,x+.982,h,[
    [.095,.14],[.123,.205],[.137,.21],[.153,.202],[.189,.278],[.222,.309],[.243,.308],[.254,.13]
  ])
  if(seed%4<2){
    for(let i=0;i<7;i++){
      const end=(i-3)*.204
      rod(wood,edge,face.pos(x,h-.433,.157),face.pos(x+end,h-.058,.157),.011,4)
    }
  }
  for(const y of [h-.474,h-.038])wood.box(join,face,x,y,.164,1.366,.05,.058)
  if(seed%7===1){
    const l=x-1.09,r=x+1.09
    stone.tri(edge,face.pos(l,h+.235,.191),face.pos(x,h+.62,.191),face.pos(r,h+.235,.191))
    for(const q of [l,r])rod(stone,edge,face.pos(q,h+.263,.233),face.pos(x,h+.65,.233),.07,4)
  }
}

function openLeaf(wood:Batch,iron:Batch,glass:Batch,f:Frame,hinge:number,y:number,hh:number,half:number,sash:number,sign:number,angle:number,small:boolean){
  const v=sign*Math.cos(angle)*half,u=half*Math.sin(angle)
  const g=along(f.point(hinge,-.095),f.point(hinge+v,u-.095))
  const width=half-.038
  for(const p of [.019,width-.019])wood.box(sash,g,p,y+hh/2,0,.041,hh,.052)
  for(const h of [.015,hh-.015])wood.box(sash,g,width*.5,y+h,0,width,.05,.049)
  for(const h of small?[.334,.667]:[.5])wood.box(sash,g,width*.5,y+hh*h,0,width,.022,.035)
  for(const h of [.15,hh-.15])iron.post(0x584b3a,g.point(.008,.028),y+h,y+h+.094,.015)
  glass.quad(0xffffff,g.pos(.018,y,0),g.pos(.018,y+hh,0),g.pos(width-.018,y+hh,0),g.pos(width-.018,y,0))
}

export function finishFront(wood:Batch,ashlar:Batch,iron:Batch,glazed:Batch,front:Front){
  const {face,seed,w,h,base,bays,bw,floors,sash,edge,door,join,shutter,hasBay,portico,kind,key}=front
  const {pos}=face
  const storey=(h-base)/floors
  const half=windowWidth(bw)
  spout(iron,front)
  if(door>=0)fixtures(wood,iron,ashlar,front)
  const wall=front.gable?roofline(front).windows[0]:undefined
  const spans=wall?[[0,wall.x-wall.half],[wall.x+wall.half,w]]:[[0,w]]
  for(const [left,right] of spans)if(right-left>.06)course(ashlar,edge,face,left-.022,right+.022,h,[
    [-.379,.021],[-.351,.093],[-.331,.088],[-.3,.131],[-.258,.135],[-.181,.195],
    [-.116,.229],[-.101,.275],[-.067,.272],[-.048,.314],[-.01,.31]
  ])
  if(!wall&&(kind===3||seed%4===0)){
    for(let t=.159;t<w-.09;t+=.252)ashlar.box(edge,face,t,h-.181,.164,.137,.102,.136)
  }
  if(portico){
    for(const x of [.37,w-.32]){
      raised(ashlar,edge,face,x,h*.5,.014,.39,h-.38,.107,.024)
      for(let j=-1;j<2;j++)ashlar.box(0xaca089,face,x+j*.097,h*.5,.121,.023,h-.53,.009)
      ashlar.box(edge,face,x,base*.57,.085,.494,base*1.14,.206)
    }
  }
  if(bw<1.48)return
  const plane=-.108-.002*(seed%9)
  for(let i=0;i<bays;i++){
    const u=(i+.5)*bw
    const entrance=Math.abs(u-door)<.1
    if(!entrance && base>.68){
      const size=bw*.385
      for(const v of [-1,1]){
        ashlar.box(0x736855,face,u+v*size*.509,base*.5,.049,.048,.395,.098)
        ashlar.box(0x87785e,face,u,base*.5+v*.176,.046,size,.042,.093)
      }
      iron.box(boot,face,u,base*.5-.061,.084,size,.032,.024)
      for(let j=-2;j<=2;j++)iron.post(0x474541,face.point(u+j*size*.177,.095),base*.5-.16,base*.5+.165,.014)
    }
    for(let j=0;j<floors;j++){
      if(j===0&&entrance)continue
      const {y,head:top}=lights(base,storey,j,floors)
      const height=top-y
      const feature=j===0&&hasBay&&i>0&&i<bays-1
      if(feature)continue
      if(j<2){
        for(const s of [-1,1]){
          wood.box(sash,face,u+s*(half-.035),y+height*.5,plane,.046,height,.068)
          wood.box(sash,face,u,y+height*(s<0?.02:.984),plane,2*half,.045,.054)
        }
        wood.box(sash,face,u,y+height*.5,plane+.027,.063,height,.059)
        wood.box(sash,face,u,y+height*.656,plane+.044,2*half,.064,.074)
      }
      const ajar=opened(seed,i,j)
      if(ajar){
        openLeaf(wood,iron,glazed,face,u-half*ajar,y+.038,height*.625,half,sash,ajar,.67+seed%6*.193,seed%5===3)
      }
      if(shutter && bw>2.12 && !hasBay && j===0){
        for(const s of [-1,1]){
          const x=u+s*bw*.373
          raised(wood,join,face,x,y+.489*height,.089,bw*.176,.839*height,.025,.014)
          wood.box(0x30332e,face,x,y+height*.482,.113,bw*.179,.042,.011)
          iron.box(boot,face,x+.075*s,y+.287,.134,.104,.021,.024)
        }
      }
      if((j===1&&kind===3)||(j===0 && (seed%6===1||key==='Frimands:114'))){
        for(const s of [-1,1]){
          const x=u+s*(half+.063)
          raised(ashlar,edge,face,x,y+height*.5,.002,.123,height+.067,.102,.016)
          raised(ashlar,edge,face,x,top+.033,.012,.165,.124,.114,.01)
          if(portico){
            ashlar.box(edge,face,u+half*s*.8,y-.162,.072,.149,.206,.198)
            ashlar.box(edge,face,u+half*s*.8,top+.149,.063,.133,.16,.188)
          }
        }
        course(ashlar,edge,face,u-half-.142,u+half+.142,top,[
          [.0,-.013],[0,.098],[.037,.129],[.091,.122],[.144,.175],[.17,.175],[.177,-.004]
        ])
        if(portico && i===Math.floor(bays/2)){
          ashlar.tri(edge,pos(u-half-.152,top+.175,.037),pos(u,top+.481,.037),pos(u+half+.152,top+.175,.037))
          for(const s of [-1,1])rod(ashlar,edge,pos(u,top+.477,.104),pos(u+s*(half+.18),top+.179,.104),.052,4)
        }
      }
    }
  }
}
