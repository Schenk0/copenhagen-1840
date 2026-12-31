import {hang} from '../archway'
import {box,turn} from '../faelled/site'
import {floor,iron,type Yard} from '../faelled/yard'
import {arch,archFace,sides} from '../mason'
import {course,rod} from '../moulding'
import {beam} from '../timbers'
import {overheadGate,prop} from '../world'
import {arcade,road} from './site'

const rose=0xd3987e,cap=0xe0b597,stone=0xb9997c

// The two pale leaves in the painting are shut. Fold them back into the
// yard for this walk, leaving the full centre of the passage clear.
export function carriageGate(w:Yard){
  const {body,trim}=w
  const base=floor(arcade),spring=base+2.998,top=base+4.752
  const half=1.707,rise=1.117
  const at=archFace(arcade,0,spring,half,rise)
  for(const s of sides){
    const u=s*3.147
    body.stone.box(rose,arcade,u,base+2.329,0,2.981,4.846,.794)
    body.stone.box(0x9d816e,arcade,u,base+.193,0,2.949,.478,.868)
    body.stone.box(stone,arcade,s*1.821,base+1.545,0,.273,3.167,.973)
    body.stone.box(cap,arcade,s*1.821,spring,0,.416,.182,1.181)
    trim.stone.box(0xb6755a,arcade,s*2.236,base+2.454,.403,.124,4.114,.159)
    for(let j=0;j<9;j++){
      const lo=base+.43+.45*j
      trim.stone.box(0xcd937b,arcade,u,lo+.215,.401,2.934,.425,.078)
      trim.stone.box(cap,arcade,u,lo+.023,.43,2.937,.025,.038)
    }
    for(const h of [.153,.388,.485])trim.stone.box(stone,arcade,u,top-h,.423,2.891,.064,.24)
    prop(box(arcade,u,0,2.931,.942))
  }
  // Soffit and spandrels follow the same ellipse on both sides.
  for(let i=0;i<24;i++){
    const a=i*Math.PI/24,b=(i+1)*Math.PI/24
    for(const z of [-.395,.395]){
      const head=(t:number)=>arcade.pos(Math.cos(t)*half,top,z)
      body.stone.quad(rose,at(a,0,z),head(a),head(b),at(b,0,z))
    }
    body.stone.quad(stone,at(a,0,-.396),at(b,0,-.396),at(b,0,.396),at(a,0,.396))
  }
  for(const s of sides){
    const face=turn(arcade,0,0,s>0?0:Math.PI)
    const ring=archFace(face,0,spring,half,rise)
    arch(trim.stone,0xd7a48a,ring,-.029,.383,.378,.132,13)
    course(body.stone,cap,face,-4.699,4.699,top,[
      [-.165,.364],[-.148,.523],[-.032,.581],[-.013,.701],[.118,.701],[.138,.327]])
    trim.wood.box(0x584336,face,0,top+.181,.319,9.544,.122,.889)
  }
  for(let i=-16;i<=16;i++)trim.stone.box(cap,arcade,i*.272,top-.226,.511,.133,.146,.106)
  body.stone.box(stone,arcade,0,top,.0,9.34,.242,1.14)
  w.raise(base,()=>hang(trim,arcade,0,half*2,2.935,.51,1.956,0xe0d4b8))
  overheadGate(box(arcade,0,0,3.5,.933),base+3.018)
}

// Widely spaced square posts with slats between. The rail follows the
// ground down to the corner without masking the trunks behind it.
export function pickets(w:Yard,start:number,end:number){
  const f=turn(road,start,-8.882),length=end-start
  const bays=Math.round(length/2.698),step=length/bays,colour=0x9b7752
  prop(box(f,length/2,0,length+.131,.162))
  let bottom=floor(f)
  for(let j=0;j<=bays;j++){
    const x=step*j,y=floor(f,x)
    w.body.wood.box(colour,f,x,y+.657,0,.168,1.422,.174)
    w.trim.wood.box(0xb18a61,f,x,y+1.359,0,.196,.059,.204)
    w.body.wood.post(colour,f.point(x,0),y+1.384,y+1.454,.121,.046,4)
    if(!j)continue
    for(const h of [.393,1.039]){
      beam(w.body.wood,colour,f.pos(x-step,bottom+h,.028),f.pos(x,y+h,.028),.061,.094,0)
      rod(w.trim.iron,iron,f.pos(x,y+h,.081),f.pos(x,y+h,.101),.019,5)
    }
    const count=Math.floor(step/.164)
    for(let k=1;k<count;k++){
      const u=x-step*k/count
      w.trim.wood.box(k%3?colour:0xb08a61,f,u,y+(bottom-y)*k/count+.671,-.019,.05,1.126,.047)
    }
    bottom=y
  }
}
