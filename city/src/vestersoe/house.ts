import {turn} from '../faelled/site'
import type {Yard} from '../faelled/yard'
import type {Frame} from '../geometry'
import {grade} from '../glacis/site'
import {sides,wall} from '../mason'
import {raised,rod} from '../moulding'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import {aisle,house as f} from './site'

const {PI,sin,cos,abs}=Math
const paint=0xe7dcbf,ash=0xcbbfa6,sea=0x45675b,pine=0x33564c,green=0x28443a,
  chalk=0xd4c59d,base=0x887965,brass=0xcba25f,slate=0x545045
const y=aisle+grade,eave=y+2.488,ridge=eave+2.56,sill=y+.565,pitch=2.56/5.76
const peak=(x:number)=>eave+1.68*(1-abs(x)/1.92)
const slope=(n:number)=>eave+pitch*(2.88-n)
const south=turn(f,0,4.32)

// Widths of the lights are measured between the jamb centres. Separate
// bars cast a fine moving shadow while the rippled glass admits the sun.
function lights({body,trim}:Yard,g:Frame,l:number,r:number,b:number,top:(x:number)=>number,cols:number,rows:number){
  const pos=g.pos
  body.get('crownGlass').quad(0xc0cdbb,pos(l,b,0),pos(l,top(l),0),
    pos(r,top(r),0),pos(r,b,0),cols,rows)
  for(let i=0;i<cols;i++){
    const x=l+(r-l)*i/cols,h=top(x)-b
    if(i%3)trim.wood.box(i%2?paint:ash,g,x,b+h/2,.006,.026,h,.042)
    else body.wood.box(paint,g,x,b+h/2,0,.079,h,.112)
  }
  for(let i=1;i<rows;i++){
    const u=i/rows
    beam(trim.wood,i%2?paint:ash,pos(l,b+u*(top(l)-b),.003),pos(r,b+u*(top(r)-b),.003),.045,.022,0)
  }
}

function bed(w:Yard,g:Frame,l:number,r:number){
  const {body}=w,x=(l+r)/2,width=r-l
  body.get('straw').box(chalk,g,x,y+.151,-.05,width,.656,.283)
  body.stone.box(base,g,x,y-.058,-.053,width,.299,.329)
  body.stone.box(0xcdbb95,g,x,sill-.089,-.046,width+.031,.104,.369)
  body.wood.box(sea,g,x,sill-.021,0,width+.046,.113,.146)
}

// Fold the two door leaves right back against the wall. Their long
// strap hinges show on the open side and leave both routes clear.
function doors(w:Yard,g:Frame,top:number){
  const {body,trim}=w
  body.wood.box(pine,g,0,top,0,2.411,.162,.178)
  body.stone.box(0xb6a998,g,0,y-.089,.068,2.328,.178,.392)
  for(const s of sides){
    body.wood.box(pine,g,s*1.1,(y+top)/2,0,.145,top-y,.189)
    trim.wood.box(paint,g,s*1.1,(y+top)/2,.094,.084,top-y,.039)
    const door=turn(g,s*1.641,.197,s*.086)
    body.wood.box(pine,door,0,y+.444,0,1.016,.822,.053)
    raised(trim.wood,sea,door,0,y+.443,.028,.784,.57,.036,.027)
    for(const t of sides){
      trim.wood.box(green,door,t*.448,(y+top)/2-.025,0,.111,top-y-.102,.081)
      trim.wood.box(sea,door,0,t>0?top-.141:y+.82,0,1.017,.12,.086)
      const h=t>0?top-.163:y+.242
      trim.iron.box(slate,door,-s*.235,h,.061,.686,.043,.027)
      trim.iron.post(slate,door.point(-s*.532,.036),h-.042,h+.056,.033,.031)
    }
    lights(w,door,-.384,.384,y+.876,()=>top-.203,3,4)
    sphere(trim.iron,brass,door,s*.439,y+1.047,.086,.038,7)
  }
}

