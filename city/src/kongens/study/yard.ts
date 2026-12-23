import {along,dist,type P} from '../../geometry'
import {doorLeaf,pierce} from '../../holmen/stonework'
import {elevation,rows} from '../../holmen/yard/exterior'
import {course} from '../../moulding'
import {dormer,pitched} from '../../pitched'
import type {YardWork} from '../../wing'
import {chalk,eave,paint,roof,sashPaint} from './front'
import {gate,rails,yardWings} from './plan'
import {depth,endAt,point,school,width} from './site'

function yardGate(work:YardWork){
  const {body}=work
  const side=along(gate[0],gate[1]),w=dist(gate[0],gate[1])
  const openings=[
    {x:1.946,y:.012,w:2.748,h:4.108,rise:1.291},
    {x:w-1.128,y:.107,w:1.163,h:2.491}
  ]
  pierce(body.get('render'),side,0,w,-.091,4.709,openings,chalk)
  for(const v of openings)doorLeaf(work,side,v,.311,0x444237)
  body.stone.box(paint,side,w*.5,2.284,-.495,w,4.78,.183)
  course(body.stone,chalk,side,0,w,4.652,[
    [-.09,-.721],[-.074,-.662],[.076,.12],[.168,.167],[.169,-.711]
  ])
}

function enclosure({body,trim}:YardWork,a:P,b:P){
  const f=along(a,b),w=dist(a,b),p=0x9e8d75
  body.stone.box(p,f,w*.5,.462,0,w,1.049,.223)
  body.stone.box(0xcbb693,f,w*.5,1.041,0,w,.114,.295)
  const count=Math.ceil(w/2.971)
  for(let i=0;i<=count;i++){
    const x=i*w/count
    body.stone.box(0xbdae8f,f,x,.922,0,.331,1.938,.34)
    body.stone.box(0xa3886e,f,x,1.937,0,.395,.126,.398)
    if(i===count)continue
    for(let j=1;j<12;j++)trim.wood.box(0x494138,f,x+j*w/count/12,1.413,0,.078,.782,.074)
  }
  for(const h of [1.207,1.693])body.wood.box(0x594a35,f,w*.5,h,-.073,w,.086,.093)
}

export function yard(work:YardWork){
  const {body}=work
  const c=endAt(depth),corners:[P,P,P,P]=[point(0,0),point(width,0),point(c,depth),point(0,depth)]
  const stack=pitched(body,corners,eave,9.847,roof,.431)
  for(const i of [0,.5,1])stack(i,0xb7a286,.982)
  const side=along(corners[2],corners[3])
  for(const i of [1,2,3]){
    const a=corners[i],b=corners[(i+1)%4]
    const axis=along(a,b),w=dist(a,b)
    const bays=i===2?rows(w,15,[[1.024,2.318],[4.723,2.319]],1.536).filter(({x})=>{
      const u=c-x
      return u>7.091&&u<15.71||u>25.816&&u<33.136||u>43.862&&u<46.091
    }):[]
    if(i===2){
      const door=bays.find(v=>Math.abs(v.x-c/2)<.1)
      if(door)Object.assign(door,{type:'door',w:1.886,y:.169,h:3.024})
    }
    elevation(work,axis,w,{eave,paint,sash:sashPaint,cap:chalk},bays)
  }
  // The roof was nearly as high as the two occupied storeys together.
  for(const f of [school,side]){
    for(const x of [7.383,13.436,42.464,48.775])dormer(body,f,x,eave+1.224,-1.041,6701+Math.round(x),true,roof)
  }
  for(const [k,p] of yardWings.entries()){
    const low=k!==1&&k!==3
    const base=low?4.137:7.919
    const clay=[0x8c4f32,0x73432f,0x975536,0x855036][k]
    const stack=pitched(body,[p[1],p[2],p[3],p[0]],base,low?3.297:4.038,clay)
    if(k!==2)stack(.926,0xaf9273,.753)
    for(const i of [1,2,3]){
      const a=p[i],b=p[(i+1)%4],q=along(a,b),w=dist(a,b)
      const bays=rows(w,i===2?3:7,low?[[1.374,1.348]]:[[.874,1.424],[3.177,1.501],[5.574,1.541]],1.164)
      if(i!==2)bays[i]={...bays[i],type:'door',y:.133,h:2.473,w:1.246,tone:0x5c5140}
      elevation(work,q,w,{eave:base,paint:k===2?0xbfae8e:0xd9cbb4,drain:true,sash:0xa69b85},bays)
    }
  }
  for(const [a,b] of rails)enclosure(work,a,b)
  yardGate(work)
}
