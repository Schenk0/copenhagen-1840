import type {Front} from '../designs'
import {lights,windowWidth} from '../facade'
import {along,type Batch,type Frame} from '../geometry'
import type {Work} from '../mason'
import {course,raised,rod} from '../moulding'
import {glass} from '../windows'

export function pediment(b:Batch,f:Frame,x:number,y:number,half:number,rise:number,c:number){
  const {pos}=f
  const l=x-half,r=x+half
  // Keep the tympanum just forward of the projecting string course.
  b.tri(0x88735d,pos(l,y,.251),pos(x,y+rise,.251),pos(r,y,.251))
  course(b,c,f,l-.042,r+.042,y,[[-.146,-.01],[-.146,.174],[-.069,.287],[-.025,.314],[.024,.314],[.024,-.016]])
  for(const s of [-1,1]){
    const side={...f,pos:(u:number,h:number,n:number)=>pos(x+s*u,h+rise*(1-u/half),n)}
    course(b,c,side,0,half+.037,y,[[-.023,-.01],[-.023,.282],[.028,.336],[.074,.411],[.127,.411],[.154,-.018]])
    b.box(c,f,x+s*(half-.142),y-.156,.106,.161,.218,.193)
  }
}

// Several of the cellars facing the water have tall divided lights in
// Neubourg's view. The wooden frame stands proud of the stone foundation.
export function cellar(work:Work,front:Front,bay:number,c:number){
  const {face:f,seed,bw,base,key}=front
  const {wood,stone,panes}=work
  const {pos}=f
  const x=bw*(bay+.5),half=windowWidth(bw)
  const bottom=.143,top=base-.115,mid=(top+bottom)/2
  const l=x-half,r=x+half
  glass(panes,c,seed*43+bay,pos(l,bottom,.122),pos(l,top,.122),pos(r,top,.122),pos(r,bottom,.122),5)
  for(const s of [-1,1]){
    wood.box(c,f,x+s*half,mid,.096,.083,top-bottom+.068,.208)
    wood.box(c,f,x,s<0?bottom:top,.1,half*2,.081,.208)
  }
  wood.box(c,f,x,mid,.154,.064,top-bottom,.074)
  wood.box(c,f,x,mid+(top-bottom)*.16,.159,half*2,.052,.082)
  stone.box(0x837362,f,x,.074,.112,half*2+.21,.124,.248)
  if(key==='Strand:4'){
    // Narrow leaves folded back on the masonry between cellar lights.
    // Their pale backs show above the darker, wet ends of the boards.
    const width=bw*.5-half-.069
    for(const s of [-1,1]){
      const u=x+s*(half+.048+width*.5)
      const paint=bay===1?0xb7ae92:0xc2b99f
      wood.box(0x615645,f,u,mid,.055,width,top-bottom,.121)
      for(const k of [-1,1])wood.box(paint,f,u+k*.25*width,mid,.129,width*.5-.009,top-bottom-.018,.041)
      for(const k of [-1,1])work.iron.box(0x554937,f,u-s*.033,mid+.34*k,.157,width-.031,.043,.027)
    }
  }
  if(key==='Strand:7'){
    // A timber lining and raked drip board shelter the sash. Bring the
    // lower guard rails out clear of the glass, within the stone sill.
    course(wood,0x353c32,f,l-.08,r+.08,top,[[.037,.028],[.069,.114],[.012,.283],[-.039,.278],[-.009,.143]])
    for(const u of [l-.023,r+.023])wood.box(0x3f4339,f,u,mid,.208,.073,top-bottom+.049,.055)
    for(const t of [.217,.427]){
      rod(work.iron,0x473d31,f.pos(l,bottom+t,.221),f.pos(r,bottom+t,.221),.018,5)
    }
  }
}

// One folded leaf on its own pintle. Adjacent leaves can be pulled to
// different angles to control the light across a pair of rooms.
export function shutter(work:Work,front:Front,bay:number,s:number,angle:number,c:number){
  const {bw,face,base,h,floors}=front
  const {wood,iron}=work
  const {y,head}=lights(base,(h-base)/floors,0,floors)
  const half=windowWidth(bw),x=(bay+.5)*bw+s*(half+.036)
  const f=along(face.point(x,.131),face.point(x+s*Math.cos(angle),.131+Math.sin(angle)))
  const height=head-y-.043,mid=(head+y)/2,width=half-.028
  wood.box(c,f,width/2,mid,0,width,height,.077)
  const side=Math.sign(s*Math.cos(angle))
  for(const v of [-1,1]){
    raised(wood,c,{...f,pos:(u,t,n)=>f.pos(u,t,side*n)},width/2,mid+height*v*.226,.036,width-.137,height*.404,.029,.017)
    const level=mid+height*v*.374
    iron.box(0x302a23,f,width*.312,level,side*.075,width*.694,.042,.016)
    iron.post(0x443d32,face.point(x,.138),level-.094,level+.095,.034,.029,5)
    rod(iron,0x443d32,face.pos(x,level,.014),face.pos(x,level,.14),.026,4)
  }
}

// A stout board on two triangular knees. It never needs a leg on the walk.
export function shelf({wood,iron}:Work,f:Frame,x:number,y:number,width:number,depth:number,colour:number){
  wood.box(colour,f,x,y-.041,depth*.5,width,.082,depth)
  wood.box(0x9a7045,f,x,y-.027,depth,width+.013,.044,.036)
  for(const s of [-1,1]){
    const u=x+s*(width*.5-.158)
    wood.box(colour,f,u,y-.22,.064,.109,.412,.121)
    rod(wood,colour,f.pos(u,y-.397,.077),f.pos(u,y-.073,depth-.037),.059,4)
    iron.box(0x4c3a2c,f,u,y-.123,depth*.5,.087,.058,depth-.023)
  }
}
