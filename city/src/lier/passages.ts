import {DoubleSide,MeshStandardMaterial} from 'three'
import {hang} from '../archway'
import {along,Batch,dist,type Frame} from '../geometry'
import {sides,wall} from '../mason'
import {paint} from '../materials'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {frame,leaf} from '../nyhavn/lodging/joinery'
import {print} from '../prints'
import type {YardWork} from '../wing'
import {back,front,houses,middle,tall,type House} from './plan'

const ivory=0xdecfb5,sand=0xcabda6,bronze=0x936536,oak=0x644933,green=0x40584d
const {point,pos:p}=front

function numbers({body,trim}:YardWork){
  const map=paint(768,144,g=>{
    g.fillStyle='#213736'
    g.fillRect(0,0,768,144)
    g.lineWidth=4
    g.fillStyle=g.strokeStyle='#ffdea0'
    g.font='bold 108px Georgia, serif'
    g.textBaseline='middle'
    g.textAlign='center'
    for(const [i,h] of houses.entries()){
      g.strokeRect(i*384+8,8,368,128)
      g.fillText('223 '+h.letter,192+i*384,77,348)
    }
  },7)
  const plate=new Batch()
  for(const [i,h] of houses.entries()){
    const x=middle(h),y=h.head+(i?.286:.363),n=i?.307:.357
    body.wood.box(0x513f2c,front,x,y,n-.044,.967,.377,.108)
    print(plate,front,x,y,n+.014,.94,.351,[i*.5,0,(i+1)*.5,1])
    for(const s of sides)for(const t of sides){
      const u=x+s*.427,v=y+t*.139
      rod(trim.iron,bronze,p(u,v,n+.014),p(u,v,n+.026),.012,7)
    }
  }
  plate.mesh(trim.group,new MeshStandardMaterial({map,side:DoubleSide,roughness:.65}),false)
}

// At B the broad stone hood bears on two curved consoles. The smaller
// entrance has a plain square head, a second colour and shallower trim.
function portal({body,trim}:YardWork,h:House){
  const {head,half}=h,x=middle(h),grand=h===tall
  const jut=grand?.335:.229,tone=grand?ivory:0xc2b599
  const left=x-half-jut,right=x+half+jut,cap=grand?4.264:3.789
  body.stone.box(tone,front,x,(head+cap)*.5,.114,right-left,cap-head,.339)
  for(const s of sides){
    const u=x+s*(half+jut*.5)
    body.stone.box(tone,front,u,head*.5,.098,jut,head,.288)
    body.stone.box(0x948774,front,u,.27,.12,jut+.052,.568,.335)
    trim.stone.box(sand,front,u+s*(jut*.5-.028),head*.5,.241,.069,head-.056,.061)
    for(const y of [.51,head-.178])trim.stone.box(sand,front,u,y,.14,jut+.051,.091,.277)
    if(grand){
      const profile=(v:number)=>.292+.306*v*v+.036*Math.cos(8*v)
      for(let i=0;i<11;i++){
        const a=i/11,b=(i+1)/11
        const y=3.393+.807*a,z=3.393+.807*b,n=profile(a),m=profile(b)
        body.stone.quad(ivory,p(u-.122,y,n),p(u+.122,y,n),p(u+.122,z,m),p(u-.122,z,m))
        for(const t of sides){
          const q=u+t*.122
          body.stone.quad(sand,p(q,y,.186),p(q,y,n),p(q,z,m),p(q,z,.186))
          rod(trim.stone,ivory,p(q,y,n),p(q,z,m),.027,6)
        }
      }
      body.stone.box(ivory,front,u,4.211,.361,.398,.113,.629)
    }
  }
  const n=grand?.726:.408
  course(body.stone,tone,front,left-.104,right+.104,cap,[
    [-.038,-.039],[-.038,n-.044],[.078,n-.044],[.106,n],[.164,n],[.178,-.042]
  ])
  const put=dress(front)
  put('oil',x-half-(grand?.734:.591),2.971,.078,0,.758)
  hang(trim,front,x,half*2,head-.321,.383,1.514,grand?green:0x72503a)
}

function insideDoor(work:YardWork,f:Frame,x:number,colour:number){
  const left=x-.523
  frame(work,f,x,.089,1.046,2.369,colour)
  leaf(work,along(f.point(left,.067),f.point(left+1,.067)),1.046,.089,2.368,colour)
  work.body.stone.box(0x968770,f,x,.049,.107,1.317,.123,.23)
  dress(f)('knocker',x,1.603,.147,0,.84)
}

function tunnel(work:YardWork,h:House){
  const {body,trim}=work
  const x=middle(h),{half,head}=h,grand=h===tall
  const span=half*2,l=x-half,r=x+half
  const depth=dist(point(x,0),back(x))
  const wash=grand?0xcfc5aa:0xe4c090,colour=grand?green:oak
  const lime=body.get('whitewash')
  for(const s of sides){
    const u=x+s*half,end=back(u),start=point(u,0)
    const f=s<0?along(start,end):along(end,start),len=dist(start,end)
    wall(lime,wash,f,0,len,-.06,head+.016)
    const door=grand?4.012:3.407
    const centre=s>0?len-door-.822:door
    for(const [a,b] of [[0,centre-.607],[centre+.607,len]]){
      const y=grand?.941:.616
      body.stone.box(grand?0x748681:0x8e7d63,f,(a+b)*.5,y*.5,.005,b-a,y,.052)
      course(trim.stone,ivory,f,a,b,y,[[-.033,.025],[-.018,.072],[.024,.072],[.036,-.018]])
    }
    insideDoor(work,f,centre,colour)
    for(const n of [2.229,6.178,9.994]){
      const u=s<0?n:len-n
      body.wood.box(colour,f,u,head*.5,.052,.21,head,.128)
      trim.wood.box(0x796248,f,u,head-.274,.097,.285,.148,.176)
    }
    trim.iron.box(0x504237,f,len*.5,.17,.052,len,.132,.096)
  }
  const end=-depth-.009
  lime.quad(grand?0xb7c9c4:ivory,p(l,head,.007),p(l,head,end),p(r,head,end),p(r,head,.007),span,depth)
  body.get('graniteSetts').quad(0x9b8e79,p(l,.013,.028),p(l,.013,end),p(r,.013,end),p(r,.013,.028),depth*.44,half*.89)
  for(const u of [l+.193,r-.193]){
    body.stone.box(0x948672,front,u,.021,end*.5,.356,.049,depth)
    for(let i=1;i<13;i++)trim.stone.box(0x50493f,front,u,.045,i*end/13,.343,.005,.013)
  }
  for(const n of [.129,2.229,6.178,9.994,depth-.086]){
    body.wood.box(colour,front,x,head-.103,-n,span+.18,.229,.224)
    trim.wood.box(ivory,front,x,head-.199,-n,span+.12,.047,.259)
  }
  for(const i of [1,2]){
    const u=i===1?l+.208:r-.208,n=i===1?-2.229:-9.994
    const drop=head-.728
    rod(trim.iron,0x443d36,p(u,head-.089,n),p(u,drop+.349,n),.011)
    dress(front)('lantern',u,drop,n,.314,.694)
  }
}

export function passages(work:YardWork){
  for(const h of houses){
    portal(work,h)
    tunnel(work,h)
  }
  numbers(work)
}
