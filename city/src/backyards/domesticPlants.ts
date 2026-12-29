import {BufferGeometry,Float32BufferAttribute} from 'three'
import {random,type Frame,type P,type V} from '../geometry'
import type {Work} from '../mason'
import {rod} from '../moulding'
import {rectangle} from '../placement'
import {foliage,Row} from '../rosenborg/plants'
import {local} from '../rosenborg/walks'
import {groundContact} from '../traffic'
import {prop} from '../world'
import spray from '../../assets/trees/spray.webp'

const {sin,cos,PI}=Math
const sides=[-1,1]
const evergreen=0x516853,hazel=0x997851,oak=0x745338
const cabbages=[0xbfd6a4,0xb7d4be,0xe3e6ba,0xb1c68b]
const flowers=[0xc8584d,0xe8c5a5,0xa64039,0xc06973,0xdeac56,0xefdec2]
const foliageByTile=new WeakMap<Work,Parameters<Row['add']>[]>()

// One six-triangle plant for the whole quarter. Three leaves from
// different quadrants of the local spray atlas make a spreading clump.
// Bias the normals upwards for soft sky light between the stalks.
// The trees share this texture. Count V from the top of the image
// here so building a courtyard never flips the other plants.
function cluster(){
  const points:number[]=[],normals:number[]=[],uv:number[]=[],indices:number[]=[]
  for(let i=0;i<3;i++){
    const q=i*2*PI/3,u=i===1?.5:0,v=i===2?.5:0
    for(const [a,b] of [[-1,0],[1,0],[-1,1],[1,1]]){
      const x=a*(.317+b*.096),z=b*.411-.098
      points.push(x*cos(q)-z*sin(q),b*(.91-.103*i)-.074,x*sin(q)+z*cos(q))
      normals.push(-.594*sin(q),.803,.594*cos(q))
      uv.push(u+(a>0?.497:.003),1-v-(b?.497:.003))
    }
    const l=4*i
    indices.push(l,l+1,l+3,l,l+3,l+2)
  }
  const geo=new BufferGeometry()
  geo.setAttribute('position',new Float32BufferAttribute(points,3))
  geo.setAttribute('normal',new Float32BufferAttribute(normals,3))
  geo.setAttribute('uv',new Float32BufferAttribute(uv,2))
  geo.setIndex(indices)
  return geo
}

const cuttings=cluster()
let verdure:ReturnType<typeof foliage>|undefined
export function finishDomestic(work:Work){
  const plants=foliageByTile.get(work)
  if(!plants?.length)return
  const row=new Row(work.group,'Køkkenurter',cuttings,verdure??=foliage(spray,.334),plants.length)
  for(const cutting of plants)row.add(...cutting)
  row.upload()
  foliageByTile.delete(work)
}

export function leafy(work:Work,f:Frame,u:number,n:number,y:number,d:number,h:number,tone=0xd4e1ae){
  const clumps=foliageByTile.get(work)??[]
  const at=f.point(u,n)
  clumps.push([...local(at),at[0]*2.476+at[1],d,h,tone,1.181,y])
  foliageByTile.set(work,clumps)
}

// A short cup, light-facing petals and a warm centre. Keep the colour
// in the flower heads, with the stems disappearing into the leaf cards.
export function rose(work:Work,f:Frame,u:number,n:number,y:number,r:number,c:number){
  const b=work.get('chips'),p=f.pos
  const q=(i:number)=>p(u+r*cos(i*PI*.5),y+r*(i%2?.33:.64),n+r*sin(i*PI*.5))
  for(let i=0;i<4;i++)b.tri(c,p(u,y-r*.44,n),q(i),q(i+1))
  b.tri(0xe9b35e,p(u-.37*r,y,n),p(u+.39*r,y+.066*r,n-.177*r),p(u,y,n+.351*r))
}

export function occupy(f:Frame,x:number,n:number,width:number,depth:number,contact=.49){
  prop(rectangle(f,x,n,width,depth))
  groundContact(f.point(x,n),Math.atan2(f.dz,f.dx),width,depth,contact)
}

