import {along,type Frame} from '../geometry'
import {doric,type Workshop} from '../latin/craft'
import {plankDoor,sash,shifted,sides,wall} from '../mason'
import {course,rod} from '../moulding'
import {balustrade,pediment} from '../order'
import {pierced} from '../palace/masonry'
import {marble} from './marble'
import {loge as f} from './site'

const plaster=0xe1d5bc, chalk=0xefe3cb, grey=0xb3a396, sand=0xc6b7a0
const ochre=0xcdb997, lead=0x534e49, umber=0x655245
const {PI,sin,cos}=Math

function plinth({body,trim}:Workshop,u:number,n:number,y:number,w:number){
  body.stone.box(0xcbbeb1,f,u,y*.5,n,w,y,w*.864)
  for(const [h,width]of [[0,.199],[.121,.181],[.277,.112],[.338,.072],[.871,.052],[.925,.115],[1,.163]]){
    const c=h===.871?grey:chalk
    trim.stone.box(c,f,u,y*h,n,w+width*2,h===1?.127:.086,w*.864+width*2)
  }
  for(const s of sides)trim.stone.box(chalk,f,u+s*(w*.5-.122),y*.61,n+w*.434,.032,y*.483,.043)
  if(!u)for(let i=0;i<32;i++){
    const a=2*PI*i/32
    trim.stone.post(i%2?sand:chalk,f.point(.29*cos(a),n+w*.461),y*.604+.29*sin(a)-.055,y*.604+.29*sin(a)+.045,.049,.045,7)
  }
}

function niche(w:Workshop,s:number){
  const u=s*5.45,{body,trim}=w,plinthLine=1.094,base=3.401
  const p=f.pos
  const r=1.054
  const paint=body.get('whitewash')
  wall(paint,plaster,f,u-1.833,u-r,0,6.715)
  wall(paint,plaster,f,u+r,u+1.833,0,6.715)
  wall(paint,plaster,f,u-r,u+r,base+r,6.715)
  body.stone.box(sand,f,u,plinthLine/2,-.54,3.669,plinthLine,1.235)
  for(let i=0;i<28;i++){
    const a=i*PI/28,b=a+PI/28
    const l=u+r*cos(a),q=u+r*cos(b)
    paint.quad(plaster,p(l,base+r,0),p(l,base+r*sin(a),0),p(q,base+r*sin(b),0),p(q,base+r,0))
    paint.quad(sand,p(l,plinthLine,-r*sin(a)),p(q,plinthLine,-r*sin(b)),p(q,base,-r*sin(b)),p(l,base,-r*sin(a)))
    const at=(t:number,k:number)=>p(u+r*cos(t)*cos(k),base+r*sin(k),-r*sin(t)*cos(k))
    for(let j=0;j<10;j++){
      const lo=j*PI/20,hi=(j+1)*PI/20
      paint.quad(0xd0c2ae,at(a,lo),at(b,lo),at(b,hi),at(a,hi))
    }
  }
  body.stone.box(chalk,f,u,plinthLine,.034,3.742,.155,.352)
  for(const sign of sides){
    const x=u+sign*(r+.062)
    trim.stone.box(chalk,f,x,2.822,.039,.127,3.442,.101)
    trim.stone.box(sand,f,x,4.291,.145,.182,.539,.199)
    trim.stone.box(chalk,f,x,4.409,.255,.191,.317,.173)
    for(const n of [0,.5,1.01,1.63])trim.stone.box(chalk,f,x+sign*.342,1.88+n,.029,.054,.056,.075)
  }
  pediment(body,f,u,4.628,.276,1.438,.493,chalk)
  body.stone.box(sand,f,u,5.992,.025,1.941,.846,.067)
  for(const d of sides){
    trim.stone.box(chalk,f,u+d*1.018,5.994,.087,.104,1.061,.132)
    trim.stone.box(chalk,f,u,5.994+d*.486,.087,2.126,.091,.132)
  }
  plinth(w,u,-.395,1.468,.749)
}

// Harsdorff wrapped the garden front around the earlier timber lodge.
// Keep the domestic scale of the side windows behind the stone screen.
function back(w:Workshop,g:Frame,span:number,count:number,entry:boolean){
  const {body,trim}=w
  const bay=span/count
  const holes=[]
  for(let i=0;i<count;i++){
    const x=(i+.5)*bay
    const door=entry&&i===Math.floor(count*.5)
    for(const y of [.846,4.133]){
      const slot=door&&y<1
      const h=slot?2.54:y<1?1.764:1.946
      const width=slot?1.424:1.153
      holes.push({x,y:slot?0:y,w:width,h})
      if(slot)plankDoor(trim,g,x,width,0,h,0x435046)
      else sash(body,trim,g,{x,width,y,h,id:6118+i*82+Math.floor(y),frame:0x675d4d,small:false})
    }
  }
  pierced(body.get('render'),g,span,ochre,6.987,holes)
  for(let i=0;i<=count;i++)trim.wood.box(umber,g,bay*i,3.477,.016,.138,6.911,.1)
  for(const y of [.243,.759,2.737,3.246,3.969,6.172,6.743])
    trim.wood.box(umber,g,span*.5,y,.023,span,.122,.115)
  body.stone.box(grey,g,span/2,.132,.023,span,.363,.262)
  body.wood.box(0xd7c59f,g,span/2,6.884,.116,span+.27,.214,.309)
}

