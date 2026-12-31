import {type Batch, type Frame} from './geometry'
import {course,raised,rod} from './moulding'

// A door occupies one bay. Some of the wider plots include a double gate
// under two windows. Keep the cut through the wall, hardware and stoop on
// the same dimensions, including the narrow fire houses around the square.
export function entrance(bay:number,bays:number,door:number,seed:number,head:number,plinth:number,lot?:number,arch?:'central'|'wide'){
  if(door<0 || bay<1.17 || bay*bays<1.8)return
  const gate=!!arch||lot===97||lot===98||lot===99||lot===114||(!lot&&bays>=5&&head>3.64&&seed%9===1)
  const pair=gate&&arch!=='central'&&bays>2&&bay<2.78
  const x=pair ? door+(door<bay*bays/2?.5:-.5)*bay : door
  const single=!gate&&(bay<1.8 || seed%5===1)
  const half=arch==='central'?1.208:gate?Math.min(1.307,(pair?bay:bay/2)-.208):
    Math.min(single?.535:.724,.5*bay-.185)
  const bottom=gate?.009:Math.min(.57,plinth-.12)
  const top=head-(gate?.237:.346+seed%5*.061)
  const depth=gate?.404:.128+(seed%4)*.042
  const rise=arch==='central'?1.154:gate?.763:seed%7===2?.347:0
  const width=half+(gate?.202:.176)
  const steps=gate?0:Math.ceil(bottom/.196)
  return {x,half,width,bottom,top,depth,rise,single,steps,gate}
}
export type Entry=NonNullable<ReturnType<typeof entrance>> & {
  passage?:boolean
  walkIn?:boolean
  cellar?:boolean
  workLight?:{bay:number;sill:number}
}

export function hasEntry(entry:Entry|undefined,u:number){
  return !!entry && Math.abs(entry.x-u)<entry.width
}

type Opening={
  face:Frame
  entry?:Entry
  join:number
  edge:number
  seed:number
}

export function surround(wood:Batch,stone:Batch,{face,entry,join,edge,seed}:Opening){
  if(!entry)return
  const {pos}=face
  const {x,half,width,depth,top,bottom,rise,gate,single,steps}=entry
  const colour=seed%5===4&&!gate?join:edge
  const spring=top-rise
  const jamb=width-half
  const thickness=depth+.104
  const dark=0x291e18
  // Return both jambs to the joinery, with an unlit check behind it.
  for(const s of [-1,1]){
    const u=x+(half+jamb/2)*s
    stone.box(colour,face,u,(spring+bottom)/2,.098-thickness/2,jamb,spring-bottom+.011,thickness)
    wood.box(join,face,x+s*(half-.039),(spring+bottom)/2,.025-depth,.086,spring-bottom,.105)
  }
  if(rise){
    const arch=(angle:number,extra:number,n:number)=>pos(
      x+(half+extra)*Math.cos(angle),spring+(rise+extra)*Math.sin(angle),n)
    for(let i=0;i<16;i++){
      const a=i/16*Math.PI,b=(i+1)/16*Math.PI
      stone.quad(colour,arch(a,0,.097),arch(a,jamb,.097),arch(b,jamb,.097),arch(b,0,.097))
      stone.quad(colour,arch(a,0,-depth),arch(a,0,.097),arch(b,0,.097),arch(b,0,-depth))
      stone.quad(colour,arch(a,jamb,-.02),arch(a,jamb,.097),arch(b,jamb,.097),arch(b,jamb,-.02))
      // The spandrel tapers to a single point at the crown.
      const l=arch(a,0,-.013),r=arch(b,0,-.013)
      const u=pos(x+half*Math.cos(a),top,-.013),v=pos(x+half*Math.cos(b),top,-.013)
      if(a===Math.PI/2)stone.tri(colour,l,v,r)
      else if(b===Math.PI/2)stone.tri(colour,l,u,v)
      else stone.quad(colour,l,u,v,r)
      wood.tri(0x243035,pos(x,spring,-depth),arch(a,0,-depth),arch(b,0,-depth))
    }
  }else{
    stone.box(colour,face,x,top+.066,.11-thickness/2,width*2,.154,thickness)
    stone.box(colour,face,x,top+.026,.136,width*2+.042,.171,.106)
  }
  const rail=spring-(rise?.047:.473)
  if(entry.passage){
    wood.box(join,face,x,spring,.041-depth,2*half,.092,.121)
    return
  }
  if(!entry.walkIn){
    const leaf=rail-bottom
    wood.box(dark,face,x,(rail+bottom)/2,-depth-.039,half*2,leaf,.1)
    const panels=single?1:2
    const span=(half*2-.116)/panels
    for(let i=0;i<panels;i++){
      const u=x+(i-(panels-1)/2)*span
      wood.box(join,face,u,bottom+leaf*.5,.014-depth,span-.009,leaf,.062)
      if(gate){
        for(let j=0;j<7;j++){
          wood.box(join,face,u+(j-3)*span/7,bottom+leaf*.5,.049-depth,span/7-.009,leaf-.02,.02)
        }
      }else{
        const pattern=seed%3===0?[.072,.313,.526,.952]:[.073,.414,.949]
        for(let j=1;j<pattern.length;j++){
          const low=pattern[j-1],high=pattern[j]
          const centre=bottom+leaf*(low+high)*.5
          const height=leaf*(high-low)-.091
          wood.box(dark,face,u,centre,.047-depth,span-.134,height,.012)
          wood.box(join,face,u,centre,.058-depth,span-.151,height-.019,.023)
        }
      }
    }
  }
  if(!rise)wood.box(0x273333,face,x,(rail+top)/2,-depth,2*half,top-rail,.033)
  wood.box(join,face,x,rail,.041-depth,2*half,.092,.121)
  // Stone steps recede into the opening all the way to the sill.
  for(let j=0;j<steps;j++){
    const h=bottom*(steps-j)/steps
    const front=.282+j*.258,run=front+depth+.067
    stone.box(0x8c8173,face,x,h*.5,front-run*.5,2*width,h,run)
    stone.box(0xa19788,face,x,h-.035,front,2*width+.019,.058,.056)
  }
}

