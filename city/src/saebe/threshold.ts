import {along} from '../geometry'
import {panel} from '../joinery'
import {legend,sides,type Work} from '../mason'
import {raised,rod} from '../moulding'
import {bay,entry,f,floor,head,pt,sill,w} from './plan'
import {lip,stair} from './site'

const {x,half,throat}=entry
const green=0x33554f,blue=0x5c776a,cream=0xd6c6a9,iron=0x423e37,brass=0xb48b47

// The open leaf lies against the left return. A pair of wide, very
// shallow two-light sashes admits daylight along the top of the room.
function leaf(b:Work){
  const q=along(pt(.248,-throat),pt(.248,-1.406))
  b.wood.box(green,q,.51,floor+1.068,0,1.016,2.073,.056)
  for(const [y,h] of [[.451,.638],[1.038,.374],[1.649,.683]]){
    panel(b.wood,q,.51,floor+y,.023,.784,h,blue,green)
  }
  for(const h of [.319,1.776]){
    b.iron.box(iron,q,.115,floor+h,.038,.227,.048,.018)
    b.iron.post(iron,q.point(.026,.054),floor+h-.081,floor+h+.081,.019)
  }
  b.iron.box(iron,q,.925,floor+1.014,.055,.089,.16,.054)
  rod(b.iron,brass,q.pos(.925,floor+1.047,.082),q.pos(.925,floor+1.047,.146),.019)
  rod(b.iron,brass,q.pos(.925,floor+1.047,.146),q.pos(.821,floor+1.034,.137),.014)
}

function light(b:Work,u:number,r:number){
  const glass=b.get('crownGlass')
  const h=head-sill,m=(head+sill)/2
  for(const s of sides){
    const l=u+.025*s,a=u+(r-.044)*s
    const p=(x:number,y:number)=>f.pos(x,y,-.132)
    glass.quad(0xdce9dd,p(l,sill),p(l,head),p(a,head),p(a,sill),2,2)
    b.wood.box(green,f,a,m,-.131,.074,h,.105)
    b.wood.box(blue,f,a+s*.027,m,-.067,.038,h+.046,.03)
    b.wood.box(cream,f,(l+a)/2,m,-.127,.022,h,.042)
    b.wood.box(cream,f,(l+a)/2,m,-.122,r-.032,.026,.043)
    b.wood.box(green,f,u,m+s*(h/2-.022),-.126,r*2,.056,.117)
    for(const y of [sill+.13,head-.117])b.iron.box(iron,f,a,y,-.071,.032,.069,.023)
  }
  b.wood.box(green,f,u,m,-.133,.059,h,.141)
  b.wood.box(blue,f,u,m,-.05,.034,h,.033)
  b.stone.box(0x918675,f,u,sill-.044,-.143,2*r+.133,.084,.456)
  b.wood.box(0x9c7658,f,u,sill-.033,-.308,2*r+.11,.051,.23)
  b.wood.box(0xb68b68,f,u,sill-.061,-.424,2*r+.121,.042,.054)
}

function doorway(b:Work){
  for(const s of sides){
    const a=x+s*(half-.016)
    b.wood.box(green,f,a,(floor+entry.head)/2,-.253,.074,entry.head-floor,.163)
    raised(b.stone,0x927c69,f,a+s*.075,.438,-.04,.135,1.062,.109,.015)
    b.wood.box(blue,f,a+s*.024,(floor+entry.head)/2,-.161,.057,entry.head-floor,.039)
    b.wood.box(green,f,a+s*.018,(floor+entry.head)/2,-.361,.079,entry.head-floor,.072)
  }
  b.wood.box(green,f,x,entry.head-.033,-.26,half*2,.07,.205)
  b.stone.box(0x998e7a,f,x,floor-.026,-.175,half*2+.046,.091,.491)
  leaf(b)
  legend(b,f,x,1.322,.112,1.372,.294,['SÆBEHANDEL'])
  for(const s of sides)b.iron.box(iron,f,x+s*.576,1.328,.027,.049,.299,.061)
}

export function frontWall(b:Work){
  const r=.629
  function section(l:number,a:number,y:number,h:number){
    const v=(y+h)/2,u=(l+a)/2
    b.get('whitewash').box(0xffebce,f,u,v,-.213,a-l,h-y,.304)
    b.stone.box(0x847970,f,u,v,-.034,a-l,h-y,.069)
  }
  let end=0
  for(const [u,span,top] of [[x,half,entry.head],[bay*1.5,r,head],[bay*2.5,r,head]]){
    section(end,u-span,floor,1.03)
    section(u-span,u+span,top,1.03)
    if(u!==x){
      section(u-span,u+span,floor,sill)
      light(b,u,span)
    }
    end=u+span
  }
  // The door of the house above is recessed into the fourth bay.
  // Keep the outside of its reveal clear, closing the room behind it.
  section(end,w-bay,floor,1.03)
  b.get('whitewash').box(0xffebce,f,w-bay/2,(floor+1.03)/2,-.34,bay,1.03-floor,.05)
  doorway(b)
}

// One dressed granite nosing per step, with a landing at the door.
// Side cheeks retain the paving. A high level rail guards the opening.
export function cellarSteps(b:Work){
  const {left,right,cheek,tread,bottom,count}=stair
  const stone=b.get('honed')
  for(const s of sides){
    const u=s<0?left-cheek/2:right+cheek/2
    b.stone.box(0x857867,f,u,floor/2,lip/2,cheek,-floor+.061,lip)
    for(let i=0;i<3;i++){
      const n=(i+.5)*lip/3
      stone.box(0xa59680,f,u,.05,n,cheek+.049,.089,lip/3-.004)
    }
    for(const i of [0,1,2,3]){
      const n=.083+i*(lip-.17)/3
      const shaft=i===0||i===3?.021:.014
      b.iron.post(iron,pt(u,n),.091,.909,shaft,shaft,8)
      if(i===3||!i){
        b.iron.post(iron,pt(u,n),.087,.153,.045,.031,8)
        b.iron.post(iron,pt(u,n),.82,.847,.033,.031,8)
        b.iron.post(iron,pt(u,n),.893,.954,.021,.036,10)
        b.iron.post(iron,pt(u,n),.954,.992,.036,.009,10)
      }
    }
    for(const y of [.391,.886])rod(b.iron,iron,f.pos(u,y,.006),f.pos(u,y,lip-.072),y>.7?.021:.014,9)
  }
  const colours=[0x978977,0x8c8275,0xa29580,0x928879,0x807769,0x998b78,0x8a8275]
  stone.box(0x756b60,f,x,-.06,lip+.067,half*2+.092,.135,.164)
  stone.box(0x847868,f,x,floor-.058,bottom/2,2*half+.027,.116,bottom+.061)
  for(let i=0;i<count;i++){
    const n=lip-i*tread,y=(i+1)*floor/count
    const h=-floor/count
    b.stone.box(0x776b5e,f,x,y+h/2-.014,n+.019,2*half,h+.022,.074)
    stone.box(colours[i],f,x,y-.044,n-tread/2,2*half+.014,.088,tread+.039)
    stone.box(0xb2a693,f,x,y-.021,n-tread-.017,2*half,.031,.013)
  }
}
