import {resident} from '../crowd'
import {streetSide,type Front} from '../designs'
import {lights,windowWidth} from '../facade'
import type {Frame,P} from '../geometry'
import type {MarketCloth} from '../marketCloth'
import type {Work} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {openPair} from '../pladsFront'
import {fanlight,glass} from '../windows'
import {arm,drape} from './cloth'
import {cellar,pediment,shelf} from './fittings'

const sandstone=0xcab397
const paint=0x35443e
const bronze=0x987040

// The cut-off corner is narrower than the ordinary window generator's
// minimum. Bring its glazing forward into a sandstone surround.
function cornerLights({stone,wood,panes}:Work,front:Front){
  const {face:f,w,base,floors,h,sash,seed}=front
  const {pos}=f
  const x=w/2,half=.598,pitch=(h-base)/floors
  for(let j=0;j<floors;j++){
    const {y,head}=lights(base,pitch,j,floors)
    const c=j<2?sandstone:0xab856d
    const l=x-half,r=x+half,n=.038
    glass(panes,sash,seed*43+j,pos(l,y,n),pos(l,head,n),pos(r,head,n),pos(r,y,n),j===0?4:-1)
    for(const s of [-1,1]){
      wood.box(sash,f,x+s*(half-.023),(y+head)/2,.063,.071,head-y,.078)
      raised(stone,c,f,x+s*(half+.063),(y+head)/2,-.014,.146,head-y+.121,.171,.02)
      if(j<2)stone.box(c,f,x+s*(half+.13),(y+head)/2,.174,.059,head-y+.172,.062)
    }
    wood.box(sash,f,x,(y+head)/2,.08,.063,head-y,.109)
    wood.box(sash,f,x,y+.657*(head-y),.093,half*2,.078,.099)
    stone.box(c,f,x,head+.062,.088,w-.212,.151,.208)
    course(stone,c,f,.069,w-.069,y,[[-.156,0],[-.117,.169],[-.076,.259],[.003,.259],[.021,.009]])
    if(j===1)pediment(stone,f,x,head+.173,.897,.344,sandstone)
    if(j===0)stone.box(c,f,x,head+.144,.144,w+.042,.093,.34)
  }
}

// Continue the cornice and two string courses across both turns.
// Leave space for the existing dated sale board on the Naboløs side.
function bands({stone}:Work,row:Front[]){
  const bend=(a:Frame,b:Frame)=>(a.dx*b.dz-a.dz*b.dx)/(1+a.dx*b.dx+a.dz*b.dz)
  for(const [i,{face:f,base,h,w,y}] of row.entries()){
    const l=i?bend(row[i-1].face,f):0
    const r=i===row.length-1?0:bend(f,row[i+1].face)
    const turn={...f,pos:(x:number,v:number,n:number)=>f.pos(x+n*(x===0?-l:x===w?r:0),v,n)}
    course(stone,0x92745b,turn,0,w,h,[[-.354,-.022],[-.298,.152],[-.183,.173],[-.142,.268]])
    course(stone,sandstone,turn,0,w,h,[[-.158,.236],[-.11,.335],[-.079,.404],[.024,.404],[.066,-.016]])
    const high=lights(base,(h-base)/4,2,4).y
    course(stone,0xb19777,turn,0,w,high,[[-.092,-.008],[-.077,.16],[.005,.161],[.013,-.012]])
    const spans=i===2?[[0,w/2-1.922],[w/2+1.922,w]]:[[0,w]]
    for(const [a,b] of spans){
      course(stone,0x92755f,turn,a,b,base+y,[[-.163,-.008],[-.136,.129],[-.062,.242]])
      course(stone,sandstone,turn,a,b,base+y,[[-.078,.213],[-.028,.268],[.067,.268],[.109,.162],[.128,-.032]])
    }
  }
}