export function joinery(wood:Batch,stone:Batch,iron:Batch,{face,entry,join,edge,seed}:Opening){
  if(!entry)return
  const {x,half,width,depth,top,bottom,rise,gate,single}=entry
  const spring=top-rise
  const rail=spring-(rise?.047:.473)
  const leaf=rail-bottom
  const jamb=width-half
  const colour=seed%5===4&&!gate?join:edge
  const {pos}=face
  for(const s of [-1,1]){
    const u=x+s*(half+jamb*.5)
    raised(stone,colour,face,u,(spring+bottom)/2,.088,jamb-.024,spring-bottom,.044,.014)
    raised(stone,colour,face,u,bottom+.141,.092,jamb+.039,.286,.067,.017)
    course(stone,colour,face,u-jamb*.67,u+jamb*.67,rise?spring:rail,[
      [-.075,.111],[-.038,.142],[-.014,.156],[.021,.18],[.038,.18],[.055,.129]
    ])
    if(gate&&!entry.passage){
      for(const h of [.31,leaf-.34]){
        wood.box(join,face,x+s*half*.512,h,.077-depth,half*.89,.158,.057)
        iron.box(0x30291f,face,x+s*half*.729,h,.117-depth,half*.431,.052,.022)
      }
    }
  }
  if(rise){
    for(let j=1;j<8;j++){
      const a=j*Math.PI/8
      rod(wood,join,pos(x,spring-.04,.024-depth),
        pos(x+half*Math.cos(a),spring+rise*Math.sin(a),.024-depth),gate?.023:.014,5)
    }
    raised(stone,colour,face,x,top+.045,.082,.256,.242,.112,.014)
  }else{
    const w=width+.04
    course(stone,colour,face,x-w,x+w,top,[
      [.098,.131],[.118,.184],[.139,.201],[.167,.184],[.192,.229],[.221,.223],[.228,-.02]
    ])
    for(const i of [-2,-1,0,1,2]){
      const u=x+half*i*.331
      rod(wood,join,pos(seed%2===0?x:u,rail,.034-depth),pos(u,top,.034-depth),.016,4)
    }
  }
  if(gate||entry.walkIn)return
  const panels=single?1:2
  const span=(half*2-.116)/panels
  const pattern=seed%3===0?[.072,.313,.526,.952]:[.073,.414,.949]
  for(let i=0;i<panels;i++){
    const u=x+(i-(panels-1)/2)*span
    for(let j=1;j<pattern.length;j++){
      const low=pattern[j-1],high=pattern[j]
      const centre=bottom+leaf*(low+high)*.5
      const height=leaf*(high-low)-.091
      raised(wood,join,face,u,centre,.065-depth,span-.201,height-.071,.036,.021)
    }
  }
}