type Bed={work:Work;f:Frame;r:()=>number;span:number;depth:number;centre:number;paint:number;flower:number}

function box(g:Bed,x:number,n:number,w:number,d:number,high=.181){
  const {work,f,paint}=g,p=f.pos
  const x1=x-w/2,x2=x+w/2,n1=n-d/2,n2=n+d/2,soil=high-.053
  work.stone.quad(0x584337,p(x1,soil,n1),p(x1,soil,n2),p(x2,soil,n2),p(x2,soil,n1),w,d)
  const corners:P[]=[[x1,n1],[x1,n2],[x2,n2],[x2,n1]]
  for(let i=0;i<4;i++){
    const [a,b]=corners[i],[u,v]=corners[(i+1)%4]
    const du=Math.sign(v-b)*.047,dv=Math.sign(a-u)*.047
    const l=p(a,b===n1?high+.014:high,b),t=p(u,v===n1?high+.014:high,v)
    const inner=p(a+du,high,b+dv),end=p(u+du,high,v+dv)
    work.wood.quad(i%2?paint:oak,p(a,-.009,b),l,t,p(u,-.009,v))
    work.wood.quad(hazel,l,inner,end,t)
    work.wood.quad(oak,inner,p(a+du,soil,b+dv),p(u+du,soil,v+dv),end)
  }
  occupy(f,x,n,w,d,.38)
  return soil
}

function vegetables(g:Bed,long:boolean){
  const {work,f,r,span,depth,centre}=g
  const w=(span-1.719)*.5,d=depth-.528
  const mint=cabbages[Math.floor(r()*4)]
  const colour=long?0xb7be82:mint
  for(const s of sides){
    const x=centre+s*(.672+w/2),n=-depth/2
    const y=box(g,x,n,w,d)
    const cols=w>2.116?3:2,rows=Math.floor(d/.721)+1
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      if(r()<.059)continue
      const u=x+w*((i+.5)/cols-.5)+.058*(r()-.5)
      const v=n+d*((j+.5)/rows-.5)+.051*(r()-.5)
      const k=.89+.355*r(),h=k*(long?.712:.427)
      leafy(work,f,u,v,y,k*.677,h,colour)
      if(long){
        for(const a of [-1,0,1]){
          const p=f.pos
          const t=v+h*(.337-r()*.7)
          work.get('chips').tri(a?0x758253:0x91a46b,
            p(u-.021,y,t),p(u+.026,y,t),p(u+.151*a,y+h*(.87+.34*r()),t+.079))
        }
      }else if(j%2===0)leafy(work,f,u+.018,v-.061,y+.015,.453*k,.483*k,0xeaf0c6)
    }
  }
}

function peas(g:Bed){
  const {work,f,r,span,depth,centre}=g,p=f.pos
  const len=span-.671,n=-depth+.883,h=1.727+.48*r()
  const y=box(g,centre,n,len,1.214)
  const count=Math.floor(len/.968)
  for(let i=0;i<=count;i++){
    const u=centre+(i/count-.5)*(len-.389)
    for(const s of sides){
      rod(work.wood,hazel,p(u,y,n+s*.517),p(u+.098,h+.164,n-s*.066),.024,4)
      for(let j=0;j<2;j++){
        const level=y+.671*j
        leafy(work,f,u+.113,n+s*(.384-.206*j),level,.716,.983,0xadc994)
      }
    }
  }
  for(const [z,d] of [[h,0],[.853,.31],[1.317,-.153]]){
    rod(work.wood,z===h?oak:hazel,p(.211,z,n+d),p(span-.211,z,n+d),z===h?.038:.011,4)
  }
  if(depth>3.74){
    const v=-.664
    box(g,centre,v,len-.467,.849)
    for(let i=0;i<8;i++)leafy(work,f,.871+(len-1.05)*i/7,v,y,.716,.314+r()*.16)
  }
}

