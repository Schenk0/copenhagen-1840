import {BufferGeometry,CatmullRomCurve3,Color,DoubleSide,Float32BufferAttribute,Mesh,MeshStandardMaterial,Vector3} from 'three'
import type {V} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import type {YardWork} from '../wing'
import {axis,entry} from './plan'

const {PI,sin,cos,hypot}=Math
const gold=0xf5bd55,honey=0xba762e,edge=0xffdb7d,bronze=0x5d4931
const plinth=4.194,reach=.816
const {x}=entry

// The shop sign shows a bird at rest, in profile towards Kongens Nytorv.
// Work in the plane of the street, then wrap both wings around the body.
export function swan({body,trim}:YardWork){
  const vertices:number[]=[],colours:number[]=[],triangles:number[]=[]
  const dye=new Color()
  function rings(c:number,rows:number,cols:number,at:(t:number,a:number)=>V){
    const base=vertices.length/3
    dye.setHex(c)
    for(let i=0;i<=rows;i++)for(let j=0;j<cols;j++){
      const [u,h,n]=at(i/rows,j*PI*2/cols)
      vertices.push(...axis.pos(x+u,plinth+h,reach+n))
      colours.push(dye.r,dye.g,dye.b)
      if(!i)continue
      const m=base+i*cols+j,k=base+i*cols+(j+1)%cols
      triangles.push(m-cols,m,k,k,k-cols,m-cols)
    }
  }

  // The head and neck share one continuous section. A third control
  // coordinate is the changing radius from breast to throat to cheek.
  const neck=new CatmullRomCurve3([
    [-.334,.222,.223],[-.486,.281,.158],[-.547,.401,.117],[-.528,.562,.086],
    [-.39,.796,.07],[-.344,.972,.068],[-.376,1.121,.072],[-.492,1.219,.087],
    [-.599,1.232,.105],[-.696,1.209,.09],[-.763,1.176,.021]
  ].map(([x,y,r])=>new Vector3(x,y,r)),false,'catmullrom')
  rings(gold,36,14,(t,a)=>{
    const {x,y,z:r}=neck.getPoint(t)
    const v=neck.getTangent(t)
    const k=sin(a)*r/hypot(v.x,v.y)
    return [x-v.y*k,y+v.x*k,cos(a)*r*.9]
  })
  rings(gold,20,20,(t,a)=>{
    const radius=sin(PI*t)**.562
    return [.066-.679*cos(PI*t),.241+.242*radius*sin(a)+.11*t**5,.343*radius*cos(a)]
  })
  for(const s of sides){
    // Chased ridges follow the curved surface all the way to the
    // wingtip. Each feather dies away into the gold at both ends.
    function wing(t:number,a:number,relief=0):V{
      const r=sin(PI*t)**.62
      return [-.448+1.252*t,.237+.172*t+.131*t**3+(.188*r+relief)*sin(a),
        s*(.294-.152*t+(.167*r+relief)*cos(a))]
    }
    rings(0xd9983c,16,16,wing)
    for(let i=0;i<6;i++)rings(i%2?0xf5bd5a:0xf9cd73,12,7,(t,a)=>{
      const r=sin(PI*t)**.58
      const position=.071+.024*i+(.659+.019*i)*t
      const angle=(i-2.5)*.331+.241*r+.182*sin(a)*r
      return wing(position,angle,(.009+.022*cos(a))*r)
    })
    rings(0x3c2718,6,8,(t,a)=>[-.655+.021*sin(PI*t)*sin(a),1.237+.021*cos(PI*t),s*(.085+.015*sin(PI*t)*cos(a))])
  }
  rings(honey,9,10,(t,a)=>{
    const r=.041*(1-t*t)+.002
    return [-.684-.205*t,1.188-.071*t+.009*sin(t*PI)+r*sin(a),r*cos(a)*1.21]
  })
  rings(edge,9,10,(t,a)=>[.367+t*.517,.297+.079*t+.067*t*t+.124*sin(t*PI)*sin(a),.201*sin(t*PI)*cos(a)])

  const geometry=new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(vertices,3))
  geometry.setAttribute('color',new Float32BufferAttribute(colours,3))
  geometry.setIndex(triangles)
  geometry.computeVertexNormals()
  const sign=new Mesh(geometry,new MeshStandardMaterial({
    vertexColors:true,side:DoubleSide,metalness:.63,roughness:.348
  }))
  sign.name='Den gyldne Svane'
  sign.castShadow=sign.receiveShadow=true
  body.group.add(sign)

  // A lead-lined shelf carries the bird out beyond the lamps. Carved
  // consoles under its lip cast a second shadow on the shop inscription.
  const cap=0x304139
  body.wood.box(cap,axis,x,plinth-.084,.617,2.053,.168,1.134)
  course(trim.iron,bronze,axis,x-1.071,x+1.071,plinth,[
    [-.14,1.159],[-.112,1.221],[-.091,1.211],[-.084,1.241],[-.052,1.241],[-.005,1.205],[.006,1.117]
  ])
  rod(trim.iron,gold,axis.pos(x-1.036,plinth-.056,1.246),axis.pos(x+1.036,plinth-.056,1.246),.016,7)
  body.iron.box(0xac813f,axis,x,plinth+.004,reach,1.614,.028,.611)
  for(const s of sides){
    const u=x+s*.837
    const arc=(i:number,d:number)=>{
      const a=i/13*PI*.5
      return axis.pos(u,plinth-.548+(.325+d)*sin(a),.883-(.724+d)*cos(a))
    }
    for(let i=0;i<13;i++){
      rod(body.iron,bronze,arc(i,0),arc(i+1,0),.043,7)
      rod(trim.iron,honey,arc(i,.033),arc(i+1,.033),.015,6)
    }
    rod(body.iron,bronze,axis.pos(u,plinth-.177,.093),axis.pos(u,plinth-.177,1.041),.073,8)
  }
}
