import { type Frame,type Batch,frame,type P } from './geometry'
import { Work,wall,sides } from './mason'
import { rod,raised,course } from './moulding'
import { dress } from './models'

export const darkOak=0x5d402c, teak=0x886343, putty=0xc6b399, ivory=0xdccfb8
export const skirting=0x615644
const brass=0xb88b41
export const reverse=(f:Frame)=>frame([f.x,f.z],-f.dx,-f.dz)
export const architrave:P[]=[
  [-.256,-.026],[-.256,.014],[-.212,.032],[-.199,.036],[-.197,.062],[-.167,.061],
  [-.146,.089],[-.094,.121],[-.089,.154],[-.071,.159],[-.04,.17],[-.026,.196],[.03,.203]
]

export function panel(wood:Batch,f:Frame,x:number,y:number,n:number,w:number,h:number,c:number,field=c){
  raised(wood,c,f,x,y,n,w,h,.033,.014)
  raised(wood,0x443626,f,x,y,n+.031,w-.061,h-.061,.008,.004)
  raised(wood,field,f,x,y,n+.035,w-.081,h-.081,.024,.021)
}

export function cabinet(b:Work,trim:Work,f:Frame,x:number,y:number,width:number,h:number,c:number,field=c){
  b.wood.box(c,f,x,y+h*.5,0,width,h,.083)
  const panels=width>1.169?2:1
  for(let i=0;i<panels;i++){
    const u=x+width*((i+.5)/panels-.5)
    for(const [a,d] of [[.205,.287],[.471,.113],[.747,.348]]){
      panel(trim.wood,f,u,y+a*h,.039,width/panels-.165,d*h,c,field)
    }
    const sign=i===0?-1:1
    for(const v of [.153,.853]){
      const p=f.point(u+sign*(width/panels*.5-.004),.063)
      trim.iron.post(brass,p,y+v*h-.063,y+v*h+.063,.017)
    }
  }
  if(panels>1)b.wood.box(c,f,x,y+h*.5,.044,.058,h,.053)
  const tx=x+(panels===2?.067:width*.364)
  dress(f)('latch',tx,y+1.062,.056)
}

export function casing(main:Work,fine:Work,f:Frame,x:number,y:number,width:number,h:number,c=putty){
  const half=width*.5
  const head=y+h
  for(const s of sides){
    const u=x+s*(half+.071)
    main.wood.box(c,f,u,(y+head)/2,.041,.158,h+.026,.103)
    main.wood.box(c,f,u,y+.123,.054,.208,.252,.132)
    for(const v of [-.055,.019,.058])fine.wood.box(c,f,u+s*v,(y+head)/2,.104,.017,h+.019,.026)
  }
  main.wood.box(c,f,x,head+.095,.041,width+.31,.184,.131)
  course(fine.wood,c,f,x-half-.237,x+half+.237,head+.281,architrave)
}

// Painted boarding returning around the wall base and a rounded chair rail.
export function dado(b:Work,t:Work,f:Frame,l:number,r:number,y:number,h:number,c:number,frames=true){
  if(r<=l)return
  const w=r-l,m=(r+l)/2
  wall(b.wood,c,f,l,r,y,y+h,.024)
  b.wood.box(skirting,f,m,y+.077,.039,w,.156,.085)
  b.wood.box(c,f,m,y+h-.022,.049,w,.084,.093)
  course(t.wood,c,f,l,r,y+h, [[-.059,.011],[-.059,.092],[-.027,.121],[-.008,.124],[.019,.096],[.021,.001]])
  if(frames&&h>.521){
    const count=Math.max(1,Math.round(w/.941))
    for(let i=0;i<count;i++){
      raised(t.wood,c,f,l+w*(i+.5)/count,y+h*.5+.039,.022,w/count-.113,h-.317,.036,.023)
    }
  }
}

export function balusters(main:Work,t:Work,f:Frame,w:number,y0:number,y1:number,h:number){
  const rods=Math.max(2,Math.round(w/.173)),n=0
  for(let i=0;i<=rods;i++){
    const u=i*w/rods
    const base=y0+(y1-y0)*i/rods
    const p=f.point(u,n)
    const post=i===0||i===rods
    if(post){
      main.wood.box(darkOak,f,u,base+h/2-.066,n,.123,h+.196,.123)
      main.wood.box(teak,f,u,base+h+.033,n,.153,.059,.153)
      t.wood.post(teak,p,base+h+.062,base+h+.136,.034,.078,9)
      t.wood.post(teak,p,base+h+.136,base+h+.182,.079,.049,9)
    }else{
      main.iron.post(0x413734,p,base-.091,base+h,.015,.015,5)
      t.iron.post(brass,p,base+h*.403,base+h*.46,.029,.024,7)
      t.iron.post(brass,p,base+h*.46,base+h*.497,.025,.018,7)
    }
  }
  rod(main.wood,darkOak,f.pos(0,y0+h,n),f.pos(w,y1+h,n),.052,10)
  rod(t.iron,0x393631,f.pos(0,y0+.061,n),f.pos(w,y1+.061,n),.018)
}