function garland(g:Bed){
  const {work,f,r,span,depth,centre,flower}=g,p=f.pos
  const n=-depth*.673,z=1.719+.277*r()
  const radius=Math.min(1.429,centre-.873)
  const at=(s:number,k:number)=>p(centre-radius*cos(PI*k/8),z+sin(PI*k/8)*.862,n+s*.279)
  for(const s of sides){
    const x=centre+radius*s
    box(g,x,-depth/2,1.149,depth-.631)
    for(const v of sides)rod(work.wood,g.paint,p(x,.126,n+v*.279),p(x,z,n+v*.279),.049,4)
    for(let i=0;i<8;i++)rod(work.wood,g.paint,at(s,i),at(s,i+1),.044,4)
    for(let j=0;j<4;j++){
      const u=x+s*(.131*r()-.041),h=.118+j*z/4
      leafy(work,f,u,n,h,.891,.822,0xb3ce8e)
      if(j%2)rose(work,f,u,n+.34,h+.526,.137,flower)
    }
    for(let j=0;j<4;j++)leafy(work,f,x,-.613-j*(depth-1.343)/3,.136,.964,.576)
  }
  for(let i=1;i<8;i+=2){
    rod(work.wood,hazel,at(-1,i),at(1,i),.034,4)
    const x=centre-radius*cos(PI*i/8),h=z+sin(PI*i/8)*.862
    leafy(work,f,x,n,h-.413,1.246,.929,0xafba7c)
    rose(work,f,x-.146,n+.296,h+.104,.156,flower)
  }
}

function underGlass(g:Bed){
  const {work,f,span,depth,centre,paint,r}=g
  const p=f.pos,glass=work.get('crownGlass')
  const count=Math.round((span-.607)/1.202),step=(span-.61)/count
  const back=-depth+.362,reach=Math.min(2.396,depth*.534)
  const low=.537,high=1.074+.384*r(),y=box(g,centre,back+reach/2,span-.61,reach,low)
  const open=Math.floor(r()*count)
  const wood=work.wood
  wood.quad(evergreen,p(.307,low,back),p(.307,high,back),p(span-.307,high,back),p(span-.307,low,back))
  for(const x of [.307,span-.307]){
    wood.tri(paint,p(x,low,back),p(x,high,back),p(x,low,back+reach))
  }
  for(let i=0;i<count;i++){
    const x=.305+i*step
    const raised=i===open||r()<.241
    const front=raised?high+.162:low
    const n=back+(raised?Math.hypot(reach,high-low):reach)
    const colour=i%2?paint:evergreen
    glass.quad(0xbacdc1,p(x,high,back),p(x,front,n),p(x+step-.017,front,n),p(x+step-.017,high,back),3,5)
    for(const u of [x,x+step/2,x+step-.017]){
      rod(wood,colour,p(u,high,back),p(u,front,n),u===x+step/2?.017:.039,4)
    }
    for(const [h,v] of [[high,back],[front,n]]){
      rod(wood,colour,p(x,h,v),p(x+step-.017,h,v),.048,4)
    }
    if(raised)rod(wood,hazel,p(x+.077,low,back+reach),p(x+.077,front,n),.027,4)
    for(let j=0;j<3;j++){
      const k=back+reach*(j+.5)/3
      leafy(work,f,x+step*(.29+.462*(j%2)),k,y,.743,.381+.226*r())
    }
  }
}