export function pavilion(w:Workshop){
  const {body,trim,fine}=w,slab=body.stone
  const left=shifted(f,-3.617,-2.083)
  const lights=Array.from({length:6},(_,i)=>({x:.719+1.164*i,y:4.372,w:1.104,h:2.178}))
  pierced(body.get('whitewash'),left,7.234,plaster,6.731,lights)
  for(const [i,l] of lights.entries())
    sash(body,trim,left,{x:l.x,width:l.w,y:l.y,h:l.h,id:3067+i,frame:0x4b4336,small:false})
  slab.box(sand,f,0,.052,-.931,7.24,.088,2.316)
  slab.box(ochre,f,0,3.336,-2.004,7.294,.134,.181)
  slab.box(sand,f,0,4.261,-1.978,7.294,.146,.219)
  slab.box(0xe4d8c0,f,0,6.771,-1.076,7.293,.209,2.161)
  for(const s of sides){
    niche(w,s)
    const inner=along(f.point(s*3.617,0),f.point(s*3.617,-2.092))
    wall(body.get('whitewash'),plaster,inner,0,2.092,0,6.813)
    const x=2.541*s
    for(const [y,r] of [[.139,.618],[.253,.562],[.369,.489]])
      slab.post(chalk,f.point(x,-.417),y-.087,y+.063,r,r-.028,28)
    doric(w,f,x,-.417,.356,6.725,.451,chalk,true)
    const g=along(f.point(s*7.283,0),f.point(s*7.283,-2.46))
    slab.box(sand,g,1.228,3.725,0,2.456,7.642,.161)
    for(let j=0;j<16;j++)trim.stone.box(plaster,g,1.219,.302+.469*j,.027,2.484,.447,.174)
    const side=s<0?along(f.point(-7.12,-2.38),f.point(-7.12,-10.751)):
      along(f.point(7.12,-10.751),f.point(7.12,-2.38))
    back(w,side,8.371,4,s>0)
    balustrade(body,trim,g,1.862,3.839,0,8.166,chalk)
    for(const q of [-1,1])trim.stone.box(chalk,f,s*7.242+q*.079,3.38,.118,.089,6.663,.164)
  }
  const rear=along(f.point(7.12,-10.751),f.point(-7.12,-10.751))
  back(w,rear,14.24,7,true)
  const slate=body.get('sheet'),p=f.pos
  for(const s of sides){
    slate.quad(lead,p(s*7.284,6.932,-10.983),p(s*7.284,6.932,-2.127),p(s*3.264,8.339,-6.788),p(s*3.201,8.339,-6.802))
    const z=s===1?-10.983:-2.127
    slate.quad(lead,p(-7.284,6.932,z),p(-3.263,8.339,-6.791),p(3.263,8.339,-6.791),p(7.284,6.932,z))
    rod(trim.iron,lead,p(s*7.238,6.946,-10.82),p(s*7.238,.146,-10.82),.069)
  }
  plinth(w,0,-.824,1.52,1.374)
  slab.box(plaster,f,0,7.326,-1.178,14.727,1.261,2.417)
  for(const [h,d,y,c] of [[6.734,.18,.146,chalk],[6.862,.211,.106,sand],[7.571,.145,.117,chalk],
    [7.811,.254,.123,chalk],[7.947,.44,.175,sand],[8.087,.267,.112,chalk]]){
    slab.box(c,f,0,h,-1.351,14.694+2*d,y,2.781+2*d)
  }
  for(let i=-9;i<=9;i++){
    const u=i*.761
    trim.stone.box(chalk,f,u,7.273,.069,.323,.592,.196)
    for(let j=-1;j<2;j++)fine.stone.box(sand,f,u+.092*j,7.277,.168,.026,.477,.026)
    trim.stone.box(sand,f,u,7.686,.249,.257,.122,.381)
    for(let j=-2;j<3;j++)fine.stone.box(chalk,f,u+.062*j,6.69,.184,.044,.063,.049)
  }
  course(trim.stone,grey,f,-7.42,7.42,6.671,[[0,0],[.01,.213],[.041,.213],[.08,.054]])
  balustrade(body,trim,f,0,14.681,0,8.16,chalk)
  for(let i=-2;i<=2;i++)slab.box(plaster,f,i*3.562,8.634,.004,.293,.943,.334)
  marble(fine)
}
