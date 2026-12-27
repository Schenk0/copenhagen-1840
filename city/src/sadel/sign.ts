import {along,type P,type V} from '../geometry'
import {sides,type Work} from '../mason'
import {rod} from '../moulding'
import {ring} from '../timbers'
import {sphere} from '../trinity/carving'
import {axis} from './plan'
import {iron,paint} from './street'

const gold=0xf5bd50,light=0xffdb79,bronze=0xad6625,rein=0x512d1b,eye=0x302119
const {sin,cos,PI}=Math

// A sign carved on both faces. Cant the bracket a little so the head
// still reads in silhouette from the steps as well as along the lane.
export function horseHead(work:Work){
  const f=along(axis.point(6.236,.081),axis.point(6.551,1.13)),base=2.482
  const at=(u:number,h:number,n:number)=>f.pos(u,base+h,n)
  const ironwork=work.iron
  work.wood.box(paint,f,.364,base-.024,0,.733,.081,.378)
  ironwork.box(gold,f,.366,base-.017,0,.742,.018,.387)
  ironwork.box(iron,axis,6.275,2.411,.063,.17,.48,.096)
  rod(ironwork,iron,at(0,-.076,0),at(.794,-.076,0),.032,8)
  const arc=(i:number)=>at(.56-.513*cos(PI*i/24),-.31+.234*sin(PI*i/24),0)
  for(let i=0;i<12;i++)rod(ironwork,iron,arc(i),arc(i+1),.024)
  ring(ironwork,iron,f,.713,base-.152,0,.077,.014,0,12)
  sphere(ironwork,gold,f,.801,base-.076,0,.044,8)

  // Sections run from the throat to the crest, then from the jaw to
  // the bridge of the nose. A proud cheek narrows into the soft muzzle.
  type Section=[x:number,y:number,u:number,v:number,r:number]
  const face:Section[]=[
    [.348,.499,.464,.683,.072],[.42,.405,.597,.773,.123],[.53,.379,.698,.742,.157],
    [.625,.395,.78,.665,.144],[.697,.391,.843,.576,.103],[.783,.323,.904,.497,.089],
    [.851,.273,.993,.427,.106],[.945,.258,1.049,.366,.091],[1.021,.285,1.055,.327,.049]
  ]
  const section=([x,y,u,v,r]:Section,t:number,k=1)=>{
    const a=.5+.5*cos(t)*k
    return at(x+(u-x)*a,y+(v-y)*a,sin(t)*r*k)
  }
  function carve(rows:Section[]){
    for(let i=0;i<16;i++){
      const a=i*PI/8,b=a+PI/8
      for(let j=1;j<rows.length;j++){
        const l=rows[j-1],r=rows[j]
        ironwork.quad(i===15||!i?light:gold,section(l,a),section(l,b),section(r,b),section(r,a))
      }
      for(const row of [rows[0],rows.at(-1)!])ironwork.tri(gold,section(row,a),section(row,b),section(row,0,0))
    }
  }
  carve([[.052,.012,.635,.012,.162],[.072,.125,.554,.125,.165],[.108,.298,.476,.298,.142],
    [.164,.435,.488,.435,.126],[.268,.575,.568,.575,.11],[.402,.682,.612,.682,.079]])
  carve(face)
  const mane:P[]=[[.064,.07],[.081,.203],[.11,.305],[.168,.449],[.25,.573],[.343,.655],[.435,.704],[.527,.723]]
  for(const s of sides){
    for(let i=1;i<mane.length;i++){
      const [x,y]=mane[i-1],[u,v]=mane[i]
      const tip=at(x-.041,y-.014,s*.067),curl=at(x+.029,y+.024,s*.116)
      const root=at(u+.081,v-.044,s*.119),crest=at(u-.022,v+.022,0)
      ironwork.quad(i%2?bronze:0xdf922e,tip,curl,root,crest)
      ironwork.tri(gold,tip,crest,at(x-.022,y+.022,0))
      ironwork.quad(light,tip,curl,root,at(x+.123,y-.044,s*.128))
      ironwork.tri(bronze,tip,at(x-.022,y+.022,0),at(x+.123,y-.044,s*.128))
    }
    const u=.541+.03*s,z=.084*s
    const tip=at(u+.038,.937+.018*s,.13*s),root=at(u,.665,.054*s)
    const left=at(u-.043,.798,z),right=at(u+.054,.804,z),ridge=at(u-.002,.797,z+.044*s)
    const inner=at(u+.009,.811,.061*s)
    for(const [a,b] of [[left,ridge],[ridge,right],[right,inner],[inner,left]]){
      ironwork.tri(gold,root,a,b)
      ironwork.tri(b===inner||a===inner?bronze:light,a,b,tip)
    }
    sphere(ironwork,bronze,f,.692,base+.618,.129*s,.038,9,.027)
    sphere(ironwork,eye,f,.697,base+.616,.151*s,.026,10,.022)
    sphere(ironwork,light,f,.708,base+.622,.174*s,.006,6)
    sphere(ironwork,eye,f,.982,base+.366,.085*s,.027,9,.019)
    rod(ironwork,bronze,at(.91,.303,.098*s),at(1.039,.306,.054*s),.007,5)
    // The cheekpiece follows the bulge of the carving into a loose bit ring.
    const path:V[]=[[.526,.744,.088],[.512,.681,.138],[.516,.542,.16],[.604,.467,.155],
      [.701,.439,.132],[.808,.382,.104],[.916,.302,.109]]
    for(let i=1;i<path.length;i++){
      const p=([x,y,n]:V)=>at(x,y,s*n)
      rod(ironwork,rein,p(path[i-1]),p(path[i]),.018,6)
    }
    for(const [x,y,n] of [path[1],path[3],path[5]])sphere(ironwork,light,f,x,base+y,(n+.021)*s,.022,8)
    ring(ironwork,bronze,f,.915,base+.248,.116*s,.061,.011,0,12)
    const line=(t:number)=>at(.867-.481*t,.213-.057*t-.075*sin(PI*t),s*(.124+.039*t))
    for(let i=0;i<8;i++)rod(ironwork,rein,line(i/8),line((i+1)/8),.01,5)
    sphere(ironwork,bronze,f,.389,base+.154,.159*s,.024,8)
  }
  for(let i=0;i<16;i++){
    const a=i*PI/8,b=a+PI/8
    const band:Section=[.802,.308,.926,.481,.096]
    ironwork.quad(rein,section(face[5],a,1.075),section(face[5],b,1.075),section(band,b,1.075),section(band,a,1.075))
    rod(ironwork,light,section(band,a,1.078),section(band,b,1.078),.005,5)
  }
}