function skeps(g:Bed){
  const {work,f,r,depth,centre,paint}=g,p=f.pos
  const n=-depth+.843,h=1.768+.113*r()
  const count=g.span>5.841?3:2,width=count*.839+.381
  const shade=work.wood
  occupy(f,centre,n,width,1.057)
  for(const s of sides){
    const u=centre+s*width*.451
    rod(shade,oak,p(u,0,n-.442),p(u,h,n-.442),.074,4)
    rod(shade,oak,p(u,0,n+.362),p(u,h-.127,n+.362),.064,4)
    rod(shade,paint,p(u,h,n-.442),p(u,h-.129,n+.642),.062,4)
    rod(shade,hazel,p(u,h-.684,n-.428),p(u,h-.121,n+.376),.04,4)
  }
  shade.box(oak,f,centre,.494,n,width,.104,1.031)
  const l=centre-width/2-.117,a=centre+width/2+.117
  shade.quad(paint,p(l,h+.109,n-.604),p(a,h+.109,n-.604),p(a,h-.103,n+.683),p(l,h-.103,n+.683))
  shade.box(paint,f,centre,h-.132,n+.68,width+.231,.104,.057)
  for(let i=0;i<count;i++){
    const x=centre+(i-(count-1)*.5)*.844,k=.851+.231*r()
    const rr=(j:number,t:number):V=>{
      const q=t*PI*.25,rad=.328*Math.sqrt(1-(j/5)**3)
      return p(x+rad*cos(q),.547+j*.157*k,n+rad*sin(q))
    }
    for(let j=0;j<5;j++)for(let t=0;t<8;t++){
      const c=j%2?0x9e7342:0xc79c5a
      if(j===4)shade.tri(c,rr(j,t),rr(j+1,t),rr(j,t+1))
      else shade.quad(c,rr(j,t),rr(j+1,t),rr(j+1,t+1),rr(j,t+1))
    }
    for(const j of [1,3]){
      const h=.547+j*.157*k,r=.329*Math.sqrt(1-(j/5)**3)
      for(let t=0;t<8;t++){
        const u=(i:number,d:number)=>p(x+r*cos(i*PI/4),h+d,n+r*sin(i*PI/4))
        shade.quad(0x87542b,u(t,-.024),u(t,.015),u(t+1,.015),u(t+1,-.024))
      }
    }
    work.get('chips').quad(0x30271b,p(x-.073,.562,n+.334),p(x+.073,.562,n+.334),
      p(x+.073,.623,n+.334),p(x-.073,.623,n+.334))
    shade.quad(hazel,p(x-.098,.565,n+.271),p(x+.098,.565,n+.271),p(x+.098,.562,n+.442),p(x-.098,.562,n+.442))
  }
  for(const s of sides){
    const x=centre+s*(width*.52+.477)
    for(let j=0;j<3;j++)leafy(work,f,x,n+.246*j,.009,.818,.633)
  }
}

function trainedFruit(g:Bed){
  const {work,f,span,depth,centre,r}=g,p=f.pos
  const n=-depth+.642,width=span-.64,h=1.971+.444*r()
  const y=box(g,centre,n,width,1.018)
  for(const s of sides){
    const x=centre+s*(width/2-.117)
    rod(work.wood,oak,p(x,y,n-.21),p(x,h+.174,n-.21),.074,5)
  }
  for(let j=0;j<3;j++){
    const height=h*(j+1)/3
    rod(work.wood,hazel,p(.343,height,n-.219),p(span-.343,height,n-.219),.03,4)
  }
  for(const s of sides){
    const x=centre+width*.243*s
    rod(work.wood,oak,p(x,y,n),p(x,h+.118,n),.049,5)
    for(let i=0;i<3;i++){
      const height=h*(i+1)/3
      for(const v of sides){
        const u=x+v*width*.201
        rod(work.wood,oak,p(x,height-.279,n),p(u,height,n-.14),.033,4)
        leafy(work,f,(x+u)*.5,n-.079,height-.34,width*.213,.776,0xd2da8e)
        leafy(work,f,u,n-.044,height-.216,.607,.631,0xc4dbaa)
      }
    }
  }
}

export function plot(work:Work,f:Frame,width:number,depth:number,kind:number,seed:number){
  const r=random(Math.imul(177481,seed+617))
  const paints=[0x747450,0x625441,0x844c35,0x476259,0x937244,0x835939]
  const g:Bed={work,f,r,span:width,depth,centre:width*.5,paint:paints[Math.floor(paints.length*r())],
    flower:flowers[Math.floor(flowers.length*r())]}
  switch(kind){
    case 0:return vegetables(g,false)
    case 1:return peas(g)
    case 2:return garland(g)
    case 3:return underGlass(g)
    case 4:return skeps(g)
    case 5:return vegetables(g,true)
    case 6:return trainedFruit(g)
  }
}
