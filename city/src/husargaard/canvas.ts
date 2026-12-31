import {hens} from '../backyards/domesticMotion'
import {leafy,occupy,rose} from '../backyards/domesticPlants'
import {barrow} from '../carts'
import {turn} from '../faelled/site'
import {marketCart} from '../farm'
import type {Frame} from '../geometry'
import {stores as road} from '../groennelade/site'
import {onDuty} from '../holmen/yard/exterior'
import type {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {ash,hemp,walnut} from '../nyboder/rock'
import {rows} from '../nyboder/site'
import {stand} from '../placement'
import {drying} from '../raeve77/drying'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {reel} from './site'

const {sin,cos,PI}=Math

// Lengths of flax and hemp duck laid over one high spar. The folded
// returns are caught behind the rail. The free ends billow independently.
function lengths({body,trim}:YardWork,cloth:MarketCloth){
  const f=turn(reel,3.389,2.681,-.091),p=f.pos
  occupy(f,0,0,6.864,.472)
  for(const s of sides){
    const x=s*3.35
    body.wood.box(walnut,f,x,.088,0,.203,.174,1.784)
    occupy(f,x,0,.205,1.772)
    rod(body.wood,walnut,p(x,.086,0),p(x,3.349,0),.072,8)
    for(const n of sides)beam(body.wood,0x765034,p(x,.139,n*.806),p(x,1.428,0),.078,.066)
    for(let i=0;i<5;i++)trim.wood.post(0xaa8154,f.point(x,0),3.044+.022*i,3.066+.022*i,.086,.084)
  }
  rod(body.wood,ash,p(-3.55,3.081,0),p(3.55,3.081,0),.068,9)
  for(const [x,width,length,field] of [[-2.37,1.571,2.37,0xf1dfb8],[-1.001,1.029,1.61,0xbb976a],
    [.449,1.507,2.631,0xe5ca9f],[2.139,1.604,2.331,0xece7cc]]){
    const style={field,trim:0x635444,braid:0}
    const fold=(u:number,v:number)=>.081*sin(19*u+2*v+x)+.034*sin(37*u-4*v)+.197*sin(PI*u)
    cloth.patch(26,18,width,style,(u,v)=>{
      const free=v**.67
      return {p:p(x+(u-.5)*width+.132*v*sin(1.64*x),3.081-length*v+.047*free*cos(15*u+x),
        -.081-free*(.143+fold(u,v))),grain:[width*u,length*v],slack:free*.71,hem:length*(1-v)}
    })
    cloth.patch(26,6,width,style,(u,v)=>{
      const a=PI*v
      return {p:p(x+(u-.5)*width,3.081+.081*sin(a),-.081*cos(a)),grain:[width*u,-.255*v],slack:0,hem:1}
    })
    cloth.patch(26,4,width,style,(u,v)=>{
      const drop=v*(.562+.113*x+.027*cos(11*u))
      return {p:p(x+(u-.5)*width,3.081-drop,.081+fold(u,0)*v*.421),
        grain:[width*u,-.255-drop],slack:.232*v,hem:.5*(1-v)}
    })
  }
  const set=stand(f),put=dress(f)
  set('chest',1.71,-.955,1.608,1.16)
  put('rugs',1.772,.528,-.953,-.073)
  set('wicker',2.849,-1.039,.421,1.347)
  put('bundle',2.835,.373,-1.038,.392,.964)
  onDuty(f.point(2.04,-1.865),f.point(1.743,-1.119),8,'choose')
  onDuty(f.point(.582,-1.569),reel.point(0,0),6,'talk')
  onDuty(f.point(-1.162,1.213),f.point(-.255,1.307),3,'talk')
  onDuty(f.point(-.087,1.479),f.point(-1.106,1.245),4,'watch')
}

// Preserve the round profile and two lashings at a distance. A few dark
// concentric edges in the cut ends distinguish the bolts from spars.
function load({body,trim}:YardWork){
  const f=turn(road,-15.31,26.288,-.236),p=f.point
  marketCart(p(0,0),Math.atan2(f.dz,f.dx),2,'tubs')
  const roll=turn(f,0,0,PI/2)
  const put=dress(f),set=stand(f)
  for(const s of sides){
    body.wood.box(walnut,f,.834*s,1.779,0,.088,.083,1.251)
    for(const n of sides)body.wood.box(ash,f,.834*s,1.331,n*.581,.08,.898,.083)
  }
  for(const [i,n] of [-.383,.003,.389,-.186,.196,-.024].entries()){
    const y=2.011+(i<3?0:i<5?.328:.657),r=.193
    const l=1.091+.053*sin(13*i)
    const dye=[0xe1c28a,0xe8d8ae,0xc3a77d][i%3]
    const b=body.get('whitewash')
    rod(b,dye,f.pos(-l,y,n),f.pos(l,y,n),r,16)
    for(const s of sides){
      ring(body.wood,0x845d3b,roll,n,y,s*.733,r,.013)
      const end=(a:number)=>roll.pos(n+r*sin(a),y+r*cos(a),s*l)
      for(let j=0;j<16;j++)b.tri(dye,roll.pos(n,y,s*l),end(j*PI/8),end((j+s)*PI/8))
      for(const size of [.048,.092,.147])ring(trim.wood,0x9b7752,roll,n,y,s*(l+.002),size,.005)
    }
  }
  for(const s of sides)for(const d of sides){
    const at=(y:number,n:number)=>f.pos(.834*s,y,n*d)
    rod(body.wood,0x986837,at(1.711,.653),at(2.118,.559),.017)
    rod(body.wood,0x986837,at(2.118,.559),at(2.78,.154),.017)
    rod(body.wood,0x986837,at(2.78,.154),at(2.869,0),.017)
  }
  set('wicker',-2.018,-.671,.418,1.56)
  put('bundle',-2.036,.47,-.718,.388,.792)
  set('stand',-2.292,.275,.047)
  put('hawser',-2.311,.511,.27,.112,.668)
  onDuty(p(-2.082,-1.579),p(-1.977,-.712),4,'stoop')
  onDuty(p(-.484,-1.335),p(-.565,-.291),7,'tend')
  onDuty(p(4.136,-.951),p(3.743,-.34),5,'tend')
  onDuty(p(5.016,-.661),p(4.136,-.951),3,'talk')
}

// Hang hanks on the end wall, clear of the shutter.
function hanks(w:YardWork){
  const {body,trim}=w
  const row=rows[34]
  const f=turn(row.f,row.width,-row.deep/2,-PI/2),p=f.pos
  const set=stand(f),put=dress(f)
  for(const x of [-3.27,-.69]){
    rod(body.wood,walnut,p(x,0,.477),p(x,2.397,.417),.049)
    body.wood.box(ash,f,x,.078,.561,.139,.161,.866)
  }
  occupy(f,-1.941,.58,2.722,.856)
  rod(body.wood,ash,p(-3.471,2.241,.425),p(-.429,2.241,.425),.048)
  for(let i=0;i<9;i++){
    const x=-3.021+.261*i,d=.722+.161*sin(i*1.72)
    const at=(a:number)=>p(x+.094*sin(a)*cos(3*a+i),2.239+d*(cos(a)-1)+.079*cos(a),
      .439+(.094+.053*cos(i))*sin(a))
    for(let j=0;j<20;j++)rod(body.get('whitewash'),[hemp,0xd4b886,0xefe3be][i%3],
      at(j*PI/10),at((j+1)*PI/10),.046)
    for(const s of sides)rod(trim.wood,walnut,p(x-.099,2.241-d+s*.319,.295),p(x+.099,2.245-d+s*.319,.591),.012)
  }
  set('washTub',-.159,.817,.093)
  set('wicker',-2.627,1.422,-.32,1.456)
  put('bundle',-2.743,.418,1.44,.197,.91)
  onDuty(f.point(-1.238,1.472),f.point(-1.388,.54),9,'tend')
  onDuty(f.point(-2.278,2.349),f.point(-1.183,1.409),7,'talk')
  trellis(w,f,2.368)
}

function trellis({body,trim}:YardWork,f:Frame,u:number){
  const p=f.pos
  body.wood.box(0x736047,f,u,.163,.498,2.131,.317,.754)
  occupy(f,u,.48,2.113,.773)
  for(const s of sides)rod(body.wood,walnut,p(u+.747*s,.149,.241),p(u+.747*s,2.681,.214),.033)
  for(let j=0;j<7;j++){
    const h=.34+j*.351,t=u+.617*sin(2.3*j)
    trim.wood.box(ash,f,u,h,.239,1.492,.034,.051)
    leafy(body,f,t,.281,h-.103,1.035,.868)
    if(j>0)rose(trim,f,t,.58,h+.246,.066,j%2?0xa13328:0xd9b7a3)
    leafy(body,f,u-1.024+j*.315,.566,.301,.51,.71+.188*cos(j))
  }
}

// Light falls into the gap between the last two rows. The double return
// of the washing line follows the end wall and leaves the path clear.
function corner(w:YardWork,cloth:MarketCloth){
  const l=rows[14],r=rows[15]
  const a=turn(l.f,l.width,-l.deep/2,-PI/2),b=turn(r.f,0,-r.deep/2,PI/2)
  drying(w.body,cloth,{...l,f:a},0,14)
  stand(a)('washTub',-.83,2.793,.204)
  stand(a)('wicker',.174,2.764,-.27,1.366)
  dress(a)('rugs',.148,.429,2.773,.063,1.027)
  onDuty(a.point(-.526,3.751),a.point(-.727,2.792),11,'stoop')
  onDuty(a.point(1.146,3.17),a.point(-.374,3.718),19,'watch')
  trellis(w,b,-2.116)
  stand(b)('roseTray',1.936,.763,.113)
  stand(b)('daisies',2.93,.746,-.094)
  hens(w.trim,b,.173,2.27,1.48)
}

export function sailcloth(w:YardWork,cloth:MarketCloth){
  lengths(w,cloth)
  load(w)
  hanks(w)
  corner(w,cloth)
  const f=turn(road,-45.48,5.641,-.054),p=f.point
  barrow(p(0,0),Math.atan2(f.dz,f.dx),'cloth')
  onDuty(p(.981,1.346),p(.407,.339),17,'choose')
  onDuty(p(-1.719,.356),p(.021,.259),8,'watch')
  onDuty(p(2.19,1.381),p(.991,1.303),3,'talk')
  const cart=turn(road,104.133,-25.726,2.649),at=cart.point
  marketCart(at(0,0),Math.atan2(cart.dz,cart.dx),0,'greens')
  stand(cart)('case',-2.051,.789,-.172)
  dress(cart)('roekurv',-2.061,.355,.787,.17)
  onDuty(at(3.902,1.118),at(3.462,.328),4,'tend')
  onDuty(at(-1.095,1.588),at(-.966,.613),17,'choose')
  onDuty(at(-2.698,-.128),at(-1.091,1.532),6,'talk')
}
