import type {Group} from 'three'
import {along,type Frame,type P} from '../geometry'
import {Work,legend,plankDoor,shifted,sides,wall} from '../mason'
import {rod} from '../moulding'
import {glass} from '../windows'
import {buildWing,front,type Exterior,type YardWork} from '../wing'
import {command,depots,jail,ranks,sheds,wings} from './plan'

export function project(parent:Group,name:string,at:P,build:(work:YardWork)=>void,far=570){
  const body=new Work(),trim=new Work()
  build({body,trim})
  body.finish(parent,name,at,far)
  trim.finish(parent,name+' · snedkeri',at,96)
}

const chalk=0xe6dcc6,brick=0xb65032,lead=0x5c5144,ochre=0xd6a356
const doors=[0x697565,0x646e60,0x54605b,0x526554,0x625e49,0x585e51]
const tiles=[0xa75a41,0xa54d34,0x96442e,0x9e4e32,0xad5939,0xa75735]
const tones=[0xb54b32,0xa9412d,0xc3573a,0xb84d30,0xae4731,0xb6492e]

// Before the 1840s granite repairs the red limewash came almost down to
// the soil. The stepped mansard holds a third row of small lights.
function barracks(work:YardWork,b:typeof ranks[number]){
  const {f,w,d,p,count,name,i}=b
  const {body,trim}=work
  const tone=tones[i],tile=tiles[i]
  const bays=count*3
  const door=Array.from({length:count},(_,j)=>j*3+1)
  const wallFace:Exterior={family:'render',colour:tone,bays,rows:[[.53,2.1],[3.17,4.87]],
     sash:chalk,cap:0xd9c298,wood:doors[i],blind:[]}
  const bay=w/bays
  const eave=5.56,loft=7.65,ridge=10.4
  for(const k of [0,2]){
    const a=along(p[k],p[k+1])
    const shutter=door.filter((_,key)=>(i+k+key)%3===0).map(j=>j+1)
    front(work,a,w,eave,{...wallFace,door:k?[]:door,shutter},i*113+k*369)
    for(const j of k?[]:door){
      const x=(j+.5)*bay
      body.wood.box(doors[i],a,x,1.132,.025,1.646,1.926,.047)
      body.stone.box(0x9d8c75,a,x,.082,.269,2.061,.177,.557)
      body.wood.box(chalk,a,x,2.234,.137,2.126,.138,.416)
      for(const s of sides)trim.wood.box(chalk,a,x+s*.923,1.17,.071,.089,2.029,.167)
    }
    for(let j=1;j<count;j+=2){
      const x=j*bay*3
      rod(body.iron,lead,a.pos(x,.214,.084),a.pos(x,5.221,.084),.066,7)
      rod(trim.iron,lead,a.pos(x,.219,.079),a.pos(x,.136,.395),.075,7)
      rod(trim.iron,lead,a.pos(x,5.216,.084),a.pos(x,5.486,.258),.07,7)
    }
    const loftFace=shifted(a,0,-.52)
    wall(body.get('render'),tone,loftFace,0,w,eave,loft)
    body.roof.quad(tile,a.pos(0,eave,.21),a.pos(0,eave+.42,-.52),
      a.pos(w,eave+.42,-.52),a.pos(w,eave,.21),w/2.09,.42)
    body.roof.quad(tile,a.pos(-.14,loft,-.22),a.pos(-.14,ridge,-d/2),
      a.pos(w+.14,ridge,-d/2),a.pos(w+.14,loft,-.22),w/2.09,2.56)
    body.wood.box(lead,a,w/2,loft-.08,-.34,w+.26,.16,.46)
    for(let j=0;j<bays;j++){
      const x=(j+.5)*bay
      const pane=(u:number,h:number)=>a.pos(x+u,h,-.5)
      glass(body.panes,chalk,j+i*43,pane(-.56,6.12),pane(-.56,7.26),pane(.56,7.26),pane(.56,6.12))
      for(const s of [-1,0,1])trim.wood.box(chalk,a,x+s*.54,6.69,-.47,.051,1.19,.084)
      for(const h of [6.12,6.68,7.26])trim.wood.box(chalk,a,x,h,-.47,1.13,.052,.082)
    }
  }
  for(const s of sides){
    const j=s<0?3:1
    const a=along(p[j],p[(j+1)%4])
    wall(body.get('render'),tone,a,0,d,-.024,eave)
    wall(body.get('render'),tone,a,.52,d-.52,eave,loft)
    body.get('render').tri(tone,a.pos(.52,loft,0),a.pos(d/2,ridge,0),a.pos(d-.52,loft,0),[0,21],[1.5,22],[3,21])
    for(const [h,n] of [[2.74,4],[5.16,3],[7.33,2]]){
      for(let j=0;j<n;j++){
        const x=d*(j+1)/(n+1)
        trim.iron.box(0x443630,a,x,h,.024,.044,.762,.043)
        trim.iron.box(0x362d29,a,x,h+.19,.027,.165,.062,.047)
      }
    }
    legend(trim,a,d*.5,2,.044,1.48,.31,[name])
    body.get('red').box(0xaa7454,f,s*w*.285,ridge+.25,0,.81,2.03,.75)
    body.stone.box(0xb9a382,f,s*w*.285,ridge+1.25,0,1.01,.22,.93)
  }
  rod(body.wood,tile,f.pos(-w/2,ridge,0),f.pos(w/2,ridge,0),.109)
}

