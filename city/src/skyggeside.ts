import {roofline} from './attics'
import type {Front} from './designs'
import {hasEntry} from './entrances'
import {lights,windowWidth} from './facade'
import type {Batch,Frame,P} from './geometry'
import {course,raised,rod} from './moulding'
import {openPair,shade} from './pladsFront'
import {squareOpening} from './upperBays'
import {grocerWindows} from './urtehandel'
import {windowRecess} from './windowRecess'

const iron=0x443832,gilt=0xd4a155,ash=0x487064,chestnut=0x684032
const sides=[-1,1]
const light=({base,h,floors}:Front,j:number)=>lights(base,(h-base)/floors,j,floors)

// Return the exposed ends of a short moulding to the wall. The tall caps
// and sills are seen nearly end-on coming out of the street.
function capped(b:Batch,c:number,face:Frame,l:number,r:number,y:number,profile:P[]){
  course(b,c,face,l,r,y,profile)
  for(const u of [l,r]){
    const p=([h,n]:P)=>face.pos(u,y+h,n)
    const pivot=face.pos(u,y+(profile[0][0]+profile[profile.length-1][0])*.5,-.016)
    for(let i=1;i<profile.length;i++)b.tri(c,pivot,p(profile[i-1]),p(profile[i]))
  }
}

// Moulded caps and short aprons beneath the main windows. The timber
// lining turns into the deep cut, leaving the casement free to swing.
function surrounds(b:Batch,front:Front,floor:number,paint:number,apron=false){
  const {bw,bays,face}=front
  const {y,head}=light(front,floor),half=windowWidth(bw)
  for(let i=0;i<bays;i++){
    const u=bw*(i+.5),reach=half+.119
    if(!floor&&hasEntry(front.entry,u))continue
    for(const s of sides){
      const x=u+s*(half+.036)
      b.box(paint,face,x,(y+head)/2,.022,.079,head-y,.124)
      b.box(paint,face,x+s*.041,(y+head)/2,.079,.031,head-y+.022,.057)
      if(apron)b.box(paint,face,u+s*(half-.099),y-.163,.057,.127,.208,.186)
    }
    const l=u-reach,r=u+reach
    capped(b,paint,face,l,r,head,[
      [.003,-.02],[.003,.094],[.087,.108],[.118,.163],[.136,.174],[.172,.174],[.186,-.014]
    ])
    if(apron)capped(b,paint,face,l,r,y,[[-.151,-.016],[-.103,.174],[-.092,.208],[-.041,.208],[-.034,.137],[-.032,-.013]])
  }
}

// Cloth samples at the tailor's. Keep the existing stone surround.
function cloth(wood:Batch,linen:Batch,front:Front){
  const {face,bw,sash}=front,p=face.pos
  const {y,head}=light(front,0),height=head-y
  const half=windowWidth(bw)
  for(const bay of [1,2]){
    const x=(bay+.5)*bw
    const a=bay===1?0x9d352e:0x365679,b=bay===1?0xe1b469:0x9db7b0
    const top=y+height*(bay===1?.603:.542)
    rod(wood,gilt,p(x-half+.026,top,-.111),p(x+half-.026,top,-.111),.014)
    for(const s of sides){
      const v=x+s*.271
      const pt=(i:number,t:number)=>{
        const u=i/8-.5,fall=t*(.72+.126*s+.163*u*(bay===1?1:-1))
        return p(v+u*.396+.038*s*t,top-fall-.021*Math.sin(t*2.7),-.122+.012*Math.sin(1.746*i+t))
      }
      const ends=[0,.418,.841,.886,.92,.941,1]
      for(let j=1;j<ends.length;j++)for(let i=0;i<8;i++){
        const l=ends[j-1],r=ends[j],hem=j===3||j===5
        linen.quad(hem?gilt:s<0?a:b,pt(i,l),pt(i,r),pt(i+1,r),pt(i+1,l),.051,r-l)
      }
    }
    wood.box(sash,face,x,y+height*.342,-.086,2*half,.028,.034)
  }
}

// The directory names a master baker's widow at 103. The shop windows,
// brass rails and stock are staged. Keep the third bay clear for light.
function bakery(wood:Batch,front:Front){
  const {face,bw}=front,p=face.pos
  const {y,head}=light(front,0),height=head-y,half=windowWidth(bw)
  surrounds(wood,front,0,chestnut,true)
  for(const bay of [1,2]){
    const x=(bay+.5)*bw
    wood.box(gilt,face,x,head+.104,.137,2*half+.204,.018,.024)
    for(const s of sides)wood.box(chestnut,face,x+s*(half-.023),y+height*.33,.039,.049,height*.66,.184)
    for(const row of [0,1]){
      const top=y+(row?height*.226+.026:.084)
      wood.box(chestnut,face,x,top-.026,.006,2*half,.052,.279)
      wood.box(0xf6e4c2,face,x,top-.002,.009,2*half-.072,.014,.257)
      rod(wood,gilt,p(x-half,top+.036,.132),p(x+half,top+.036,.132),.009,5)
    }
  }
}

// At 104 the generous spacing leaves room to pin two full shutters back
// against the piers. The other windows share the same deep head moulding.
function shutters(wood:Batch,front:Front){
  const {face,bw}=front
  const {y,head}=light(front,0),u=1.5*bw,half=windowWidth(bw)
  const height=head-y-.04,centre=(y+head)*.5
  for(const s of sides){
    const hinge=u+s*(half+.061),x=hinge+s*(half*.5-.026)
    wood.box(ash,face,x,centre,.115,half-.054,height,.068)
    for(const v of sides){
      const h=centre+v*height*.241
      raised(wood,0x638271,face,x,h,.138,half-.182,height*.421,.041,.018)
      const bar=centre+v*.367*height
      wood.box(iron,face,x-.131*s,bar,.191,.421,.043,.021)
      wood.post(iron,face.point(hinge-.008*s,.191),bar-.063,bar+.073,.021,.021,6)
    }
    wood.box(iron,face,x+s*.227,centre,.164,.038,.257,.045)
  }
}

