import {along,dist,type Frame,type P} from '../geometry'
import {sides,wall} from '../mason'
import {raised,rod} from '../moulding'
import {leaf} from '../nyhavn/lodging/joinery'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {dormer,pitched} from '../pitched'
import {front,type Exterior,type YardWork} from '../wing'
import {depth,lane,plot,point,yard} from './plan'
import {lantern} from './lamps'

const chalk=0xe6d7b8,oak=0x59412c,iron=0x453e34

// Close the domestic and service entrances flush to the wall. The two
// covered ways off Østergade remain clear for their full length.
function entrance(work:YardWork,f:Frame,x:number,paint:number,broad:boolean){
  const {body,trim}=work
  const w=broad?1.724:1.123,h=2.283
  body.wood.box(0x30291e,f,x,h*.5,.012,w+.122,h,.067)
  if(broad){
    const count=12
    for(let i=0;i<count;i++)body.wood.box(i%3?paint:0x684630,f,x+((i+.5)/count-.5)*w,
      h*.5,.064,w/count-.004,h-.043,.063)
    for(const s of sides){
      for(const y of [.309,1.953]){
        trim.iron.box(iron,f,x+s*.533,y,.112,.613,.061,.032)
        trim.iron.box(iron,f,x+s*.809,y,.119,.081,.166,.049)
      }
      rod(trim.iron,iron,f.pos(x+s*.092,.958,.106),f.pos(x+s*.092,1.097,.153),.016)
    }
  }else{
    leaf(work,along(f.point(x-w*.5,.062),f.point(x+w*.5,.062)),w,.067,h-.082,paint)
  }
  for(const s of sides){
    body.wood.box(oak,f,x+s*(w*.5+.053),h*.5,.072,.118,h+.052,.158)
    trim.stone.box(0x998365,f,x+s*(w*.5+.059),.164,.097,.154,.348,.175)
  }
  raised(body.wood,oak,f,x,h+.037,.012,w+.347,.129,.192,.023)
  body.stone.box(0x8e8272,f,x,.032,.122,w+.129,.091,.284)
}

function airing(work:YardWork,cloth:Textiles,f:Frame,x:number,y:number){
  const {trim}=work
  for(const s of sides){
    const u=x+s*.67
    rod(trim.iron,iron,f.pos(u,y-.153,.026),f.pos(u,y,.296),.019)
  }
  rod(trim.wood,oak,f.pos(x-.717,y,.301),f.pos(x+.717,y,.301),.024)
  for(const s of sides){
    const drop=s>0?.674:.914
    cloth.patch(s<0?0xe0d4b8:0xb8a378,18,11,[.446,drop],(u,v)=>{
      const fold=.038*Math.cos(u*19.9+.624*v)
      return f.pos(x+s*.294+(u-.5)*(.521-.042*v),
        y+.015-drop*v+.021*v*Math.sin(13*u+.517*v),.319+fold+.032*v*v)
    },s>0?2:0,.674)
  }
}

function mix(a:P,b:P,t:number):P{
  return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
}

// The long, crooked property narrows right behind the street house.
// Step the eaves down towards the small houses at the far end of the lane.
export function service(work:YardWork,cloth:Textiles){
  const {body}=work
  const west=point(lane.end-lane.span*.5,depth),east=point(yard.end+yard.span*.5,depth)
  const runs=[0,.343,.656,1]
  const heights=[8.773,6.753,8.314]
  const bays=[5,4,6],doors=[1,2,4]
  const fronts:Exterior[]=[
    {family:'render',colour:0xbda77e,bays:5,rows:[[.447,2.116],[3.308,5.156],[6.282,7.931]],sash:0x4d5c51,shutter:[3]},
    {family:'straw',colour:0xc38d5e,bays:4,rows:[[.762,2.461],[3.956,5.771]],sash:oak,shutter:[0]},
    {family:'render',colour:0xc9ae87,bays:6,rows:[[.531,2.093],[3.154,4.797],[5.933,7.506]],sash:0x5c6358}
  ]
  for(let i=0;i<3;i++){
    const a=mix(west,plot.b,runs[i]),b=mix(west,plot.b,runs[i+1])
    const c=mix(east,plot.c,runs[i+1]),e=mix(east,plot.c,runs[i])
    const high=heights[i],span=dist(a,b),f=along(a,b)
    const x=(doors[i]+.5)*span/bays[i]
    const paint=[0x395148,0x735137,0x715242][i]
    const style=fronts[i]
    front(work,f,span,high,style,7691+i*113,{x,w:i===1?1.724:1.123,top:2.283})
    entrance(work,f,x,paint,i===1)
    if(i===0)airing(work,cloth,f,span*.696,3.713)
    if(i!==1){
      lantern(work,f,span*(i===0?.194:.327),2.933,.694,.781)
    }else{
      // Narrow bonded piers carry the upper loft over the board doors.
      for(let j=0;j<=4;j++){
        body.wood.box(oak,f,j*span/4,high*.5,.031,.131,high,.127)
      }
      for(const y of [.219,2.597,3.47,6.094])body.wood.box(oak,f,span*.5,y,.023,span,.161,.132)
    }
    const rear:Exterior={...style,family:i===0?'straw':'render',colour:i===2?0xb7a089:0xbf946f,
      sash:i===1?0x526159:chalk,shutter:undefined}
    const side=along(c,e),opposite=dist(c,e)
    const backDoor=opposite*(i===1?.375:i===2?.25:.7)
    front(work,side,opposite,high,rear,8361+i*117,{x:backDoor,w:1.123,top:2.283})
    entrance(work,side,backDoor,0x64503a,false)
    if(i===2){
      front(work,along(b,c),dist(b,c),high,{...rear,bays:4},8551)
    }else{
      const low=Math.min(high,heights[i+1])
      wall(body.get('render'),0xb89c75,along(b,c),0,dist(b,c),low-.112,
        Math.max(high,heights[i+1]),-.017)
    }
    const roof=[0x9b5137,0x844333,0xab5538][i]
    const stack=pitched(body,[a,b,c,e],high,i===1?3.216:3.978,roof,.318)
    stack(i===1?.737:.273,0xa67652,.679)
    if(i!==0)dormer(body,f,span*.391,high,-.184,8724+i,false,roof)
  }
}
