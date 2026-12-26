import {type Frame} from '../geometry'
import {rod} from '../moulding'
import {buildWing,front,type YardWork,type Exterior} from '../wing'
import {glass} from '../windows'
import {brewery,malt} from './layout'
import {sidesOf,signs} from './site'

const brick=0xb79770,tile=0x9a4f38,oak=0x573823
const roofLine=8.561,shoulder=25.937,ridge=31.723,halfRoof=5.667

function loft({body,trim}:YardWork,f:Frame,x:number,bottom:number,id:number,door:boolean){
  const w=door?.831:.591,y=bottom+(door?2.708:1.923),p=f.pos
  body.stone.box(0x41352b,f,x,(bottom+y)/2,.041,w*2+.178,y-bottom+.192,.111)
  if(door){
    for(let i=0;i<10;i++)
      trim.wood.box(0x633f2c,f,x+(i-4.5)*.165,(bottom+y)/2,.103,.155,y-bottom,.054)
    for(const high of [bottom+.33,y-.349])trim.iron.box(0x37302b,f,x,high,.139,w*2,.087,.047)
    body.stone.box(0x8c745e,f,x,bottom-.122,.181,1.976,.241,.439)
  }else{
    glass(body.panes,0x684d3c,id,p(x-w,bottom,.116),p(x-w,y,.116),p(x+w,y,.116),p(x+w,bottom,.116))
    for(const u of [-1,0,1])trim.wood.box(oak,f,x+w*u,(bottom+y)/2,.149,.063,y-bottom,.078)
    trim.wood.box(oak,f,x,bottom+1,.157,2*w,.082,.062)
  }
}

export function brew(w:YardWork){
  const {body}=w
  const side:Exterior={family:'straw',colour:brick,sash:0x694837,bays:9,door:[2,6],rows:[[.947,3.456],[5.637,7.693]]}
  const brickwork=body.get('straw')
  for(const [j,{f,length}] of sidesOf(malt).entries()){
    const x=length*.5,p=f.pos
    front(w,f,length,roofLine,j%2?side:{...side,bays:7,door:[3]},1209+j*53)
    if(j%2){
      body.roof.quad(tile,p(-.346,roofLine,.356),p(-.346,shoulder,-10.494),p(length+.346,shoulder,-10.494),
        p(length+.346,roofLine,.356),length*.479,10.223)
      body.roof.quad(tile,p(-.346,shoulder,-10.494),p(5.252,ridge,-16.161),p(length-5.252,ridge,-16.161),
        p(length+.346,shoulder,-10.494),length*.479,4.118)
      if(j===1)body.wood.box(oak,f,x,ridge,-16.164,length-10.364,.16,.181)
      // Projecting loading dormer with a short jib towards the quay.
      brickwork.box(brick,f,x,11.068,-2.445,3.923,5.052,4.893)
      brickwork.tri(brick,p(x-1.962,13.553,0),p(x,16.176,0),p(x+1.962,13.553,0))
      loft(w,f,x,9.066,1000+j,true)
      for(const s of signs){
        const u=x+2.186*s
        body.roof.quad(tile,p(u,13.414,.435),p(x,16.334,.435),p(x,16.334,-5.616),p(u,13.414,-5.616),2.921,1.857)
      }
      body.wood.box(oak,f,x,13.445,.829,.258,.278,2.617)
      rod(w.trim.wood,oak,p(x,13.398,1.991),p(x,8.107,1.991),.036,6)
      continue
    }
    brickwork.quad(brick,p(0,roofLine,0),p(x-halfRoof,shoulder,0),p(x+halfRoof,shoulder,0),p(length,roofLine,0),
      length*.55,9.18)
    body.roof.tri(tile,p(x-halfRoof,shoulder,.346),p(x,ridge,-5.252),p(x+halfRoof,shoulder,.346),[0,0],[2.65,4.1],[5.3,0])
    for(const s of signs){
      rod(body.roof,0x894935,p(x+s*halfRoof,shoulder,.346),p(x,ridge,-5.252),.143,7)
      rod(body.wood,oak,p(x+s*16.488,roofLine,.306),p(x+s*halfRoof,shoulder,.306),.126,6)
    }
    for(let i=0;i<4;i++){
      const n=[3,2,2,1][i]
      for(let k=-n;k<=n;k++)
        loft(w,f,x+k*3.747,9.19+i*4.183+(k?.533:0),331+i*16+k,k===0)
    }
    body.wood.box(oak,f,x,25.13,.731,.316,.381,3.083)
    rod(body.iron,0x403931,p(x,25.31,1.922),p(x,24.838,1.922),.188,9)
    rod(body.wood,oak,p(x,24.838,1.922),p(x,19.273,1.922),.043,5)
  }
  for(const [i,h] of brewery.slice(1).entries()){
    const wing:Exterior={...side,bays:i?2:4,door:[1]}
    buildWing(w,h,{front:wing,back:wing,otherEnd:wing,roof:{high:i?8.673:11.037,rise:i?4.639:8.558,tile}},1704+i)
  }
}
