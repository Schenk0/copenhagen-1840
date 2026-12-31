import {type Frame,frame,random} from '../geometry'
import {arch,archFace,bead,sash,shifted,shutters,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {archTop,pointed,sphere,tongue} from '../trinity/carving'
import {vault} from '../gates/passage'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {pitched} from '../pitched'
import {plank} from '../defence/undermill'
import {amager as f,cross,crown,depth,half} from './site'
import {archRise,opening,spring,walkway} from './plan'
import {guard} from './works'

const sand=0xb99f80,pale=0xe0c699,foot=0x8c7c69,red=0x7d3524,dark=0x423930
const eaves=8.791,block=10.14
const inside=frame(f.point(0,-depth),-f.dx,-f.dz)

// The date is split around the little iron crown above the arch
// in Both's view. The inner face has no inscription.
function year({trim}:YardWork,a:Frame){
  const b=trim.iron
  const line=(x:number,points:[number,number][])=>tongue(b,dark,a,-x,6.108,.061,points.map(([u,h])=>[-u,h]),.034)
  line(-1.063,[[-.139,.119],[.051,.219],[.042,-.205]])
  line(-1.063,[[-.096,-.211],[.174,-.213]])
  line(-.542,[[-.164,.12],[-.167,.217],[.177,.217],[-.083,-.228]])
  line(.552,[[-.139,.112],[-.09,.205],[.062,.224],[.139,.154],[.124,.043],[-.145,-.212],[.165,-.212],[.182,-.132]])
  line(1.134,[[.061,-.237],[.063,.206],[-.184,-.093],[.196,-.093]])
  line(0,[[-.196,-.025],[-.279,.207],[-.125,.132],[0,.271],[.119,.138],[.263,.215],[.188,-.028],[-.196,-.025]])
  b.box(dark,a,0,6.017,.054,.394,.063,.071)
  b.box(dark,a,0,6.443,.054,.048,.161,.064)
  b.box(dark,a,0,6.474,.062,.157,.041,.067)
  for(const s of sides){
    tongue(b,dark,a,0,6.108,.06,[[s*.21,.001],[s*.232,.171],[s*.158,.319],[0,.318]],.019)
    sphere(b,dark,a,s*.256,6.297,.062,.047,7)
  }
}

function face(w:YardWork,a:Frame,outer:boolean){
  const {body,trim}=w
  const stone=body.stone
  const r=random(1724)
  const ring=archFace(a,0,spring,opening,archRise)
  const base=body.get('render')
  const colour=outer?0xad9575:0xd9bf8d
  const p=outer?1.57:2.144
  const y=outer?6.921:6.601,h=outer?1.18:1.415
  archTop(base,colour,pointed(a,0,spring,opening,archRise),0,y,32)
  arch(stone,outer?0xc1aa8d:0xb29777,ring,-.047,.486,-.035,.243,17)
  bead(trim.stone,pale,ring,.067,.219,.044)
  if(outer)bead(stone,0x897761,ring,.438,.196,.057)
  wall(base,colour,a,-half,half,y+h,eaves)
  wall(base,colour,a,-p+.624,p-.624,y,y+h)
  for(const s of sides){
    const u=s*(half+opening)*.5
    wall(base,colour,a,u-(half-opening)/2,u+(half-opening)/2,.023,y)
    const x=p*s,k=s*(p*.5+.312+half*.5)
    wall(base,colour,a,k-(half-p-.624)/2,k+(half-p-.624)/2,y,y+h)
    sash(body,trim,a,{x,width:1.248,y,h,frame:0xb5ac8e,id:outer?223+s:168+s,small:true,trim:sand})
    for(let i=0;i<8;i++){
      const length=(i%2?.434:.545)
      stone.box(i===0?foot:0xab9072,a,s*(opening+length/2-.024),(i+.5)*spring/8,.067,length,spring/8-.012,.258)
    }
    stone.box(pale,a,s*(opening+.233),spring-.07,.122,.779,.147,.341)
    stone.box(foot,a,u,.268,.044,half-opening,.546,.166)
    for(let i=0;i<18;i++){
      const l=i%2?.591:.836
      const c=i<2?foot:i<5?0x9a8b7b:r()>.44?pale:0xc9ae88
      raised(stone,c,a,s*(half-l/2+.033),.47*(i+.5),-.014,l,.463,.191,.031)
    }
    if(!outer)continue
    shutters(body,shifted(a,0,.098),x,y,1.248,h,0x576056)
    // The pilasters in Both's drawing rise in pairs from square pedestals.
    // Continue the dark plinth from the corner blocks to the jamb.
    const pier=s*3.697
    for(let i=0;i<3;i++){
      const lo=.122+i*.315
      raised(stone,i===0?0x73695b:0x95816e,a,pier,lo+.147,.061,2.273,.302,.173,.018)
    }
    for(const q of [3.248,4.113]){
      const x=s*q
      stone.box(0xcbb390,a,x,4.702,.114,.407,7.596,.211)
      raised(stone,foot,a,x,.594,.138,.644,.843,.154,.034)
      raised(stone,0xb7a58d,a,x,.604,.258,.412,.527,.081,.027)
      course(stone,sand,a,x-.353,x+.353,.958,[[0,.079],[0,.343],[.129,.351],[.202,.254],[.261,.219]])
      for(const [low,high] of [[1.229,3.137],[3.649,6.248],[6.934,8.255]]){
        const mid=(low+high)*.5
        raised(stone,0x9a876e,a,x,mid,.188,.281,high-low,.052,.026)
        raised(trim.stone,0xd5bc98,a,x,mid,.234,.207,high-low-.163,.072,.027)
        for(const t of sides){
          const end=mid+t*((high-low)*.5-.061)
          trim.stone.tri(pale,a.pos(x-.114,end,.292),a.pos(x+.114,end,.292),a.pos(x,end-t*.139,.342))
        }
      }
      for(const l of [3.279,6.443,8.372]){
        stone.box(pale,a,x,l,.129,.56,.248,.322)
        course(trim.stone,sand,a,x-.315,x+.315,l+.097,[[0,.071],[.041,.318],[.094,.367],[.163,.375],[.163,.051]])
      }
    }
    const a1=s*2.345
    stone.box(foot,a,a1,.241,.15,.687,.468,.325)
    course(trim.stone,sand,a,a1-.338,a1+.338,.471,[[0,.241],[0,.333],[.081,.333],[.171,.177]])

  }
  if(outer){
    year(w,a)
    course(stone,pale,a,-half,half,6.399,[[0,0],[.081,.087],[.228,.087],[.249,.199],[.316,.214],[.358,0]])
  }
  course(stone,pale,a,-half-.146,half+.146,eaves-.393,[[0,0],[.079,.101],[.165,.111],[.224,.246],[.361,.297],[.376,0]])
}

function pavilion(w:YardWork,a:Frame,outer:boolean){
  const {body}=w
  face(w,a,outer)
  pitched(body,[a.point(-half,0),a.point(half,0),a.point(half,-block),a.point(-half,-block)],
    eaves,5.744,outer?0xad5534:0x9a4c30,.601)
  for(const s of sides){
    const end=frame(a.point(s*half,0),-s*a.dz,s*a.dx)
    const u=(s-1)*block*.5
    wall(body.stone,sand,end,u,u+block,.018,crown)
    wall(body.get('render'),0xd6b98a,end,u,u+block,crown-.041,eaves)
    body.stone.box(pale,end,u+.5*block,eaves-.163,.063,block,.247,.251)
  }
  // A shaded fascia and raking ridge tiles pick out the hips in silhouette.
  const fascia=body.wood
  for(const s of sides){
    const from=s*(half+.331),to=s*half*.08
    const cap=(u:number)=>a.pos(from*(1-u)+to*u,eaves+5.744*u+.033,.331-(.331+block*.5)*u)
    for(let i=0;i<19;i++)rod(fascia,i%3?0x93492e:0x833e28,cap(i/19),cap((i+.943)/19),.124,7)
  }
  for(let i=-16;i<=16;i++)fascia.box(0x51392b,a,i*.329,eaves-.115,.24,.14,.133,.154)
  const back=frame(a.point(0,-block),-a.dx,-a.dz)
  wall(body.get('render'),0xb59a71,back,-half,half,crown-.031,eaves)
  body.stone.box(pale,back,0,eaves-.167,.082,half*2,.253,.254)
  for(const s of sides){
    const end=frame(a.point(s*(opening-.142),-2.416),s*a.dz,-s*a.dx)
    plank(w,end,.131,1.968,3.086,red)
    for(const y of [.913,2.411])rod(w.trim.iron,dark,end.pos(0,y,-.036),end.pos(0,y,.178),.043)
  }
}

export function port(w:YardWork){
  const {body,trim}=w
  vault(w,f,depth,.021,opening,spring,archRise,8)
  const ring=archFace(f,0,spring,opening,archRise)
  // Recessed joints between the arch stones catch light from either mouth.
  for(let i=1;i<8;i++){
    const n=-depth*i/8-.081
    arch(trim.stone,0xa28c73,ring,-.098,.114,n-.117,.233,15,1)
    for(const s of sides){
      const x=s*(opening-.044)
      for(let j=0;j<7;j++){
        const c=j<2?0x675a4b:(i+j)%3?0xa38d76:0x897764
        body.stone.box(c,f,x,.237+.443*j,n,.114,.433,.237)
      }
    }
  }
  pavilion(w,f,true)
  pavilion(w,inside,false)
  body.get('graniteSetts').box(0xbfab8c,f,0,crown-.14,-depth/2,2*half+.028,.28,depth-.52)
  for(const s of sides){
    const length=depth-2*block
    body.stone.box(foot,f,s*half,crown*.497,-depth/2,.27,crown,length+.061)
    const y=crown+.462
    body.stone.box(sand,f,0,y,cross+walkway*s,half*2,.931,.393)
    body.stone.box(pale,f,0,y+.483,cross+walkway*s,half*2+.074,.16,.51)
    for(const u of sides){
      trim.stone.box(foot,f,u*(half-.19),y,cross+walkway*s,.486,1.122,.511)
      trim.stone.box(pale,f,u*(half-.19),y+.598,cross+walkway*s,.617,.171,.61)
    }
  }
}

export function porter(w:YardWork){
  const {face:a,w:width,p,depth:d}=guard
  const style:Exterior={family:'render',colour:0xe6b150,sash:0xf1dfbd,wood:0x893523,cap:0xf2e5c4,
    bays:5,rows:[[.727,2.477]],door:[2],shutter:[0,1,3,4],surrounds:true}
  buildWing(w,{p},{front:style,back:style,end:{...style,bays:3,door:[]},
    roof:{tile:0xac5534,high:3.325,rise:3.961,hip:.647,stacks:[.41]}},1724)
  for(const x of [.224,width-.224,width*.4+.241,width*.6-.241]){
    for(let i=0;i<9;i++){
      const b=shifted(a,x,.048)
      w.body.stone.box(0xe8d8b8,b,0,.172+i*.343,.036,i%2?.467:.626,.273,.142)
    }
  }
  // The short end faces the arch and is visible from the middle of the road.
  const b=frame(p[3],a.dz,-a.dx)
  wall(w.body.get('render'),style.colour,b,0,d,.006,3.181,.037)
  for(const x of [.284,d-.284])
    for(let i=0;i<9;i++)w.body.stone.box(0xe1ccaa,b,x,.172+i*.343,.116,i%2?.467:.626,.275,.164)
}