function porch(w:Yard){
  const {body,trim}=w,g=south,p=g.pos
  const shoulder=eave-.091
  doors(w,g,shoulder)
  for(const s of sides){
    const l=s<0?-1.92:1.101,r=s<0?-1.101:1.92
    bed(w,g,l,r)
    lights(w,g,l,r,sill,()=>shoulder,3,5)
    body.wood.box(sea,g,s*1.92,y+1.275,0,.183,2.588,.203)
    for(const [h,width]of [[.216,.247],[.528,.272],[2.312,.226],[2.376,.291]]){
      trim.wood.box(paint,g,s*1.92,h+y,0,width,.074,width)
    }
    const a=turn(f,s*1.92,3.6,-s*PI/2)
    bed(w,a,-.72,.72)
    lights(w,a,-.72,.72,sill,()=>eave,5,5)
    const side=2.108*s
    beam(body.wood,sea,p(side,peak(side),.058),p(0,peak(0),.058),.208,.166)
    beam(trim.wood,paint,p(side,peak(side)+.055,.187),p(0,peak(0)+.055,.187),.061,.077,0)
    body.get('crownGlass').tri(0xd0d5c6,p(0,eave,0),p(0,peak(0),0),p(s*1.92,eave,0),[0,0],[0,5],[6,0])
  }
  body.wood.box(paint,g,0,eave-.02,0,4.178,.097,.241)
  body.wood.box(pine,g,0,eave-.122,-.04,4.003,.154,.191)
  // Radial glazing in the triangular head. Rays meet the pitch at
  // equal angles so the long panes get narrower towards the ridge.
  for(let i=0;i<=10;i++){
    const a=PI*i/10,d=1.68/(sin(a)+.875*abs(cos(a)))
    beam(trim.wood,paint,p(0,eave,.012),p(cos(a)*d,eave+sin(a)*d,.012),.049,.036,0)
  }
  const arc=(a:number)=>p(.881*cos(a),eave+.881*sin(a),.024)
  for(let i=1;i<=27;i++)rod(trim.wood,ash,arc((i-1)*PI/27),arc(i*PI/27),.027,6)
  body.wood.post(sea,g.point(0,.039),eave-.073,eave+.206,.171,.112,12)
  sphere(trim.iron,brass,g,0,eave+.142,.119,.084,8)
  const h=peak(0)
  turnings(trim.wood,sea,g,0,.073,[[h-.148,.102],[h+.11,.098],[h+.154,.134],
    [h+.173,.138],[h+.233,.082],[h+.326,.042]],10)
  sphere(trim.wood,ash,g,0,h+.338,.073,.065,9,.093)
}

function cover({body,trim}:Yard){
  const p=f.pos,glass=body.get('crownGlass')
  // The valley between each side of the porch and the main roof
  // follows their exact intersection. No glass carries through it.
  const valley=(x:number)=>2.88-(peak(x)-eave)/pitch
  for(const s of sides){
    const tip=1.92*s,end=8.64*s
    for(const [l,r] of [[0,tip],[tip,end]]){
      const size=Math.round(abs(r-l)/.32)
      const edge=(x:number)=>Math.min(2.88,valley(x))
      glass.quad(0xd1d2bc,p(l,slope(edge(l)),edge(l)),p(l,ridge,-2.88),
        p(r,ridge,-2.88),p(r,slope(edge(r)),edge(r)),size,16)
      for(let j=1;j<=size;j++){
        const x=l+j*(r-l)/size,n=edge(x),post=j%3===0
        const reach=n+(n>2.87?.154:.013)
        beam(post?body.wood:trim.wood,post?paint:ash,
          p(x,slope(reach),reach),p(x,ridge,-2.88),post?.08:.026,post?.137:.051,0)
      }
    }
    glass.quad(0xd4d7bf,p(0,peak(0),4.32),p(0,peak(0),valley(0)),
      p(tip,eave,2.88),p(tip,eave,4.32),7,13)
    beam(body.wood,sea,p(0,peak(0),valley(0)),p(tip,eave,2.88),.161,.179,0)
    beam(body.wood,sea,p(tip,eave,4.478),p(tip,eave,2.88),.163,.165,0)
    for(let i=1;i<=14;i++){
      const n=4.32-i*.36,x=tip*Math.min(1,(n-valley(0))/(2.88-valley(0)))
      const thick=i%4===0
      beam(thick?body.wood:trim.wood,thick?paint:ash,p(0,peak(0),n),
        p(x,peak(x),n),thick?.089:.028,thick?.118:.046,0)
    }
    // A sliding sash is propped just above the eave on the sunny side.
    const x=s*5.28,u=turn(f,x,0)
    const a=u.pos(-.47,eave-.046,2.966),b=u.pos(.47,eave-.046,2.966)
    const c=u.pos(-.47,eave-.706,3.437),d=u.pos(.47,eave-.706,3.437)
    glass.quad(0xbfc4ae,c,a,b,d,3,2)
    for(const [l,r]of [[a,b],[a,c],[b,d],[c,d]])beam(trim.wood,sea,l,r,.047,.061,0)
    for(const i of sides){
      beam(trim.wood,paint,u.pos(i*.157,a[1],2.966),u.pos(i*.157,c[1],3.437),.022,.032,0)
      rod(trim.iron,slate,u.pos(i*.436,eave-.935,2.937),u.pos(i*.436,c[1],3.431),.011)
    }
  }
  beam(body.wood,paint,p(0,ridge,-2.88),p(0,peak(0),valley(0)),.083,.137,0)
  beam(body.wood,sea,p(0,peak(0),valley(0)),p(0,peak(0),4.519),.185,.147)
  // Purlins and the iron ties supporting them above the camellias.
  for(const n of [-1.469,.249,1.794]){
    const cut=Math.max(0,1.92*(n-valley(0))/(2.88-valley(0)))
    for(const s of sides)body.wood.box(ash,f,s*(cut+8.64)/2,slope(n)-.115,n,8.64-cut,.121,.092)
  }
  for(const x of [-7.68,-4.8,-1.92,1.92,4.8,7.68]){
    const h=eave-.114
    rod(body.iron,slate,p(x,h,2.88),p(x,h,-2.72),.019)
    rod(trim.iron,slate,p(x,h-.039,.249),p(x,slope(.249)-.139,.249),.016)
    rod(trim.iron,slate,p(x,h+.041,-1.457),p(x,slope(.249)-.109,.249),.014)
    trim.iron.post(0x474137,f.point(x,.249),h-.047,h+.027,.045,.045,6)
  }
}

