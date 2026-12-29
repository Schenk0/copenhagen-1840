import {along,dist,type P} from './geometry'
import {lights,windowWidth} from './facade'
import {Work} from './mason'
import {course,raised,rod} from './moulding'
import type {Shop} from './shopfront'

// Both door leaves fold inward against the reveals. A double-sided
// raised panel is visible from the street as well as over the counter.
function doors(body:Work,{f,entry}:Shop,paint:number){
  const {x,half,bottom,top,rise,depth,single}=entry
  const head=top-rise-.091,height=head-bottom
  const width=(2*half-.146)/(single?1:2)
  const {wood,iron}=body
  for(const s of single?[-1]:[-1,1]){
    const hinge=x+s*(half-.084)
    const edge=along(f.point(hinge,-depth-.067),f.point(hinge+s*.042,-depth-1))
    wood.box(paint,edge,width/2,bottom+height/2,0,width,height-.021,.053)
    for(const n of [-1,1]){
      const face=n===1?edge:along(edge.point(width,0),edge.point(0,0))
      for(const [a,b] of [[.105,.384],[.441,.927]]){
        const y=bottom+height*(a+b)/2,w=width-.149,h=height*(b-a)
        raised(wood,0x483a29,face,width/2,y,.026,w,h,.018,.009)
        raised(wood,paint,face,width/2,y,.043,w-.043,h-.043,.026,.02)
      }
    }
    const latch=width-.092
    iron.box(0x563916,edge,latch,bottom+.981,0,.06,.148,.115)
    rod(iron,0xa06e28,edge.pos(latch,bottom+1,.102),edge.pos(latch,bottom+1,-.102),.018)
    for(const t of [-1,1]){
      rod(iron,0xc2913c,edge.pos(latch,bottom+1,.097*t),edge.pos(latch-.126,bottom+1,.097*t),.021,8)
      rod(iron,0x3c3028,edge.pos(.008,bottom+height*.5+t*.984-.076,0),edge.pos(.008,bottom+height*.5+t*.984+.076,0),.041)
    }
  }
  wood.box(paint,f,x,head+.046,-depth-.016,half*2,.087,.138)
}

