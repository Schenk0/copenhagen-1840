import {sides} from '../mason'
import {rod} from '../moulding'
import {outline,sphere,turnings} from '../trinity/carving'
import {type Chapel,brass,cream,gilt} from '../latin/craft'
import {Figure,Studio} from '../latin/studio'
import {balusters} from './choir'
import {dove} from './doors'
import {gold,nero,porphyry,rays,vase} from './ornament'
import {putto,saint} from './putti'
import {axis,base,fontN as n,fontX as x,side,tau,vault} from './site'

const oak=0x74492f,pale=0xbeae92
const face=(a:number,r:number)=>side(x-r*Math.cos(a),n+r*Math.sin(a),Math.sin(a),Math.cos(a))

function bowl(w:Chapel){
  const {body,trim}=w
  const y=base+.089
  turnings(body.stone,porphyry,axis,x,n,[
    [base,.498],[y,.446],[y+.021,.44],[y+.039,.39],[y+.081,.372],
    [y+.121,.241],[y+.166,.24],[y+.201,.204],[y+.243,.161],[y+.496,.261],[y+.531,.296],
    [y+.568,.321],[y+.603,.283],[y+.631,.192],[y+.696,.179]
  ],8,Math.PI/8)
  const top=y+1.087
  turnings(body.stone,pale,axis,x,n,[
    [y+.618,.126],[y+.697,.19],[y+.751,.334],[y+.814,.394],[y+.866,.417],[y+1.012,.437],
    [y+1.034,.461],[y+1.068,.461],[top,.435],[top,.229]
  ],23)
  turnings(trim.iron,0xd3cfc6,axis,x,n,[[top,.252],[top+.009,.198],[top-.108,.178],[top-.108,0]],18)
  for(let i=0;i<12;i++){
    const f=face(i*tau/12,.427)
    outline(trim.iron,gold,f,0,y+.944,0,.087,.069,.013,9)
    for(let j=0;j<4;j++)sphere(w.fine.iron,brass,f,.041*Math.cos(j*tau/4),y+.944+.029*Math.sin(j*tau/4),.011,.023,6)
    sphere(trim.iron,brass,f,0,y+.802,-.062,.062,8,.081)
    sphere(trim.iron,brass,f,0,y+.569,-.172,.043,6,.06)
  }
  for(const h of [y+.238,y+.517,y+.987])turnings(trim.iron,brass,axis,x,n,
    [[h,h<y+.3?.182:h<y+.6?.29:.441],[h+.029,h<y+.3?.187:h<y+.6?.309:.443]],h<y+.6?8:20,Math.PI/8)
}

function curtain(w:Chapel,figures:Studio){
  const {body,trim}=w
  const y=4.091
  turnings(body.stone,porphyry,axis,x,n,[
    [y-.042,0],[y-.042,.91],[y-.128,.937],[y-.123,1.048],[y-.019,1.126],
    [y+.056,1.126],[y+.101,.966],[y+.268,.544],[y+.349,.316],[y+.427,0]
  ],16)
  turnings(trim.iron,brass,axis,x,n,[[y-.024,1.139],[y+.044,1.139]],16)
  for(let i=0;i<8;i++){
    const f=face(i*tau/8,.979)
    const p=f.pos
    rod(trim.iron,gilt,p(.021,y+.074,0),p(0,y+.344,-.673),.022)
    if(i%2===0){
      putto(new Figure(figures,f,y+.051,.418),true,i===0||i===4?1:-1)
      sphere(trim.stone,cream,f,0,y-.123,.115,.091,8,.102)
      for(const s of sides)trim.iron.tri(brass,p(0,y-.163,.126),p(s*.217,y-.211,.097),p(s*.071,y-.107,.149))
    }else vase(w,f,0,y+.059,-.074,.503,gold)
  }
  const f=face(0,0)
  rays(w,f,0,y+.861,-.139,.971,31)
  dove(w,f,0,y+.943,.073,.408,cream)
  for(const s of sides)saint(new Figure(figures,f,y+.311,.539,.189*s,.073,.351*s),s)
  putto(new Figure(figures,f,y+.261,.351,0,.383),true,-1)
  body.iron.post(nero,axis.point(x,n),y+.387,vault,.021,.022,6)
  for(let i=0;i<12;i++)sphere(trim.iron,gilt,f,0,y+1.391+i*.641,0,.097,8)
}

export function baptism(w:Chapel){
  const {body,trim}=w
  const carving=new Studio()
  const plinth=base+.206,top=plinth+.776
  for(let i=0;i<12;i++){
    const f=face((i-.5)*tau/12,1.908),p=f.pos
    for(const [h,c,r] of [[plinth-.061,oak,.092],[top+.043,oak,.062],[top+.091,porphyry,.041]]){
      rod(body.wood,c,p(-.534,h,0),p(.534,h,0),r)
    }
    balusters(w,f,-.433,.433,plinth,.771,4,false)
    const g=face(i*tau/12,1.968)
    body.wood.box(oak,g,0,(base+top)*.5,0,.127,top-base,.139)
    trim.wood.box(porphyry,g,0,top+.138,0,.165,.141,.184)
    if(i===0||i===3)trim.iron.box(gold,g,0,top-.063,.092,.271,.063,.049)
    if(i%2)vase(w,g,0,top+.187,0,.483,gold)
    else if(i%6===0)putto(new Figure(carving,g,top+.079,.401),true,-1,false)
    else saint(new Figure(carving,g,top+.189,.517),i%4?1:-1)
  }
  bowl(w)
  curtain(w,carving)
  carving.finish(w.trim,'Helliggeistes · dåbssted',0xedd4a1)
}
