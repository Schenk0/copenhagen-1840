import {Batch,type Frame,type P} from '../geometry'
import {archFace,legend,shifted,sides,wall} from '../mason'
import {raised,rod} from '../moulding'
import {leaf} from '../nyhavn/lodging/joinery'
import {recess,type Hole} from '../palace/masonry'
import {blind,canvas} from '../shop'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {arcade,door,level} from './facade'
import {chalk,smoke} from './roof'

const jade=0x41584d,warm=0x774537,brass=0xb48c52,coal=0x383430
const chair:P[]=[[0,.089],[.034,.093],[.043,.061],[.075,.064],[.193,.031],[.219,.053],
  [.239,.035],[.274,.025],[.347,.058],[.368,.052],[.412,.041],[.438,.069],[.462,.063],[.464,0]]
const cup:P[]=[[0,.036],[.022,.038],[.041,.063],[.111,.079],[.113,.073],[.057,.05],[.031,0]]
const jar:P[]=[[0,.064],[.027,.073],[.045,.056],[.097,.108],[.148,.111],[.182,.09],
  [.206,.063],[.228,.065],[.266,.034],[.284,.013],[.303,.017],[.312,0]]

function cabinet({body,trim}:YardWork,f:Frame,{x,y,w,h}:Hole,china:boolean,index:number){
  const fr=china?chalk:jade
  const p=(u:number,v:number,n:number)=>f.pos(x+u,y+v,n)
  const l=-w*.5,r=w*.5,back=-.823
  body.wood.box(china?0x353934:0x493423,f,x,y+h*.5,back,w+.048,h+.042,.053)
  for(const s of sides)body.wood.box(fr,f,x+s*(r-.048),y+h*.5,-.116,.097,h,.153)
  const levels=china?[.019,.369,.763]:[.022,.431,.783]
  for(const t of levels){
    const base=y+t*h
    body.wood.box(0x836145,f,x,base-.024,-.422,w,.048,.663)
    body.wood.box(fr,f,x,base+.029,-.094,w,.071,.116)
    const n=china?4:5
    for(let i=0;i<n;i++){
      const u=x+w*((i+.5)/n-.5)
      const k=(i+index+Math.round(t*10))%3
      if(china){
        const art=k===2?jar:cup
        turnings(trim.stone,0xf5ebd0,f,u,-.327,art.map(([v,r])=>[base+v,r]),10)
        const height=k===2?.143:.069,rad=k===2?.114:.072
        turnings(trim.iron,0x405a83,f,u,-.327,[[base+height-.009,rad-.003],[base+height+.011,rad]],10)
      }else{
        const scale=(k===1?.593:k===2?.851:1)*(t>.7?.64:1)
        turnings(trim.wood,[0xb68a52,0x925038,0xd5a561][k],f,u,-.357,chair.map(([v,r])=>[base+v*scale,r]),8)
      }
    }
  }
  for(const s of china?[0]:[-1,1])body.wood.box(fr,f,x+s*w/6,y+h*.5,-.067,.056,h,.097)
  body.get('crownGlass').quad(0xcabcd0,p(l,0,-.106),p(l,h,-.106),p(r,h,-.106),p(r,0,-.106))
  body.stone.box(0xc4b394,f,x,y-.061,-.19,w+.209,.145,.741)
}

function fan(work:YardWork,f:Frame,at:ReturnType<typeof archFace>,x:number,y:number,n:number,c:number){
  const {body,trim}=work,centre=f.pos(x,y,n)
  for(let i=0;i<18;i++){
    const a=at(i*Math.PI/18,0,n),b=at((i+1)*Math.PI/18,0,n)
    body.wood.tri(coal,centre,a,b)
    if(i%3===0)rod(trim.wood,c,f.pos(x,y,n+.033),at(i*Math.PI/18,0,n+.033),.026,5)
    rod(trim.wood,c,at(i*Math.PI/18,0,n+.036),at((i+1)*Math.PI/18,0,n+.036),.049,5)
  }
  body.wood.box(c,f,x,y,n+.043,1.952,.107,.079)
}