// The three octagons are adapted from the surviving 1798 doorway on
// Gammel Strand. Keep the walk's posted notice and steps on Naboløs.
function door({stone,wood,iron,panes}:Work,{entry,face:f,seed}:Front){
  if(!entry)return
  const {x,half,width,depth,top,bottom}=entry
  const rail=top-.473,n=.081-depth
  const {pos}=f
  const span=(half-.062)*2/3
  const l=x-1.5*span,r=x+1.5*span
  glass(panes,paint,seed,pos(l,rail,n),pos(l,top,n),pos(r,top,n),pos(r,rail,n),fanlight)
  wood.box(paint,f,x,rail,n+.03,span*3,.159,.112)
  for(const s of [-1,1]){
    wood.box(paint,f,x+s*span*.5,(top+rail)/2,n+.036,.031,top-rail,.038)
    wood.box(bronze,f,x,rail+s*.063,n+.091,span*3,.017,.021)
    const u=x+s*(width-.088)
    raised(stone,sandstone,f,u,(bottom+top)/2,.119,.167,top-bottom,.07,.012)
    stone.box(0x9b8066,f,u+s*.051,(bottom+top)/2,.194,.026,top-bottom,.032)
    const a=pos(u,bottom+.967,.213),b=pos(u,1.083,.777)
    rod(iron,0x382f25,pos(u,bottom+.967,.103),a,.031)
    rod(iron,0x382f25,a,b,.032)
    iron.post(0x3e382f,f.point(u,.777),.19,1.118,.017,.023,6)
    iron.post(bronze,f.point(u,.777),1.103,1.16,.045,.026,8)
  }
  for(let i=-1;i<=1;i++){
    const u=x+i*span
    for(const s of [-1,1]){
      for(const v of [top,rail+.073]){
        rod(wood,paint,pos(u+s*.107,v,n+.04),pos(u+s*span*.5,v+(v===top?-.11:.11),n+.04),.019,4)
      }
    }
  }
  // Narrow brass kick plates are below the old latch and ring knocker.
  for(const s of [-1,1])raised(iron,bronze,f,x+s*span*.75,bottom+.118,.051-depth,span*1.31,.153,.022,.013)
}

// Folded stock is brought to the windows, with coloured ribbon lengths
// over the front rod. The placement and dyes are an interpretation.
function samples(work:Work,cloth:MarketCloth,front:Front,bay:number,ribbons:boolean){
  const {face:f,bw,base,h,floors}=front
  // Keep the near end back from the posted sheet, including the view
  // diagonally from the reader's left shoulder.
  const x=bw*(bay+.5)+(ribbons?.245:0),put=dress(f)
  const width=2*windowWidth(bw)+.214
  const sill=lights(base,(h-base)/floors,0,floors).y+.029
  const y=sill+.412
  shelf(work,f,x,sill,width,.292,paint)
  const {wood,iron}=work
  for(const s of [-1,1]){
    const u=x+s*(width*.5-.059)
    wood.box(paint,f,u,sill+.237,.237,.083,.517,.083)
    iron.post(bronze,f.point(u,.237),y+.08,y+.175,.061,.027,7)
    rod(iron,0x504231,f.pos(u,y,.009),f.pos(u,y,.316),.022)
  }
  rod(wood,0x795133,f.pos(x-width*.5,y,.281),f.pos(x+width*.5,y,.281),.028,8)
  if(ribbons){
    put('bolts',x+.388,sill,.147,.024,[1.13,1.17,.431])
    for(const [dx,w,drop,dye,trim] of [[-.561,.152,1.127,0xa13d28,0xca5144],[-.397,.127,.938,0xc38d3f,0xeab273],
      [-.216,.163,1.228,0x366257,0x538979],[.003,.204,.734,0xe6c698,0xb27636]]){
      drape(cloth,f,x+dx,y,.281,w,drop,dye,trim)
    }
  }else{
    put('rugs',x-.399,sill,.136,.041,[1.032,1.021,.878])
    put('rugs',x-.407,sill+.144,.144,-.116,.793)
    drape(cloth,f,x+.268,y,.281,.791,1.253,0xeed4a7,0x9f4338)
  }
}

export function auctionHouse(work:Work,cloth:MarketCloth,front:Front,p:P[]){
  const strand=streetSide(front,p,3),corner=streetSide(front,p,4)
  bands(work,[strand,corner,front])
  cornerLights(work,corner)
  door(work,front)
  for(const i of [1,2,3,4])cellar(work,strand,i,paint)
  cellar(work,corner,0,paint)
  openPair(work.wood,work.panes,front,2,1)
  openPair(work.wood,work.panes,strand,3,1,1.55,2.13)
  openPair(work.wood,work.panes,strand,1,2)
  const {face:f,bw,base,y}=front
  arm(work,cloth,f,bw+.091,base+y-.455,0xab3e2d,0xf5c679)
  samples(work,cloth,front,1,true)
  samples(work,cloth,front,2,false)
  arm(work,cloth,strand.face,3*strand.bw,base+y-.397,0x30516c,0xefd498)
  samples(work,cloth,strand,4,false)
  // A buyer can reach the cloth while her companion stands clear of
  // both the steps and the line of sight to the newspaper.
  const a=f.point(bw*2+.224,1.972),b=f.point(bw*2.7,.897)
  const gaze=f.point(bw*2.54,.966)
  resident(a,Math.atan2(gaze[0]-a[0],gaze[1]-a[1]),8,'browse')
  resident(b,Math.atan2(a[0]-b[0],a[1]-b[1]),5,'talk')
}