// A shallow hood projects over the existing number, fanlight and door.
function hood(stone:Batch,wood:Batch,{face,entry,edge}:Front){
  if(!entry)return
  const {x,width,top,bottom,depth,half}=entry
  const span=width+.157
  for(const s of sides){
    const u=x+s*(width-.069)
    const v=top-.443
    raised(stone,edge,face,u,(v+bottom+.292)/2,.095,.137,v-bottom-.292,.084,.013)
    stone.box(edge,face,u,top+.051,.164,.203,.168,.184)
    course(stone,edge,face,u-.105,u+.105,top,[
      [-.197,.124],[-.116,.162],[-.063,.23],[.026,.234],[.138,.299],[.163,.321],[.19,.321]
    ])
  }
  capped(stone,edge,face,x-span,x+span,top,[
    [.153,-.014],[.159,.177],[.174,.347],[.223,.347],[.257,.405],[.321,.405],[.357,-.017]
  ])
  // Follow the radial muntins over the two leaves with a brass fan.
  const centre=top-.473,n=.055-depth,p=face.pos
  const arc=(i:number)=>p(x+.231*Math.cos(Math.PI*i/12),centre+.184*Math.sin(Math.PI*i/12),n)
  for(let i=0;i<12;i++)rod(wood,gilt,arc(i),arc(i+1),.012,4)
  for(let i=-2;i<=2;i++)rod(wood,gilt,p(x,centre,n),p(x+half*i*.331,top,n),.008,4)
}

// Three anchors between each storey at Gråbrødre Torv 13. The broad
// triangular gable dates from the 1784 heightening. The profiles are
// interpretations of the surviving outer wall.
function anchors(stone:Batch,wood:Batch,front:Front){
  const {face,bw,h,base,floors,edge,w}=front
  for(const i of [1,2,3])for(const j of [1,2,3]){
    const x=i*bw,v=base+j*(h-base)/floors
    wood.box(iron,face,x,v,.039,.043,.467,.108)
    wood.box(0x513f33,face,x,v,.08,.096,.112,.083)
    for(const s of sides)wood.box(iron,face,x,v+s*.233,.069,.089,.056,.059)
  }
  for(const x of [0,w-.876])course(stone,edge,face,x,x+.876,h,[
    [-.422,-.017],[-.374,.141],[-.307,.154],[-.215,.261],[-.157,.279],[-.11,.397],[-.038,.397],[-.021,.17]
  ])
}

function lowHouse(stone:Batch,wood:Batch,front:Front){
  const {face,w,base,edge,bw,y,h}=front
  const {half,n,eave}=roofline(front).windows[0]
  for(const s of sides){
    const u=w/2+s*(half-.129)
    raised(stone,edge,face,u,(eave+h)/2-.17,n,.243,eave-h-.392,.097,.016)
    course(stone,edge,face,u-.18,u+.18,eave,[[-.414,.081],[-.287,.186],[-.191,.213],[-.155,.259]])
  }
  course(stone,edge,face,0,w,base+y,[[-.146,-.019],[-.096,.105],[-.044,.182],[.036,.182],[.067,-.019]])
  const {y:sill}=light(front,1)
  for(let i=0;i<6;i++){
    const x=(i+.5)*bw,r=windowWidth(bw)+.113
    capped(stone,edge,face,x-r,x+r,sill,[[-.19,-.015],[-.137,.109],[-.105,.184],[-.053,.184],[-.045,.139],[-.043,-.014]])
  }
  shutters(wood,front)
  hood(stone,wood,front)
}

// Street-side house numbers, trades and the six narrower houses have
// their own existing fittings. Keep their doors and the soap cellar clear.
export function skyggeside(stone:Batch,wood:Batch,linen:Batch,panes:Batch,front:Front,lot:number,primary:boolean){
  const {seed,bays,floors,edge}=front
  if(!primary){
    if(lot===106&&bays===3&&front.face.dx>0)surrounds(stone,front,1,0xdfba96)
    return
  }
  for(let j=0;j<floors;j++)for(let i=0;i<bays;i++){
    if(squareOpening(seed,i,j))windowRecess(stone,wood,linen,front,i,j)
  }
  switch(lot){
    case 102:
      cloth(wood,linen,front)
      surrounds(stone,front,1,edge,true)
      openPair(wood,panes,front,1,1,1.235,1.91)
      shade(linen,wood,front,2,2,.61)
      shade(linen,wood,front,3,2,.811)
      break
    case 103:
      bakery(wood,front)
      openPair(wood,panes,front,2,2,1.93,1.21)
      shade(linen,wood,front,1,1,.696)
      break
    case 104:
      lowHouse(stone,wood,front)
      openPair(wood,panes,front,2,0,.343,2.886)
      shade(linen,wood,front,0,1,.77)
      shade(linen,wood,front,1,1,.553)
      break
    case 105:
      anchors(stone,wood,front)
      grocerWindows(wood,front)
      openPair(wood,panes,front,2,1,1.163,2.104)
      openPair(wood,panes,front,0,3,1.685,1.043)
      shade(linen,wood,front,3,2,.822)
      break
    case 106:
      surrounds(stone,front,1,0xdfba96)
      break
  }
}