export function turner(work:YardWork,f:Frame,colour:number){
  const {body,trim}=work,cuts:Hole[]=[]
  const openings=[2.033,5.183,7.138,10.122,13.07,15.913,18.483]
  for(const [i,x] of openings.entries()){
    if(i===1)continue
    const entrance=i===2||i===6,y=entrance?.103:.825,w=entrance?1.768:2.084
    const spring=entrance?2.798:2.447,rise=entrance?.727:.831
    const h=spring-y
    const hole={x,y,w,h}
    const at=arcade(work,f,cuts,{...hole,h:h+rise},rise,entrance?.313:.856,colour,entrance)
    fan(work,f,at,x,spring,-.118,jade)
    if(entrance){
      for(const s of sides)leaf(work,shifted(f,x-w*.25+s*w*.25,-.276),w*.5,y,h,jade,s<0)
      body.stone.box(0xa08c78,f,x,.048,.07,w+.226,.153,.473)
      const offset=i===2?.601:.207
      raised(trim.stone,0xb9ae97,f,x,.088,offset-.288,w+.21,.153,.303,.023)
    }else{
      cabinet(work,f,hole,false,i)
      for(const s of sides){
        const u=x+s*(w*.5+.231)
        trim.wood.box(0x6a6654,f,u,1.593,.065,.336,1.595,.092)
        raised(trim.wood,jade,f,u,1.594,.115,.271,1.432,.036,.012)
        for(const z of [.99,2.218])trim.iron.box(coal,f,u,z,.153,.353,.054,.044)
      }
    }
  }
  // Narrow seventh opening beside the door to the turner's shop.
  level(work,f,cuts,4.573,.825,1.351,2.339,711,jade)
  const awning=new Batch()
  blind(awning,body.iron,f,15.895,2.934,3.763,1.485,2)
  awning.mesh(body.group,canvas,true)
  legend(trim,f,13.047,3.62,.109,2.941,.398,['A. C. BANG'])
  legend(trim,f,7.138,3.826,.189,1.334,.255,['No. 354'])
  body.wood.box(jade,f,13.047,3.62,.057,2.967,.419,.101)
  return cuts
}

export function porcelain(work:YardWork,f:Frame,w:number,colour:number){
  const {body,trim}=work,cuts:Hole[]=[]
  for(let i=0;i<11;i++){
    const x=(i+.5)*w/11
    if(i===10){
      const a=arcade(work,f,cuts,{x,y:.039,w:1.923,h:4.037},.978,.386,colour,true)
      fan(work,f,a,x,3.098,-.257,smoke)
      for(const s of sides)leaf(work,shifted(f,x-.469+s*.469,-.309),.938,.039,3.062,smoke,s<0)
      continue
    }
    if(i===4||i===7){
      door(work,f,cuts,x,.934,1.184,2.812,warm,1.036)
      legend(trim,f,x,4.258,.107,1.77,.35,[i===7?'N. PETERSEN':'No. 353'])
      body.wood.box(smoke,f,x,4.257,.071,1.8,.383,.082)
    }else{
      if(i===6||i===8){
        const hole={x,y:1.649,w:1.461,h:2.062}
        cuts.push(hole)
        recess(body.stone,f,hole,0xb8a587,.852)
        cabinet(work,f,hole,true,i)
      }else level(work,f,cuts,x,1.91,1.113,1.871,469+i,0xd1c4aa)
      const vent={x,y:.129,w:1.076,h:.741}
      cuts.push(vent)
      recess(body.stone,f,vent,0xa49074,.241)
      wall(body.wood,coal,f,x-.551,x+.551,.088,.906,-.217)
      for(let j=-2;j<=2;j++)trim.iron.box(0x544d42,f,x+j*.194,.503,-.059,.028,.836,.037)
    }
  }
  // Keep the cellar lights open below the brass-headed street rail.
  for(const [a,b] of [[4.651,9.619],[11.252,16.524]]){
    const count=Math.ceil((b-a)/.176)
    for(let i=0;i<=count;i++){
      const x=a+(b-a)*i/count,post=i===0||i===count||i%8===0
      const p=(y:number)=>f.pos(x,y,1.083)
      rod(body.iron,coal,p(.087),p(post?1.164:1.019),post?.035:.017,5)
      if(post)turnings(trim.iron,brass,f,x,1.083,[[1.108,.033],[1.149,.056],[1.201,.043],[1.232,0]],8)
    }
    for(const y of [.179,.988])rod(body.iron,coal,f.pos(a,y,1.083),f.pos(b,y,1.083),.039,6)
    body.stone.box(0xa39883,f,(a+b)*.5,.057,1.066,b-a+.162,.149,.206)
    for(const x of [a,b])rod(body.iron,coal,f.pos(x,.979,1.073),f.pos(x,1.22,.119),.035)
  }
  return cuts
}