export function triangle({body}:YardWork,f:Frame,w:number,y:number,rise:number,n:number,tone:number){
  const p=f.pos
  body.stone.tri(tone,p(-w,y,n),p(0,y+rise,n),p(w,y,n))
  body.stone.box(chalk,f,0,y,n,w*2+.45,.24,.63)
  for(const side of sides){
    for(const [dy,col,r] of [[.06,chalk,.16],[.27,lead,.082],[-.21,chalk,.079]]){
      rod(body.stone,col,p(side*(w+.04),y+dy,n+.1),p(0,y+dy+rise,n+.1),r,8)
    }
  }
}

export function courts(parent:Group){
  for(const row of ranks)project(parent,row.name,row.p[0],work=>barracks(work,row))
  for(const [i,b] of [...depots,...sheds,jail].entries()){
    const store=i<4,stall=i>=4&&i<8,gaol=b===jail
    const bays=Math.round(b.w/3)|1,centre=(bays-1)/2
    const face:Exterior={family:'render',colour:gaol?ochre:stall?0xad6c42:brick,bays,
      cap:chalk,rows:store||gaol?[[1.02,2.32],[4.36,5.78]]:[[1.46,2.39]],
      door:[centre],wood:stall?0x63442c:0x57594a,shutter:gaol?[]:[0,bays-1]}
    const high=store||gaol?6.81:3.47
    project(parent,gaol?'Arresthuset':store?i<2?'Søndre Magasin':'Nordre Magasin':
      'Materialgård og stald',[b.f.x,b.f.z],work=>{
      buildWing(work,b,{front:face,back:{...face,door:[]},end:{...face,bays:3,door:[]},
        roof:{high,rise:stall?2.36:3.98,tile:tiles[i%6],hip:.4,
        stacks:store?[.25,.78]:[.34],dormers:store&&i%2===0?[9,21,34]:[]}},137+i*56)
      const g=shifted(b.f,0,b.d/2)
      if(gaol)for(let q=0;q<bays;q++){
        for(const y of [1.71,5.07])for(let k=-3;k<=3;k++)
          work.trim.iron.box(0x302625,g,b.w*((q+.5)/bays-.5)+k*.18,y,.02,.034,1.52,.04)
      }
      if(!stall&&!gaol){
        for(const s of sides){
          const x=s*(b.w/2-.236)
          work.body.stone.box(0xbfb095,g,x,high/2,0,.52,high,.28)
        }
      }
      if(stall)for(const s of sides)plankDoor(work.trim,g,s*2.08,1.8,.089,2.54,0x625040)
    })
  }
  for(const b of [command,...wings]){
    const main=b===command
    const front:Exterior={family:'render',colour:ochre,bays:main?11:5,door:[main?5:2],rows:[[.86,2.73],[4.17,5.95]],
      surrounds:true,cap:chalk,sash:0xd7d3ba,wood:0x576355}
    project(parent,'Kommandantgården',[b.f.x,b.f.z],work=>{
      const h=main?7.34:6.83
      buildWing(work,b,{front,back:front,end:{...front,bays:3,door:[]},
        roof:{high:h,rise:main?4.7:3.3,tile:0xa2553c,stacks:[.11,.83],dormers:main?[6,26]:[]}},179)
      if(!main)return
      const f=shifted(b.f,0,b.d/2)
      for(const s of sides){
        for(const x of [4.23,b.w/2-.38])work.body.stone.box(chalk,f,s*x,h/2,.029,.53,h,.32)
        work.body.stone.box(0xe4c792,f,s*1.12,1.5,.182,.32,3.01,.43)
      }
      triangle(work,f,4.71,h,1.94,.29,ochre)
      triangle(work,f,1.61,3.13,.58,.29,ochre)
    })
  }
}
