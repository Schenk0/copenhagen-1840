import {dress} from '../models'
import {rod} from '../moulding'
import {sides,shifted,wall} from '../mason'
import {pediment} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {statue} from '../rosenborg/crest'
import {seal} from '../soelvgade/masonry'
import {face} from '../holmen/yard/plan'
import type {Frame} from '../geometry'
import type {YardWork} from '../wing'
import {courtHouse,palace,palaceEnd,screen,stable,wings} from './site'
import {dark,dusk,entry,frontage,ivory,ochre,pier,quarters} from './masonry'

const sandstone=0xc6ab82,cream=0xdec7a3,plaster=0xc39a6f
const {PI,sin,cos}=Math

// Eigtved's balustrade has oval cut-outs. Keep the sky visible through
// the holes and line their inner edges so that they read at a raking angle.
function parapet(w:YardWork,f:Frame,a:number,b:number,h:number){
  const body=w.body.stone
  const count=Math.floor((b-a)/.643),step=(b-a)/count
  const n=.058
  body.box(sandstone,f,(a+b)/2,h+.062,n,b-a,.166,.437)
  body.box(ivory,f,(a+b)/2,h+1.046,n,b-a,.177,.498)
  for(let j=0;j<count;j++){
    const x=a+(j+.5)*step,p=f.pos
    const at=(i:number,out:boolean,v:number)=>{
      const r=PI*(i/6+.25)
      const c=cos(r),s=sin(r),k=Math.max(Math.abs(c),Math.abs(s))
      return p(x+c*(out?step*.501/k:.184),h+.542+s*(out?.418/k:.351),v)
    }
    for(let i=0;i<12;i++){
      const u=i+1
      for(const s of sides){
        const v=n+s*.128
        body.quad(cream,at(i,false,v),at(i,true,v),at(u,true,v),at(u,false,v))
      }
      body.quad(0x978465,at(i,false,-.07),at(u,false,-.07),at(u,false,.186),at(i,false,.186))
    }
  }
}

function gallery(w:YardWork){
  const h=5.728,half=screen.w*.5
  for(const j of [0,2]){
    const f=face(screen,j).f
    frontage(w,screen,j,{count:11,width:2.036,high:h,paint:plaster,wall:'straw',rows:[[1.197,3.126]],
      spring:3.71,rise:.861,cap:sandstone})
    parapet(w,f,0,screen.w,h)
    for(const s of sides){
      pier(w,f,half+s*2.961,.186,h,.542)
      const x=half+s*3.976
      w.body.stone.box(cream,f,x,6.235,.163,.496,1.559,.633)
      const u=half+s*3.378
      const p=f.pos
      for(let i=0;i<11;i++){
        const point=(k:number)=>p(u-s*k*.288,6.812+1.258*sin(k*PI/20)**2,.202)
        rod(w.body.stone,sandstone,point(i),point(i+1),.213,7)
      }
      dress(f)('festoon',half+s*1.927,6.689,.31,0,.647)
      dress(f)('lantern',half+s*3.644,2.234,.252,0,1.226)
    }
    seal(w,f,half,7.144,.254,1.611)
  }
  w.body.get('sheet').box(0x687569,screen.f,half,h-.097,-screen.depth/2,screen.w,.142,screen.depth)
  entry(w,screen,3.71,.861,true,0x354b46)
}

function corps(w:YardWork){
  const h=13.811,rows:[number,number][]=[[1.249,2.711],[5.763,3.648],[10.649,1.842]]
  for(const range of [palace,...wings]){
    const centre=range===palace
    for(let j=0;j<4;j++){
      const {f,w:width}=face(range,j)
      const end=j%2===1,front=centre?j===0:j===2
      const count=end?3:centre?13:17
      // Both courtyard faces return behind the central block. Reverse
      // the blind bays when the face is read in the opposite direction.
      const tucked=!centre&&j===2?[0,1,2,3,4,5]:[]
      if(centre&&end){
        wall(w.body.get('straw'),plaster,f,0,width,-.091,h)
        continue
      }
      frontage(w,range,j,{count,high:h,rows,paint:plaster,cap:sandstone,sash:0xeee1c8,
        wall:'straw',grand:front&&!end,blind:range===wings[0]?tucked.map(i=>16-i):tucked})
      for(const y of [4.625,10.122])w.body.stone.box(sandstone,f,width*.5,y,.084,width,.223,.201)
      if(!front&&!end)continue
      for(const x of [.269,width-.269])pier(w,f,x,.137,h,.514,sandstone)
      if(centre){
        const mid=width/2
        for(const s of sides)for(const d of [1.5,2.5])
          pier(w,f,mid+s*d*width/count,4.736,h,.544,cream)
        const ped=shifted(f,0,.191)
        pediment(w,ped,mid,h,5*width/count+.51,3.572,5.317,sandstone)
        seal(w,ped,mid,h+1.593,.414,1.341)
        for(const s of sides)dress(ped)('festoon',mid+s*2.241,h+1.298,.313,0,.909)
        w.body.stone.box(sandstone,f,mid,4.871,.57,9.023,.391,1.783)
        parapet(w,shifted(f,0,1.272),mid-4.431,mid+4.431,5.039)
      }
    }
    const roof=pitched(w.body,range.p,h,centre?5.436:4.091,dusk,.445)
    for(const q of [.069,.321,.708,.949])roof(q,0x9d825e)
    if(!centre)for(const x of [6.397,17.521,28.963,43.53])dormer(w.body,range.f,x,h,-.33,Math.round(x*11),false,dusk)
  }
  entry(w,palace)
}

export function royal(w:YardWork){
  gallery(w)
  corps(w)
  quarters(w,palaceEnd,{bays:33,paint:plaster,high:10.129,rise:4.492,wall:'straw',tile:dusk,
    doors:[3,17,29],chimneys:[.073,.251,.517,.763,.928],dormers:[11,21,36,49,61,83]})
  quarters(w,courtHouse,{bays:15,paint:ochre,high:7.291,doors:[1,6,12],dormers:[8,17,26,34]})
  quarters(w,stable,{bays:13,paint:0xc2a57a,high:6.768,doors:[2,4,9,10],tile:0x99432c,
    wall:'straw',sash:dark,chimneys:[.187,.822]})
  const pedestals={body:w.body,detail:w.trim,relief:w.trim}
  for(const s of sides){
    const x=screen.w/2+3.983*s
    statue(pedestals,screen.f,x,7.033,-.126,1.692)
  }
}