function wallAndFlue({body,trim}:Yard){
  const brick=body.get('straw'),stone=body.stone
  // Exposed half-timbering to the north. Like the small houses along
  // the military road, the wall could be taken down in wartime.
  brick.box(0xc29d6e,f,0,(y+ridge)/2-.031,-2.778,17.716,ridge-y+.508,.206)
  wall(body.get('render'),0xd5ccab,f,-8.544,8.544,y+.22,ridge,-2.671)
  stone.box(base,f,0,y+.078,-2.811,17.786,.588,.362)
  stone.box(0x99805f,f,0,ridge+.184,-2.821,17.884,.176,.431)
  body.roof.box(0x924931,f,0,ridge+.313,-2.825,17.971,.139,.493)
  for(let i=-6;i<=6;i++){
    const x=i*1.456
    body.wood.box(0x62523b,f,x,y+2.762,-2.912,.154,4.842,.089)
    if(i===-6||i===5)for(const h of [.481,2.788]){
      beam(body.wood,0x6a543b,f.pos(x+.057,y+h,-2.911),f.pos(x+1.412,y+h+2.163,-2.911),.087,.164,0)
    }
  }
  for(const h of [.442,2.743,5.048])body.wood.box(0x69543b,f,0,y+h,-2.913,17.691,.149,.101)
  const chimney=body.get('red')
  chimney.box(0xa66c4b,f,0,y+3.073,-3.233,.789,6.675,.603)
  for(const [h,w]of [[.375,.921],[5.793,.876],[6.176,.862],[6.328,.944]]){
    chimney.box(0x8c503a,f,0,y+h,-3.233,w,.107,w-.179)
  }
  stone.box(base,f,0,y+6.428,-3.233,.996,.092,.798)
  for(const x of [-.202,.202]){
    const pipe=[[.136,6.461],[.133,6.779],[.154,6.79],[.14,6.854],[.091,6.854],[.093,6.667]]
    turnings(trim.stone,0xad6e4a,f,x,-3.233,pipe.map(([r,h])=>[y+h,r]),11)
  }
  body.iron.box(slate,f,0,y+.512,-3.549,.491,.737,.073)
  for(const h of [.474,.812])trim.iron.box(0x292a24,f,0,y+h,-3.607,.397,.058,.049)
}

export function glasshouse(w:Yard){
  const {body,trim}=w
  wallAndFlue(w)
  body.stone.box(0x9b8165,f,0,y-.139,0,17.283,.264,5.684)
  body.stone.box(0x9b8165,f,0,y-.139,3.573,3.822,.264,1.462)
  // Red brick paving and two stones worn smooth at the doors.
  const tiles=body.get('red')
  tiles.box(0xb87552,f,0,y-.024,0,17.264,.047,2.396)
  tiles.box(0xb87552,f,0,y-.024,2.691,2.118,.047,2.986)
  for(const s of sides){
    const l=s<0?-8.64:1.92,r=s<0?-1.92:8.64
    const front=turn(f,0,2.88)
    bed(w,front,l,r)
    const vent=s*5.28
    lights(w,front,l,vent-.48,sill,()=>eave,9,5)
    lights(w,front,vent-.48,vent+.48,sill,()=>eave-.788,3,3)
    body.wood.box(paint,front,vent-.48,eave-.394,0,.079,.788,.112)
    body.wood.box(paint,front,vent,eave-.788,0,.96,.058,.068)
    lights(w,front,vent+.48,r,sill,()=>eave,9,5)
    body.wood.box(pine,front,(l+r)/2,eave-.048,0,r-l+.147,.162,.184)
    trim.wood.box(paint,front,(l+r)/2,eave+.004,.113,r-l+.198,.061,.069)
    const side=turn(f,8.64*s,0,-s*PI/2)
    const high=(x:number)=>slope(-s*x)
    for(const [a,b]of [[-2.88,-1.1],[1.1,2.88]]){
      bed(w,side,a,b)
      lights(w,side,a,b,sill,high,6,6)
    }
    if(s>0){
      doors(w,side,y+2.617)
      lights(w,side,-1.1,1.1,y+2.636,high,6,3)
    }else{
      bed(w,side,-1.1,1.1)
      lights(w,side,-1.1,1.1,sill,high,6,7)
    }
    for(const x of [-2.845,-1.099,1.099,2.845]){
      const h=high(x)-y
      body.wood.box(sea,side,x,y+h/2,.002,.138,h,.162)
    }
  }
  cover(w)
  porch(w)
}
