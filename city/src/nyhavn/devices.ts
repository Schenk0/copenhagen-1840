import type {Frame} from '../geometry'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {ring} from '../timbers'
import {outline,sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {iron,sandstone} from '../holmen/stonework'

const {PI,sin,cos}=Math

// Trade marks cast in shallow relief above the entrances of the
// compass makers. The large cartouche includes the two sand glasses.
export function rose({body,trim}:YardWork,f:Frame,x:number,y:number,n:number,large=false){
  const shade=large?0xb0875a:0xbba685,bright=0xefd7a7
  const p=f.pos
  raised(body.stone,shade,f,x,y,n,large?1.293:.876,.546,.118,.049)
  raised(trim.stone,0x806344,f,x,y,n+.112,large?1.172:.752,.444,.032,.011)
  const ray=(r:number,a:number,d=.166)=>p(x+r*sin(a),y+r*cos(a),n+d)
  ring(trim.stone,bright,f,x,y,n+.164,.201,.016,0,24)
  for(let i=0;i<8;i++){
    const a=PI*i*.25,r=i%2?.129:.19,t=ray(r,a),u=ray(.01,a,.211)
    trim.stone.tri(bright,ray(.06,a-.436),t,u)
    trim.stone.tri(sandstone,ray(.06,a+.436),u,t)
  }
  if(!large)return
  outline(trim.stone,shade,f,x,y,n+.115,.694,.334,.051,26)
  for(const s of sides){
    const u=x+s*.363
    for(const z of sides){
      trim.stone.box(bright,f,u,y+z*.149,n+.176,.195,.035,.041)
      trim.stone.tri(bright,p(u-.076,y+z*.132,n+.181),p(u,y,n+.209),p(u+.076,y+z*.132,n+.181))
      trim.stone.box(shade,f,u+.097*z,y,n+.168,.021,.293,.051)
      ring(trim.stone,bright,f,x+s*.493,y+.184*z,n+.153,.054,.018)
    }
    sphere(trim.stone,shade,f,x+s*.619,y,n+.126,.091,9,.163)
  }
}

// A pair of retired gun barrels protects the shaft of the portal.
export function guards({body,trim}:YardWork,f:Frame,x:number,w:number){
  for(const s of sides){
    const u=x+s*(w*.5+.077),n=.231
    turnings(body.iron,iron,f,u,n,[
      [-.127,.178],[.081,.169],[.106,.198],[.157,.183],[.208,.166],[1.132,.108],
      [1.209,.139],[1.247,.141],[1.271,.105],[1.283,.078],[1.127,.066],[1.127,0]
    ],10)
    for(const h of [.297,.349,.943])rod(trim.iron,0x5f584d,f.pos(u,h,n),f.pos(u,h+.025,n),h>.8?.139:.165,10)
  }
}

// A small painted overdoor panel at the house known as Lammet.
export function lamb(work:YardWork,f:Frame,x:number,y:number){
  const {body,trim}=work
  raised(body.stone,0xcebb95,f,x,y,.181,1.344,.593,.082,.021)
  raised(trim.wood,0x524536,f,x,y,.251,1.224,.472,.037,.021)
  const fleece=0xefdcb1
  for(let j=0;j<4;j++)sphere(trim.stone,fleece,f,x+(j-1.5)*.064,y,.283,.114,8,.112)
  sphere(trim.stone,fleece,f,x-.211,y+.077,.312,.077,8,.089)
  for(const s of sides)for(const d of sides){
    const u=x+s*.118+d*.021
    rod(trim.stone,fleece,f.pos(u,y-.016,.341),f.pos(u+d*.037,y-.181,.338),.015)
  }
}
