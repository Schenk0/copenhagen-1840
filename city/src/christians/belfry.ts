import {type Batch,type Frame,type P,random} from '../geometry'
import {type Chapel} from '../latin/craft'
import {sides} from '../mason'
import {capital} from '../frelsers/ornament'
import {course,raised,rod} from '../moulding'
import {mould,outline,pointed,sphere,tongue,turnings} from '../trinity/carving'
import {axis,centre,eave,front,side,steps,tau,tower,wing} from './site'
import {base,drip,face,granite,lead,sandstone} from './lights'

const weathered=0xb3a38b,light=0xd7c8ac,ash=0x9d8b7a,dusk=0x37332c
const gold=0xf4be54,black=0x292c2b
const deck=31.083
export const corniceTop=45.862

export function radial(i:number,r:number){
  const a=i*tau/8
  return side(r*Math.sin(a),centre+r*Math.cos(a),Math.cos(a),-Math.sin(a))
}

function urn(w:Chapel,g:Frame,x:number,y:number,n:number){
  const line:P[]=[[0,.239],[.042,.264],[.098,.223],[.174,.143],[.316,.105],[.427,.126],
    [.566,.164],[.657,.221],[.723,.216],[.756,.18],[.826,.144],[.866,.174],[.938,.171]]
  turnings(w.trim.stone,face,g,x,n,line.map(([k,a])=>[y+k,a*.727]),8)
}
function parapet(w:Chapel,g:Frame,l:number,r:number){
  const {body}=w,h=eave+.135
  body.stone.box(base,g,.5*(l+r),h,.008,r-l,.261,.684)
  body.stone.box(face,g,.5*(l+r),h+1.071,.009,r-l,.181,.548)
  body.stone.box(sandstone,g,.5*(l+r),h+1.218,.021,r-l+.124,.122,.623)
  for(const x of [l+.287,r-.287])body.stone.box(drip,g,x,h+.592,.001,.577,1.219,.613)
  const count=Math.floor((r-l-.877)/.4)
  for(let i=0;i<count;i++)urn(w,g,l+.577+(r-l-1.154)*(i+.5)/count,h,.029)
}
function shoulder(w:Chapel,g:Frame,r:number,i:number){
  const {body,trim}=w
  const p=g.pos
  body.stone.box(weathered,g,0,eave+.687,.015,2*r,1.318,.452)
  for(const s of sides){
    const u=s*(r-.709)
    body.stone.box(sandstone,g,u,24.092,.022,1.329,11.971,.351)
    body.stone.box(face,g,u,eave+.59,.182,1.474,1.431,.324)
    raised(trim.stone,drip,g,s*(r*.471),18.551,.231,3.015,.668,.047,.034)
    trim.stone.box(weathered,g,s*(r*.471),18.529,.285,2.822,.477,.039)
  }
  course(body.stone,sandstone,g,-r-.151,r+.151,19.231,[[-.223,-.033],[-.182,.335],[-.12,.425],
    [.033,.423],[.097,.321],[.136,.302],[.217,.129],[.217,0]])
  const tones=[0xc9baa1,0xc3b29c,0xb5a78f,0xcabb9d,0xc6b69b,0xb8ab96]
  const rng=random(33+i)
  const count=15,dh=10.034/count
  for(let j=0;j<count;j++){
    const y=19.471+(j+.5)*dh
    let x=-r+1.323
    while(x<r-1.37){
      const size=rng()*.677+.931,v=r-1.323-x<size+.475?r-1.323:x+size
      trim.stone.box(tones[Math.floor(rng()*tones.length)],g,(x+v)*.5,y,.007,v-x-.012,dh-.011,.021)
      x=v
    }
  }
  const sill=19.529,y=23.578,wr=1.124
  const arch=pointed(g,0,y,wr,wr)
  body.panes.box(i?black:0x57595a,g,0,(y+sill)*.5,.063,2*wr,y-sill,.091)
  for(let j=0;j<16;j++)body.panes.tri(dusk,p(0,y,.072),arch(j/8-1,0,.071),arch((j+1)/8-1,0,.071))
  mould(body.stone,sandstone,arch,[[.243,.011],[.267,.186],[.181,.213],[0,.164],[0,.051]])
  for(const s of sides){
    body.stone.box(sandstone,g,s*(wr+.129),.5*(y+sill),.121,.261,y-sill,.181)
    trim.stone.box(face,g,s*1.854,22.407,.032,.554,5.871,.126)
    trim.stone.box(drip,g,s*1.656,25.094,.126,.418,1.372,.237)
    trim.stone.box(weathered,g,s*1.656,25.529,.388,.533,.523,.547)
    for(const k of [.416,.786,1.107])trim.iron.box(lead,g,k*s,(y+sill)*.5,.152,.047,y-sill,.062)
  }
  for(let j=0;j<=12;j++)trim.iron.box(lead,g,0,sill+(y-sill)*j/12,.146,wr*2,.036,.054)
  course(body.stone,sandstone,g,-2.131,2.131,25.731,[[-.316,.032],[-.119,.574],[-.066,.759],
    [.057,.758],[.084,.926],[.197,.923],[.347,.227],[.357,.042]])
  raised(body.stone,base,g,0,27.328,.017,2.636,2.578,.189,.062)
  raised(trim.stone,face,g,0,27.342,.201,2.098,2.134,.064,.036)
  trim.stone.box(weathered,g,0,27.342,.273,1.831,1.844,.056)
  course(body.stone,weathered,g,-r-.583,r+.583,deck,[[-1.776,-.021],[-1.757,.191],[-1.641,.279],
    [-1.549,.173],[-.874,.214],[-.671,.459],[-.523,.494],[-.472,.673],[-.393,.717],
    [-.278,.792],[-.173,.822],[-.172,.941],[-.078,.938],[-.002,-.161]])
  body.iron.box(dusk,g,0,deck+.918,.591,2*r+1.269,.066,.132)
  for(let j=-17;j<=17;j++)trim.iron.box(lead,g,(r+.582)*j/17,deck+.441,.587,j%4?.034:.064,.953,.039)
}
const numbers=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']
function clock(w:Chapel,g:Frame,y:number){
  const {body,trim}=w
  const p=(a:number,r:number,n=.33)=>g.pos(-Math.sin(a)*r,y+Math.cos(a)*r,n)
  for(let j=0;j<32;j++)body.iron.tri(black,p(0,0,.296),p(j*tau/32,1.083,.296),p((j+1)*tau/32,1.083,.296))
  for(const [r,h,c] of [[1.207,.128,base],[1.129,.098,light],[1.036,.049,gold],[.684,.031,gold]]){
    outline(body.iron,c,g,0,y,.324,r,r,h,32)
  }
  const glyphs:Record<string,P[][]>={I:[[[0,-.116],[0,.115]]],V:[[[-.072,.115],[0,-.116],[.068,.115]]],
    X:[[[-.079,-.115],[.073,.115]],[[.076,-.115],[-.072,.115]]]}
  for(const [i,num] of numbers.entries()){
    const a=i*tau/12
    for(const [j,glyph] of [...num].entries()){
      const u=a+(j+.5-num.length/2)*.154
      for(const path of glyphs[glyph]){
        const at=([dx,dr]:P)=>p(u+dx,.844+dr,.358)
        for(let l=1;l<path.length;l++)rod(trim.iron,gold,at(path[l-1]),at(path[l]),.022,4)
      }
    }
    sphere(trim.iron,gold,g,-.879*Math.sin(a+tau/24),y+.879*Math.cos(a+tau/24),.354,.037,5)
  }
  for(const [a,r,h] of [[8.75*tau/12,.652,.047],[.75*tau,.967,.024]]){
    rod(body.iron,gold,p(a,-.249,.393),p(a,r,.393),h)
    body.iron.tri(gold,p(a,r,.393),p(a+.107,r*.751,.396),p(a-.107,r*.751,.396))
  }
  sphere(body.iron,gold,g,0,y,.408,.117,8)
}
function swag(b:Batch,c:number,g:Frame,height:number,n:number,r:number,h:number){
  const arc=(j:number)=>g.pos(j*r/8,height+h*(Math.pow(j/8,2)-1),n+.097*Math.cos(j*.244))
  for(let j=-8;j<8;j++)rod(b,c,arc(j),arc(j+1),.077,5)
  for(const s of sides)for(let i=0;i<5;i++){
    const a=g.pos(s*(r-.061*i),height+.041*i,n),e=g.pos(s*(r+.069*i),height-.529+.067*i,n+.121)
    rod(b,c,a,e,.075,4)
  }
}
function bellChamber(w:Chapel,g:Frame){
  const {body,trim}=w
  const r=3.721,shaft=2.288
  course(body.stone,ash,g,-r-.487,r+.487,deck,[[0,-.141],[.007,.592],[.509,.591],[.637,.469],
    [.774,.469],[.793,.388],[.937,.086],[3.493,.126],[3.517,.417],[3.673,.471],[3.739,.647],[3.896,.651],
    [3.966,.591],[4.041,.286],[4.091,.055]])
  swag(trim.stone,sandstone,g,33.458,.236,1.113,.586)
  for(const s of sides){
    const u=s*shaft,p=g.point(u,.093)
    body.stone.box(weathered,g,u,33.427,.064,1.187,2.349,.893)
    body.stone.box(drip,g,s*3.455,39.787,.053,.738,9.127,.534)
    body.stone.box(base,g,s*3.478,33.417,.014,.991,2.247,.987)
    body.stone.box(face,g,u,35.312,.098,1.208,.363,1.148)
    body.stone.post(ash,p,35.554,42.764,.478,.411,14)
    turnings(trim.stone,light,g,u,.093,[[35.442,.568],[35.536,.619],[35.607,.603],[35.636,.493],
      [35.682,.493],[35.723,.534],[35.801,.534],[35.863,.478]],14)
    capital(trim.stone,sandstone,g,u,43.641,.093,.436)
    body.stone.box(sandstone,g,u,43.559,.167,1.287,.261,1.086)
    body.stone.box(ash,g,s*3.411,43.206,.13,1.06,.794,.844)
    body.stone.box(face,g,s*1.281,37.34,.162,.301,4.118,.337)
    trim.stone.box(weathered,g,s*1.474,37.359,.117,.144,4.266,.253)
  }
  body.wood.box(dusk,g,0,37.271,.046,2.279,4.04,.178)
  for(let i=0;i<9;i++)trim.wood.box(i%2?dusk:0x423e37,g,(i-4)*.243,37.346,.162,.231,3.867,.067)
  for(let j=0;j<3;j++)trim.iron.box(black,g,0,35.916+1.449*j,.206,2.179,.092,.057)
  course(body.stone,face,g,-1.689,1.689,39.402,[[-.179,.091],[-.173,.295],[.039,.475],[.061,.618],[.173,.614],[.253,.09],[.259,-.047]])
  clock(w,g,41.419)
  for(const s of sides){
    tongue(trim.stone,sandstone,g,0,41.542,.359,[[s*1.199,.487],[s*1.441,.211],[s*1.347,-.556],[s*1.303,-.877]],.089)
  }
  body.stone.box(weathered,g,0,44.438,.021,7.836,1.611,.461)
  course(body.stone,sandstone,g,-4.413,4.413,corniceTop,[[-2.304,.097],[-2.178,.503],[-2.026,.536],[-1.937,.679],
    [-1.811,.689],[-1.719,.419],[-1.026,.419],[-.879,.558],[-.829,.697],[-.647,.778],
    [-.639,.891],[-.334,.956],[-.227,1.042],[-.151,1.159],[-.032,1.193],[.014,-.361]])
  for(let j=-12;j<=12;j++)trim.stone.box(light,g,j*.351,44.977,.744,.173,.257,.231)
}
export function belfry(w:Chapel){
  const {body}=w,sideN=(steps-front)*.5
  for(const s of sides){
    parapet(w,side(0,steps+.071,1,0),s>0?tower:-wing,s>0?wing:-tower)
    parapet(w,side(s*wing,(steps+front)*.5,0,-s),-sideN,sideN)
  }
  body.stone.box(granite,axis,0,eave-.131,front+sideN,2*wing,.315,2*sideN)
  body.stone.box(ash,axis,0,(deck+eave)*.5,centre,2*tower,deck-eave,2*(centre-front))
  body.stone.box(granite,axis,0,deck-.153,centre,tower*2+1.416,.293,(centre-front)*2+1.424)
  body.stone.box(weathered,axis,0,(corniceTop+deck)*.5,centre,7.438,corniceTop-deck,7.438)
  body.stone.box(ash,axis,0,corniceTop-.296,centre,9.347,.593,9.347)
  for(let i=0;i<8;i+=2){
    shoulder(w,radial(i,i%4?tower:centre-front),i%4?centre-front:tower,i)
    bellChamber(w,radial(i,3.718))
  }
}
