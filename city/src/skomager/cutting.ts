import earcut from 'earcut'
import {along,type Batch,type P} from '../geometry'
import {sides,type Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beech,brass,cordovan,oak,steel,walnut} from '../sadel/leather'
import {skomager} from '../shopfront'
import {roll} from './hides'
import {cutting} from './plan'
import {elm} from './room'
import {shoe} from './shoes'

const {f,pt}=skomager
const {cos,sin,PI}=Math
const edge=cutting.n+cutting.depth/2,top=cutting.top
const y=top+.008,russet=0x9b4428,flesh=0xe0aa72

// The two blanks and the holes in the hide have the same silhouette.
function sole(x:number,n:number,a:number):P[]{
  const half:P[]=[[-.143,.019],[-.13,.034],[-.09,.038],[-.04,.034],[-.01,.037],
    [.031,.051],[.093,.052],[.133,.044],[.144,.031]]
  const side=(s:number)=>half.map(([u,v]):P=>[x+cos(a)*u-s*v*sin(a),n+sin(a)*u+s*v*cos(a)])
  return side(1).concat(side(-1).reverse())
}

function spread(wood:Batch){
  const outline:P[]=[[4.1,edge],[3.971,-4.951],[3.989,-5.084],[3.887,-5.19],[4.041,-5.335],
    [4.027,-5.48],[3.896,-5.692],[4.057,-5.735],[4.392,-5.624],[4.889,-5.749],
    [5.354,-5.711],[5.452,-5.672],[5.613,-5.696],[5.87,-5.481],[5.652,-5.425],
    [5.662,-5.246],[5.826,-5.045],[5.755,-4.984],[5.533,-4.956],[5.47,edge]]
  const a=sole(4.927,-5.24,-.882),b=sole(5.092,-5.12,-.882)
  const points=outline.concat(a,b)
  const ix=earcut(points.flat(),[outline.length,outline.length+a.length])
  const p=points.map(([x,n])=>f.pos(x,y,n))
  for(let i=0;i<ix.length;i+=3)wood.tri(russet,p[ix[i]],p[ix[i+1]],p[ix[i+2]])
  const rim=(ring:P[],h:number,c:number,closed=true)=>{
    for(let i=0;i<ring.length-(closed?0:1);i++){
      const [x,n]=ring[i],[u,z]=ring[(i+1)%ring.length]
      wood.quad(c,f.pos(x,h-.008,n),f.pos(x,h,n),f.pos(u,h,z),f.pos(u,h-.008,z))
    }
  }
  rim(outline,y,beech,false)
  rim(a,y,flesh)
  rim(b,y,flesh)
  for(const [x,n,angle] of [[4.221,-5.222,.822],[4.077,-5.081,.749]]){
    const blank=sole(x,n,angle)
    wood.surface(flesh,blank.map(([x,n])=>pt(x,n)),()=>y+.008)
    rim(blank,y+.008,oak)
  }
  // Crease at the overhang, then a soft roll and the irregular cut edge.
  const hang=(i:number,j:number)=>{
    const u=i/16,flute=sin(21*u)+.37*sin(32*u),v=[0,.03,.13,.43,1][j]
    const drop=.271+.184*sin(PI*u)+.072*sin(13*u+.75)+.022*sin(33*u)
    const n=edge+[0,.026,.047,.066,.073][j]+v*.047*flute
    return f.pos(4.1+1.37*u-.049*v*(u-.5),y-v*drop,n)
  }
  for(let i=0;i<16;i++)for(let j=0;j<4;j++)
    wood.quad(russet,hang(i,j),hang(i+1,j),hang(i+1,j+1),hang(i,j+1))
}

function tools({iron,wood}:Work){
  const knife=along(pt(5.417,-5.257),pt(5.659,-5.398))
  const p=(u:number,v:number,h=.014)=>knife.pos(u,y+h,v)
  iron.quad(steel,p(-.034,-.012),p(.129,-.018),p(.097,.024),p(-.034,.024))
  iron.quad(0xebe7da,p(.125,-.014),p(.138,-.019,.009),p(.096,.032,.009),p(.097,.024))
  // Oval handle with a rounded heel and a short brass ferrule.
  const profile=[[-.184,.011],[-.176,.019],[-.108,.017],[-.059,.014],[-.029,.015]]
  const rim=(i:number,j:number)=>p(profile[i][0],profile[i][1]*cos(j*PI/4),.014+.014*sin(j*PI/4))
  for(let i=0;i<8;i++){
    wood.tri(oak,p(-.184,0),rim(0,i),rim(0,i+1))
    for(let j=1;j<profile.length;j++){
      const part=j===4?iron:wood
      part.quad(j===4?brass:walnut,rim(j-1,i),rim(j,i),rim(j,i+1),rim(j-1,i+1))
    }
    iron.tri(brass,p(-.029,0),rim(4,i+1),rim(4,i))
  }
  const pivot=pt(4.382,-5.462)
  for(const s of sides){
    const a=f.pos(4.382,y+.012,-5.462),b=f.pos(4.618,y+.006,-5.463+s*.067)
    rod(iron,steel,a,b,.006)
  }
  iron.post(brass,pivot,y+.003,y+.03,.02,.018)
  wood.box(elm,f,4.918,y+.009,-5.574,.628,.016,.041)
  for(let i=1;i<16;i++)
    wood.box(oak,f,4.604+.03925*i,y+.018,-5.564,.003,.003,i%4?.012:.024)
}

export function cuttingTable(b:Work){
  spread(b.wood)
  roll(b.wood,cordovan,f,4.916,top,-5.824,1.395,.092)
  tools(b)
  shoe(b,f,4.569,y,-5.139,'last',{turn:-1.163,colour:0xedb977})
  const put=dress(f)
  put('ledger',3.682,top,-5.472,-.13,.907)
  put('inkstand',3.69,top,-5.816,.214,.888)
  put('stationery',5.802,top,-5.764,.086)
}
