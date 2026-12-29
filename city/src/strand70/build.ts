import type {Group} from 'three'
import {along,dist,type Batch,type Frame} from '../geometry'
import {hip} from '../hip'
import {cornice,sash,sides,wall,Work} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import type {Hole} from '../palace/masonry'
import {glass} from '../windows'
import type {YardWork} from '../wing'
import {boards,canal,centre,end,harbour,length,openBays,plot,street,toe,width} from './plan'
import {entrance,room} from './rooms'

const eaves=8.09,tile=0x594941,cream=0xeeddbf,paint=0xefe6d2,iron=0x53463b

function plinth({body}:YardWork,f:Frame,span:number){
  const wet=f!==street,d=wet?toe:.076
  const count=Math.round(span/1.26),pitch=span/count
  wall(body.stone,0x524138,f,0,span,-.11,.324)
  for(let i=0;i<count;i++){
    const u=pitch*(i+.5)
    if(!wet&&Math.abs(u-span*.5)<1.07)continue
    raised(body.stone,[0x796457,0x756052,0x867266,0x806c5d][i%4],f,u,.118,-.031,
      pitch-.006,.409,d+.026+.013*Math.sin(i*2.7),.019)
  }
  if(wet)course(body.stone,0x987866,f,0,span,.32,[[-.033,.194],[.015,.237],[.071,.046],[.071,-.03]])
}

function surround({body,trim}:YardWork,f:Frame,{x,y,w,h}:Hole,accent:boolean){
  for(const s of sides){
    const u=x+s*(w*.5+.064)
    body.stone.box(cream,f,u,y+h*.5,.033,.131,h+.06,.117)
    trim.stone.box(0xdac6a7,f,u+s*.036,y+h*.5,.097,.027,h,.055)
  }
  body.stone.box(cream,f,x,y-.088,.044,w+.373,.154,.227)
  body.stone.box(cream,f,x,y+h+.064,.041,w+.29,.146,.11)
  const d=w*.5+(accent?.273:.178)
  course(body.stone,cream,f,x-d,x+d,y+h+.117,
    [[0,.047],[.035,.152],[.071,accent?.27:.181],[.128,accent?.268:.173],[.141,-.021]])
  if(accent)raised(trim.stone,cream,f,x,y+h+.134,.14,.214,.212,.127,.027)
}

// Give the existing limewash shader the actual bay and storey positions.
// The stains then start at the sloping sills and under the cornice.
function render(b:Batch,f:Frame,span:number,lights:Hole[],upper:boolean){
  const base=upper?4.023:.319,top=upper?eaves:4.023,bay=span/lights.length
  const shade=upper?0xae573d:0xa85439
  const u=(x:number)=>256*lights.length+.004+x/bay
  const v=(y:number)=>220.001+(y-.283)/3.903
  const p=f.pos
  function section(l:number,r:number,y:number,h:number){
    if(h<=y)return
    b.tri(shade,p(l,y,0),p(l,h,0),p(r,h,0),[u(l),v(y)],[u(l),v(h)],[u(r),v(h)])
    b.tri(shade,p(l,y,0),p(r,h,0),p(r,y,0),[u(l),v(y)],[u(r),v(h)],[u(r),v(y)])
  }
  let left=0
  for(const {x,y,w,h} of lights){
    section(left,x-w*.5,base,top)
    section(x-w*.5,x+w*.5,base,y)
    section(x-w*.5,x+w*.5,y+h,top)
    left=x+w*.5
  }
  section(left,span,base,top)
}

