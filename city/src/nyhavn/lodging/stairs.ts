import {rod} from '../../moulding'
import type {YardWork} from '../../wing'
import {chalk,frame,ivory,leaf,linen,oak,side} from './joinery'
import {axis,count,first,floor,point,pos,rises,room,run,stair} from './site'

const {left,right,front,head,mid,foot}=stair
const {back,ceil}=room
const honey=0xc39a70,green=0x657163,stain=0x5b3924

export function boards({body}:YardWork,c:number,a:number,b:number,d:number,e:number,y:number){
  body.get('floorboards').quad(c,pos(a,y,d),pos(a,y,e),pos(b,y,e),pos(b,y,d),(b-a)*.431,(e-d)*.411)
}

function deck(work:YardWork,d:number,e:number,y:number){
  const n=-(d+e)*.5
  work.body.get('whitewash').box(chalk,axis,(left+right)*.5,y-.133,n,right-left,.156,e-d)
  work.body.wood.box(oak,axis,(left+right)*.5,y-.031,n,right-left,.055,e-d)
  boards(work,0xd7b087,left,right,d,e,y)
}

function baluster({body,trim}:YardWork,x:number,y:number,d:number,rise:number){
  const pt=point(x,d)
  const h=rise
  body.wood.box(ivory,axis,x,y+.094,-d,.051,.231,.051)
  body.wood.box(chalk,axis,x,y+h-.109,-d,.047,.246,.047)
  const section=[[.192,.027],[.218,.031],[.244,.018],[.267,.034],[.381,.022],[h-.267,.015],[h-.221,.027]]
  for(let i=1;i<section.length;i++){
    const [a,r]=section[i-1],[b,s]=section[i]
    trim.wood.post(ivory,pt,y+a,y+b,r,s,7)
  }
}

function newel({body,trim}:YardWork,d:number,y:number){
  const p=point(mid,d)
  body.wood.box(chalk,axis,mid,y+.474,-d,.174,1.053,.174)
  body.wood.box(linen,axis,mid,y+.111,-d,.196,.231,.196)
  for(const z of [.218,.711,.904])trim.wood.box(ivory,axis,mid,y+z,-d,.201,.037,.201)
  body.wood.box(stain,axis,mid,y+.989,-d,.221,.067,.221)
  trim.wood.post(oak,p,y+1.007,y+1.076,.071,.032,11)
  trim.wood.post(stain,p,y+1.066,y+1.109,.035,.071,11)
  trim.wood.post(stain,p,y+1.105,y+1.166,.071,.053,11)
  trim.wood.post(oak,p,y+1.166,y+1.188,.053,.011,11)
}

function flight(work:YardWork,i:number){
  const {body,trim}=work
  const up=i%2===0
  const a=up?mid:left,b=up?right:mid,x=(a+b)*.5
  const base=rises[i],top=rises[i+1],step=(top-base)/count[i]
  const tread=run/count[i],sign=up?-1:1
  const start=up?foot:head,end=up?head:foot
  const edge=mid-sign*.062
  const plaster=body.get('whitewash')
  plaster.quad(chalk,pos(a,base-.184,start),pos(a,top-.184,end),pos(b,top-.184,end),pos(b,base-.184,start))
  for(let j=0;j<count[i];j++){
    const d=start+sign*tread*j,h=base+step*(j+1)
    const e=d+sign*tread
    body.wood.box(green,axis,x,h-.083,-d,b-a,.246,.047)
    body.wood.box(oak,axis,x,h-.031,-(d+e)*.5+.019*sign,b-a,.053,tread+.039)
    boards(work,honey,a,b,Math.min(d,e)-.022,Math.max(d,e)+.022,h)
    rod(trim.wood,honey,pos(a,h-.023,d-sign*.033),pos(b,h-.023,d-sign*.033),.021,7)
    body.wood.quad(linen,pos(edge,h-step-.18,d),pos(edge,h+.004,d),
      pos(edge,h+.004,e),pos(edge,h-.181,e))
    for(const t of [.261,.754])baluster(work,edge,h,d+sign*tread*t,.903+step*(t-.5))
  }
  for(const u of [a+.028,b-.028]){
    const p=(d:number,h:number,y:number)=>pos(u,h+y,d)
    body.wood.quad(chalk,p(start,base,-.188),p(start,base,.293),
      p(end,top,.293),p(end,top,-.188))
    rod(trim.wood,ivory,p(start,base,.276),p(end,top,.276),.028,6)
  }
  const cap=step*.5+.889
  rod(body.wood,stain,pos(edge,base+cap,start),pos(edge,top+cap,end),.046,9)
  rod(trim.wood,oak,pos(edge,base+cap-.049,start),pos(edge,top+cap-.049,end),.034,7)
}

function lobbyDoor(work:YardWork,x:number,d:number,y:number,rev:boolean){
  const f=side(x,d-.5,x,d+.5)
  const face=rev?f:side(x,d+.5,x,d-.5)
  frame(work,face,.5,y,1.077,2.139,linen)
  leaf(work,side(x+(rev?.028:-.028),d-.534,x+(rev?.028:-.028),d+.534),1.067,y+.022,2.1,green)
}

export function staircase(work:YardWork){
  const {body,trim}=work
  const plaster=body.get('whitewash')
  plaster.box(0xd8bd92,axis,right+.083,ceil*.5,-(front+back)*.5,.166,ceil,back-front)
  plaster.box(0xd8bd92,axis,(left+right)*.5,ceil*.5,-front+.091,right-left,ceil,.182)
  plaster.box(0xd8bd92,axis,left-.08,floor*.5,-(front+back)*.5,.16,floor,back-front)
  plaster.box(chalk,axis,(left+right)*.5,ceil+.08,-(front+back)*.5,right-left,.16,back-front)
  // Door into the room under the first return.
  body.wood.box(green,axis,(left+mid)*.5,2.021,-foot+.077,mid-left,4.104,.154)
  const under=side(left,foot,right,foot)
  const centre=(mid-left)*.5
  const entry=side(mid-.131,foot+.034,left+.123,foot+.034)
  leaf(work,entry,mid-left-.252,.031,2.368,0x596052)
  frame(work,side(mid,foot,left,foot),centre,0,mid-left-.252,2.432,linen)
  for(let i=0;i<4;i++)trim.wood.box(linen,under,.1+i*.465,3.027,-.03,.053,1.037,.067)
  body.get('graniteSetts').quad(0xc0ad98,pos(left,.027,foot),pos(left,.027,back),pos(right,.027,back),pos(right,.027,foot),.811,.394)
  for(const y of [rises[1],rises[3]])deck(work,front,head,y)
  for(const y of [first,floor])deck(work,foot,back,y)
  for(let i=0;i<4;i++)flight(work,i)
  for(let i=0;i<rises.length;i++)newel(work,i%2?head:foot,rises[i])
  for(let x=mid+.197;x<right-.067;x+=.133)baluster(work,x,floor,foot,.961)
  rod(body.wood,stain,pos(mid,floor+.962,foot),pos(right,floor+.962,foot),.052,9)
  for(const y of [first,floor])lobbyDoor(work,right,room.door,y,false)
  lobbyDoor(work,left,room.door,first,true)
}