export function storefront(body:Work,site:Shop,paint:number,sash:number,projected:number[]){
  const {w,f,bay,bays,entry,base,pitch,ceiling,floor,pt}=site
  const {wood}=body,plaster=body.get('whitewash'),glass=body.get('crownGlass')
  const {y:regular,head}=lights(base,pitch,0,3)
  const half=windowWidth(bay)
  const wall=(l:number,r:number,a:number,b:number)=>{
    if(r>l&&b>a)plaster.box(0xffefd5,f,(l+r)/2,(a+b)/2,-.188,r-l,b-a,.318)
  }
  const pane=(l:P,r:P,colour:number,cols:number,rows:number,y=regular,high=head)=>{
    const plane=along(l,r),len=dist(l,r),p=plane.pos
    glass.quad(0xdce9dd,p(0,y,0),p(0,high,0),p(len,high,0),p(len,y,0),cols,rows)
    if(cols>1)for(let i=1;i<cols;i++){
      const centre=i*2===cols
      wood.box(colour,plane,len*i/cols,(high+y)/2,0,centre?.057:.021,high-y,centre?.072:.044)
    }
    for(let i=1;i<rows;i++){
      const main=rows===6&&i===rows-2
      wood.box(colour,plane,len/2,y+(high-y)*i/rows,0,len,main?.059:.026,main?.079:.041)
    }
  }
  let left=0
  for(let i=0;i<bays;i++){
    const u=(i+.5)*bay
    if(Math.abs(entry.x-u)<entry.width){
      const l=u-entry.half,r=u+entry.half
      wall(left,l,floor,ceiling)
      wall(l,r,entry.top-entry.rise,ceiling)
      left=r
      continue
    }
    const l=u-half,r=u+half
    const light=entry.workLight,work=light?.bay===i
    const y=work?light.sill:regular
    wall(left,l,floor,ceiling)
    wall(l,r,floor,y)
    wall(l,r,head,ceiling)
    left=r
    const box=projected.includes(i)
    if(work){
      // The lower casements swing wide of the bench. Only the fixed
      // panes over the transom still separate the room from the street.
      const rail=y+(head-y)*.659
      pane(pt(l,-.148),pt(r,-.148),sash,4,2,rail)
      wood.box(sash,f,u,rail,-.103,2*half,.082,.176)
      const low=y+.053,high=rail-.071,width=half-.066
      for(const s of [-1,1]){
        const hinge=u+s*(half-.051),angle=2.536+s*.117
        const a=pt(hinge,.056),b=pt(hinge-s*width*Math.cos(angle),.056+width*Math.sin(angle))
        const leaf=along(a,b)
        pane(a,b,sash,2,4,low,high)
        for(const x of [0,width])wood.box(sash,leaf,x,(low+high)/2,0,.053,high-low+.048,.061)
        for(const v of [low,high])wood.box(sash,leaf,width/2,v,0,width,.062,.059)
        for(const v of [low+.092,high-.225])body.iron.post(0x58432f,a,v,v+.13,.018)
        rod(body.iron,0x554634,f.pos(hinge-s*.06,y+.024,.109),leaf.pos(width*.72,low,-.02*s),.012,5)
      }
    }else if(box){
      const a=pt(l+.17,.316),b=pt(r-.17,.316)
      pane(pt(l,0),a,paint,1,6)
      pane(a,b,paint,4,6)
      pane(b,pt(r,0),paint,1,6)
    }else{
      pane(pt(l,-.148),pt(r,-.148),sash,4,6)
    }
    for(const s of [-1,1]){
      wood.box(box?paint:sash,f,u+s*(half-.027),(y+head)/2,-.135,.069,head-y,.301)
      wood.box(sash,f,u+s*(half+.024),(y+head)/2,-.354,.118,head-y+.135,.064)
    }
    wood.box(sash,f,u,head+.014,-.244,half*2+.181,.083,.301)
    wood.box(box?paint:sash,f,u,y-.037,-.277,half*2+.263,.087,.447)
  }
  wall(left,w,floor,ceiling)
  body.stone.box(0xc5ac86,f,entry.x,floor-.053,-.274,2*entry.half,.099,.36)
  doors(body,site,paint)
  return regular
}

export function room(body:Work,site:Shop,wall:number,floorColour:number,setback=0){
  const {f,w,depth,thickness:d,ceiling,floor}=site,p=f.pos
  const plaster=body.get('whitewash')
  const h=ceiling-floor
  for(const s of [-1,1]){
    plaster.box(wall,f,w/2+(w-d)*s/2,floor+h/2,-(depth+setback)/2,d,h+.06,depth-setback)
  }
  plaster.box(wall,f,w/2,floor+h/2,-depth-.084,w,h+.07,.175)
  plaster.box(0xf5ecd1,f,w/2,ceiling+.065,-depth/2,w,.13,depth)
  body.get('floorboards').quad(floorColour,p(.051,floor,-depth),p(.051,floor,-.222),
    p(w-.051,floor,-.222),p(w-.051,floor,-depth),w*.43,depth*.416)
}

export function panelling(body:Work,l:P,r:P,y:number,height:number,colour:number,trim:number){
  const w=dist(l,r),f=along(l,r),wood=body.wood
  const bays=Math.ceil(w/.663)
  wood.box(colour,f,w/2,y+height/2,.016,w,height,.062)
  for(let i=0;i<bays;i++){
    raised(wood,trim,f,w*(i+.5)/bays,y+height/2,.045,w/bays-.065,height-.178,.021,.014)
    raised(wood,colour,f,w*(i+.5)/bays,y+height/2,.063,w/bays-.102,height-.22,.016,.013)
  }
  wood.box(trim,f,w/2,y+.061,.063,w,.122,.079)
  course(wood,trim,f,0,w,y+height,[
    [-.065,.047],[-.053,.081],[-.036,.084],[-.023,.095],[-.02,.113],[.014,.113],[.014,-.012]])
}
