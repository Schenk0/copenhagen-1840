import {Batch,frame,type Frame} from '../geometry'
import {doorLeaf} from '../holmen/stonework'
import {gabled,onDuty,stacks} from '../holmen/yard/exterior'
import {face,rectangle} from '../holmen/yard/plan'
import {legend,sash,shifted,sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {attach} from '../nyboder/terrace'
import {pierced,recess} from '../palace/masonry'
import {stand} from '../placement'
import type {YardWork} from '../wing'
import {overheadGate,prop} from '../world'
import {cottage,cottageSpan,rows} from './site'

const umber=0x49332b,oak=0x71533d,iron=0x302a23,lime=0xddd0ac
const finishes=[0x674331,0x645038,0x3e4940,0x725244,0x50453a]

// Use the same alphabet and numbering atlas as the naval houses.
function number(batch:Batch,f:Frame,x:number,k:number){
  const u=(k-1)%8/8,v=1-Math.ceil(k/8)/8
  const p=(s:number,t:number)=>f.pos(x+s*.146,2.426+t*.079,.042)
  batch.tri(0xffffff,p(1,-1),p(1,1),p(-1,1),[u,v],[u,v+.125],[u+.125,v+.125])
  batch.tri(0xffffff,p(1,-1),p(-1,1),p(-1,-1),[u,v],[u+.125,v+.125],[u+.125,v])
}
function frontage(w:YardWork,h:typeof rows[number],back:boolean,numbers:Batch){
  const {body,trim}=w
  const pitch=h.w/h.count
  const f=back?frame(h.f.point(h.w,-h.depth),-h.f.dx,-h.f.dz):h.f
  for(let i=0;i<h.count;i++){
    const door=h.first+(back?h.count-1-i:i)
    const y=door===42?.009:.183
    const a=shifted(f,i*pitch,0),x=pitch/2
    const gap=pitch/5
    const openings=[-2,-1,1,2].map(j=>({x:x+j*gap,y:.788,h:1.324,w:Math.min(.971,gap*.635)}))
    const entry={x,y,w:door===42?1.342:1.143,h:2.273-y}
    const tone=[0xd3be95,0xcbb78c,0xceb98a,0xd1bb93][(door*17)%4]
    pierced(body.get('straw'),a,pitch,tone,2.897,[entry,...openings])
    for(const s of sides){
      body.stone.box(0x5c5145,a,x+s*(x+.547)*.5,.111,.008,x-.542,.291,.098)
      trim.wood.box(0xe4d1ad,a,x+s*(entry.w/2+.028),1.138,.012,.089,2.286,.081)
    }
    const finish=finishes[(door*3)%5]
    if(door!==42){
      doorLeaf(w,a,entry,.164,finish)
      body.stone.box(0x95836d,a,x,.064,.149,1.493,.169,.478)
    }else{
      recess(body.stone,a,entry,0xb9a382,.19)
      body.wood.box(finish,a,x+.607,1.133,-.728,.097,2.234,1.23)
    }
    if(!back)number(numbers,a,x,door)
    for(const [j,g] of openings.entries()){
      if(door!==42){
        sash(body,trim,a,{x:g.x,width:g.w,y:g.y,h:g.h,id:door*71+j,frame:door%3?lime:0xb1ab91})
      }else{
        const l=g.x-g.w/2,r=g.x+g.w/2,top=g.y+g.h
        const p=(x:number,y:number)=>a.pos(x,y,-.149)
        recess(body.stone,a,g,0xa48d71,.167)
        body.get('crownGlass').quad(0xc9d1b1,p(l,g.y),p(l,top),p(r,top),p(r,g.y),3,4)
        for(const z of [l,g.x,r])body.wood.box(lime,a,z,g.y+g.h/2,-.146,.053,g.h,.081)
        for(let l=0;l<=4;l++)body.wood.box(lime,a,g.x,g.y+l*g.h*.25,-.145,g.w,l%2?.021:.055,.057)
        body.stone.box(0xb9a584,a,g.x,g.y-.074,.014,g.w+.235,.129,.324)
      }
      if((j+door+(back?3:0))%9)continue
      for(const s of sides){
        const u=g.x+s*g.w*.256
        body.wood.box(finish,a,u,1.443,.056,g.w*.51,1.359,.082)
        for(const v of [.997,1.889])trim.iron.box(iron,a,u,v,.107,.373,.046,.026)
      }
    }
    if(i>0&&i%2===0){
      rod(trim.iron,0x62544b,a.pos(0,.27,.12),a.pos(0,2.721,.124),.058)
      rod(trim.iron,0x62544b,a.pos(0,2.681,.124),a.pos(0,2.936,.376),.063)
      rod(trim.iron,0x443832,a.pos(0,.279,.12),a.pos(0,.181,.341),.062)
    }
  }
  body.wood.box(0xdac6a0,f,h.w/2,2.792,.074,h.w,.123,.193)
  body.wood.box(0x72604d,f,h.w/2,2.858,.331,h.w,.113,.096)
}

export function terrace(w:YardWork,i:number){
  const h=rows[i],numbers=new Batch()
  frontage(w,h,false,numbers)
  frontage(w,h,true,numbers)
  attach(numbers,w.trim)
  for(const k of [1,3]){
    const {w:width,f}=face(h,k)
    wall(w.body.get('straw'),0xbfaa81,f,0,width,-.067,2.916)
    w.body.wood.box(umber,f,width/2,3.994,.033,1.028,1.245,.114)
    for(const y of [3.69,4.282])w.trim.iron.box(iron,f,width/2,y,.106,1.087,.058,.031)
  }
  gabled(w,h,2.894,3.126,[0x9c5037,0xa45035,0x9e5138,0x9f4d34][i],0xd4bb87)
  stacks(w,h,6.019,Array.from({length:h.count-1},(_,j)=>(j+1)/h.count),0xd1bd90)
  if(i===2)legend(w.body,face(h,1).f,h.depth*.5,2.376,.132,2.228,.467,['Holms Huse'])
}

export function rooms(w:YardWork){
  const b=w.body,f=cottage,put=dress(f),set=stand(f)
  const wash=b.get('whitewash'),wood=w.trim.wood
  const half=cottageSpan/2
  const p=f.pos
  b.get('floorboards').quad(0xc8a079,p(-half,.031,0),p(-half,.031,-8.733),p(half,.031,-8.733),p(half,.031,0),3.471,3.471)
  wash.box(0xf1dfb8,f,0,2.525,-4.366,cottageSpan,.124,8.735)
  for(let i=0;i<7;i++)wood.box(oak,f,0,2.421,-.621-1.21*i,cottageSpan,.153,.156)
  for(const s of sides){
    const inner=s*.78,edge=(half-.067)*s
    const interior=s>0?0xd4cbb1:0xefdbaf
    for(const [left,right] of [[-.102,-2.16],[-3.544,-8.517]]){
      wash.box(interior,f,inner,1.225,(left+right)/2,.122,2.464,left-right)
      wood.box(0x6c6451,f,inner,.119,(left+right)/2,.164,.243,left-right)
    }
    wash.box(interior,f,inner,2.228,-2.864,.129,.479,1.393)
    wash.box(interior,f,edge,1.226,-4.356,.154,2.473,8.538)
    for(const n of [-2.149,-3.541]){
      b.wood.box(0x65533b,f,inner,1.01,n,.173,2.028,.105)
    }
    const stove=2.416*s
    w.trim.get('red').box(0x914934,f,stove,.222,-4.834,1.567,.441,1.252)
    b.iron.box(iron,f,stove,.762,-4.834,1.23,.687,.876)
    w.trim.iron.box(0x453e35,f,stove,1.107,-4.834,1.341,.091,.979)
    w.trim.iron.post(iron,f.point(stove,-5.052),1.105,2.563,.139)
    put('pot',stove,1.162,-4.682)
    put('pail',stove-s*.571,.016,-5.782)
    prop(rectangle(f,stove-.791,stove+.791,-5.482,-4.158))
    const bed=edge-.827*s
    b.wood.box(0x826544,f,bed,.352,-7.137,1.248,.646,2.107)
    wash.box(s===1?0x9d8b63:0xb18a73,f,bed,.772,-7.137,1.261,.248,2.123)
    wash.box(0xf4e4c4,f,bed,.956,-7.88,1.058,.172,.51)
    for(const a of sides)for(const d of sides)wood.box(umber,f,bed+a*.614,1.112,-7.137+d*1.014,.078,2.221,.076)
    rod(wood,oak,f.pos(bed-.613*s,2.185,-6.12),f.pos(bed-.613*s,2.185,-8.143),.028)
    put('sheet',bed-.596*s,2.178,-7.424,1.571,[.742,1.733,1.1],0,0,s===1?0xd8ad77:0x9fa99b)
    prop(rectangle(f,bed-.659,bed+.659,-8.219,-6.057))
    set('table',2.557*s,-1.082)
    put('bowl',2.784*s,.821,-1.083)
    put('pitcher',2.13*s,.832,-.993)
    put('candles',2.666*s,.82,-1.318)
    set('stool',1.731*s,-1.646,.174)
    const x=edge-.697*s
    set('chest',x,-3.365)
    put('rugs',x,.462,-3.362,1.57)
    put('broom',edge-.276*s,.02,-2.163,1.57)
    put('shawl',edge-.246*s,.62,-3.874,1.57)
    const shelf=edge-.26*s
    const paint=s>0?0x48736a:0xa96242
    for(const h of [1.315,1.765]){
      wood.box(paint,f,shelf,h,-2.921,.386,.088,1.671)
      for(const d of sides)wood.box(paint,f,shelf+.066*s,h-.147,-2.921+.704*d,.261,.244,.079)
    }
    put('pitcher',shelf,1.378,-2.478,1.57)
    put('bowl',shelf,1.372,-3.121)
    put('candles',shelf,1.818,-3.298)
    put('wicker',shelf,1.812,-2.537,1.57,.619)
  }
  // Approximate light bouncing from both rows of windows onto the
  // plaster. Fade towards the floor, stove recesses and middle wall.
  for(let i=0;i<wash.xyz.length;i+=3){
    const dx=wash.xyz[i]-f.x,dz=wash.xyz[i+2]-f.z
    const distance=Math.abs(dx*f.dz-dz*f.dx+4.366)
    const light=1.49+.143*distance+.239*wash.xyz[i+1]
    wash.rgb[i]*=light*1.065
    wash.rgb[i+1]*=light
    wash.rgb[i+2]*=light*.874
  }
  onDuty(f.point(2.799,-1.934),f.point(2.357,-1.102),7,'browse')
  overheadGate(rectangle(f,-half,half,0,-8.733),2.234)
}
