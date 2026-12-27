import {type Frame,type P,type V} from '../geometry'
import type {Workshop} from '../latin/craft'
import {shifted,sides} from '../mason'
import {rod} from '../moulding'
import {fanlight,glass} from '../windows'
import {axis,back,depth,east,eaves,front,half,west} from './site'

const black=0x46454a,lead=0x626461
const apron=.611,ridge=21.24
const course:P[]=[[0,0],[.57,.304],[1.197,.737],[1.98,1.399],[depth+apron,ridge-eaves]]

// A short kick at the eaves changes the pitch on all four sides. Keep
// each tile course horizontal all the way to the diagonal arrises.
function hips(w:Workshop){
  const b=w.body.roof,p=axis.pos
  const corner=(s:number,t:number,[k,h]:P)=>p(s*(half+apron-.936*k),eaves+h,t*(depth+apron-k))
  let v=0
  for(let i=1;i<course.length;i++){
    const a=course[i-1],d=course[i]
    const end=v+Math.hypot(d[0]-a[0],d[1]-a[1])/2.331
    const face=(l:V,r:V,u:V,h:V,w1:number,w2:number)=>{
      const x=w1/2.051,y=w2/2.051
      b.tri(black,l,u,r,[-x,v],[-y,end],[x,v])
      if(w2>.001)b.tri(black,r,u,h,[x,v],[-y,end],[y,end])
    }
    for(const s of sides){
      face(corner(-1,s,a),corner(1,s,a),corner(-1,s,d),corner(1,s,d),half+apron-.936*a[0],half+apron-.936*d[0])
      face(corner(s,-1,a),corner(s,1,a),corner(s,-1,d),corner(s,1,d),depth+apron-a[0],depth+apron-d[0])
      for(const t of sides)rod(w.body.iron,lead,corner(s,t,a),corner(s,t,d),.077,7)
    }
    v=end
  }
  rod(w.body.iron,lead,p(-5.256,ridge,0),p(5.256,ridge,0),.109,8)
}

function dormer({body,trim}:Workshop,f:Frame,low:number,width:number,id:number){
  const p=f.pos,h=low+width*1.41,top=h+width*.668,length=width*2.52
  const c=0x5c5952
  body.wood.box(c,f,0,(low+h)*.5,-.057,2*width,h-low,.127)
  glass(body.panes,c,id,p(-width*.823,low+.091,.012),p(-width*.823,h-.076,.012),
    p(width*.823,h-.076,.012),p(width*.823,low+.091,.012),fanlight)
  for(const s of sides){
    body.wood.tri(c,p(s*width,low,0),p(s*width,h,0),p(s*width,h,-length))
    body.wood.tri(c,p(s*width,h,-length),p(s*width,low,-length),p(s*width,low,0))
    const e=s*(width+.107)
    body.roof.quad(black,p(e,h,.121),p(0,top,.121),p(0,top,-length),p(e,h,-length),.451,length*.462)
    trim.wood.box(lead,f,s*width*.907,(h+low)*.5,.037,width*.155,h-low,.071)
    rod(trim.iron,lead,p(e,h,.116),p(0,top,.116),.054,5)
  }
  body.wood.tri(c,p(-width,h,0),p(0,top,0),p(width,h,0))
  trim.wood.box(lead,f,0,(h+low)*.5,.04,.063,h-low,.064)
  trim.iron.box(lead,f,0,low+.048,.002,2*width+.093,.087,.247)
  trim.wood.box(lead,f,0,h-.039,.041,2*width+.119,.088,.116)
}

export function roof(w:Workshop){
  hips(w)
  const p=axis.pos
  for(const s of sides){
    // Wide flashing behind the shallow pediment. Its inner edge dies
    // into the roof well before the lower pair of lights.
    w.body.get('sheet').quad(lead,p(s*3.526,12.554,8.868),p(0,14.357,8.868),
      p(0,14.357,5.793),p(s*3.526,12.554,5.793),3.6,3.8)
    for(const face of [front,back]){
      dormer(w,shifted(face,half+s*5.878,apron-2.013),13.808,.694,305+s)
      dormer(w,shifted(face,half+s*2.621,apron-4.835),16.939,.442,319+s)
    }
    dormer(w,shifted(s>0?east:west,depth,apron-1.859),13.836,.636,327+s)
  }
}