function face(work:YardWork,f:Frame,span:number,bays:number,id:number){
  const {body,trim}=work
  const road=f===street,quay=f===harbour
  plinth(work,f,span)
  for(const upper of [false,true]){
    const lights:Hole[]=[]
    for(let i=0;i<bays;i++){
      const x=(i+.5)*span/bays
      const shop=road&&!upper
      const o=upper?{x,y:4.963,w:1.393,h:2.069}:
        {x,y:1.069,w:shop?1.616:1.388,h:2.019}
      if(shop&&i===2){
        const door={x,y:.328,w:1.682,h:2.761}
        lights.push(door)
        entrance(work,door)
        continue
      }
      lights.push(o)
      if(shop&&openBays.includes(i))room(work,f,o,i===1?'office':'grocery')
      else if(upper&&quay&&i===2)room(work,f,o,'home')
      else sash(body,trim,f,{...o,width:o.w,id:id+2*i+Number(upper),frame:paint,small:false})
      if(upper)surround(work,f,o,quay?i===3||i===8:road&&i===2)
    }
    render(body.get('render'),f,span,lights,upper)
  }
  course(body.stone,0xcd9978,f,0,span,4.023,[
    [-.049,-.019],[-.046,.072],[.023,.107],[.058,.113],[.092,-.041]
  ])
  cornice(body,f,span,eaves-.115,cream,true)
  if(f===canal)return
  const u=road?span-.212:span-.227
  for(const [a,b,n,m] of [[.095,.399,.453,.159],[.399,7.452,.159,.159],[7.452,eaves-.079,.159,.447]])
    rod(body.iron,iron,f.pos(u,a,n),f.pos(u,b,m),.064,8)
  for(let y=.415;y<7.5;y+=1.451)rod(trim.iron,0x7d6953,f.pos(u,y,.159),f.pos(u,y+.062,.159),.084,8)
}

// The wide dormers have two lights, folded metal cheeks and low caps.
// Keep the openings ahead of the slope, even over the splayed south end.
function dormer({body,trim}:YardWork,f:Frame,x:number,id:number){
  const low=eaves+.42,top=low+1.559,n=-.183
  const p=(u:number,y:number,d=0)=>f.pos(x+u,y,n+d)
  const wood=0x645346
  body.wood.box(wood,f,x,(eaves+top)*.5,n-.071,1.949,top-eaves,.131)
  glass(body.panes,0xd7caac,id,p(-.749,low+.049),p(-.749,top-.116),p(.749,top-.116),p(.749,low+.049))
  for(const u of [-.786,0,.786])body.wood.box(wood,f,x+u,(low+top)/2,n+.016,.092,top-low,.114)
  for(const y of [low,top-.071])body.wood.box(wood,f,x,y,n+.027,2.079,.127,.183)
  for(const s of sides){
    const u=.948*s
    body.iron.quad(0x736658,p(u,eaves),p(u,top),p(u,top,-3.204),p(u,eaves,-3.204))
    body.wood.tri(wood,p(u,top-.041),p(0,top+.276),p(0,top-.041))
    body.roof.quad(tile,p(0,top+.309,.176),p(0,top+.309,-3.558),
      p(s*1.127,top-.047,-3.558),p(s*1.127,top-.047,.176),1.81,.59)
    rod(body.wood,0x95816a,p(0,top+.262,.123),p(s*1.103,top-.075,.123),.064)
    for(const d of [.176,.808,1.494])
      rod(trim.iron,iron,p(u,eaves+.132,-d),p(u,top-.018,-d),.021,5)
  }
  rod(body.wood,tile,p(0,top+.324,.189),p(0,top+.324,-3.535),.071)
}

function roof(work:YardWork){
  const peaks=[harbour.point(5.875,-6.675),harbour.point(length-6.827,-7.969)]
  const stack=hip(work.body,plot,peaks,[0,0,1,1],eaves,5.641,tile)
  stack(0,.141,1.346,1.106,0x9a704e)
  stack(0,.799,1.641,.973,0x96664c)
  for(let i=0;i<6;i++)dormer(work,harbour,3.396+(length-6.792)*i/5,667+i)
  dormer(work,street,width*.485,648)
  dormer(work,canal,end*.418,657)
}

export function buildStrand70(parent:Group){
  const work={body:new Work('honed'),trim:new Work('honed')}
  face(work,street,width,5,318)
  face(work,harbour,length,11,569)
  face(work,canal,end,6,472)
  const [a,,,d]=plot
  wall(work.body.get('render'),0xb88b6d,along(d,a),0,dist(d,a),-.089,eaves)
  roof(work)
  // Deals are still stacked by the water in Petersen's view of Børsgraven.
  const put=dress(canal)
  put('lumber',boards,.016,.562,0,[1,1,.559])
  put('deals',boards-.184,.965,.539,0,[1,.986,.479])
  put('hawser',1.208,.006,.553,0,.714)
  work.body.finish(parent,'Nybørs 70',centre)
  work.trim.finish(parent,'Handelscontoir og Urtekræmmer',centre,72)
}
