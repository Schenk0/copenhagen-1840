import type {Group} from 'three'
import {Batch,frame,type V} from '../geometry'
import {head} from '../latin/portrait'
import {cream,Figure,linen,shade,Studio,white} from '../latin/studio'
import {Work,sides} from '../mason'
import {droplets,ripple,streams} from '../spouts'
import {rim,svane} from './site'

const {sin,cos,PI}=Math
const tau=2*PI,bronze=0x5a6e62,base=.315
const level=.125,start=.749,reach=1.974
function bird(w:Work){
  const studio=new Studio(),f=new Figure(studio,svane,base,1)
  f.oval(cream,[0,.318,0],.348,.327,.654,28)
  f.oval(white,[0,.376,.366],.289,.303,.321,21)
  f.curve(white,[[0,.356,.428,.216],[0,.51,.567,.198],[0,.759,.651,.121],
    [0,.935,.597,.093],[0,1.08,.527,.072],[0,1.257,.502,.065],[0,1.451,.541,.067],[0,1.558,.607,.07]],16)
  f.oval(white,[0,1.592,.623],.081,.109,.089,15)
  f.curve(cream,[[0,1.608,.659,.073],[0,1.684,.711,.046],[0,1.756,start,.029]],13)
  for(const s of sides){
    f.oval(shade,[s*.066,1.598,.665],.021,.02,.026,10)
    // The inside and the tapered edge of each lifted wing have
    // different contours. Short coverts fan across the primaries.
    f.patch(cream,22,17,(t,v)=>{
      const x=.21+.239*sin(1.69*t)-.12*t*v
      return [s*x,.223+.436*t+.613*sin(2.82*t)*v,.35-1.144*t+.031*v+.059*sin(tau*v)]
    })
    for(let i=0;i<18;i++){
      const v=i/18,k=.175*v+.24
      f.curve(i%3?white:linen,[[s*.212,.361,.182,.062],
        [s*(.312+k*.042),.381+.36*v,-.134,.064],
        [s*(.381+k*.16),.291+.651*v,-.49,.051],
        [s*(.417+.047*cos(v*3)),.206+v*.721,-.724-.153*sin(4*v),.03],
        [s*.391,.17+v*.75,-.891+.106*v,.004]])
    }
    for(let i=0;i<27;i++){
      const a=i/9%1
      f.oval(i%3?cream:white,[s*(.282+.066*sin(a*2.365)),.337+a*.412,.202-.155*Math.floor(i/9)-.168*a],.076,.097,.128,9)
    }
  }
  // Crown around the bird's neck.
  const metal=w.iron
  metal.post(0x926b38,svane.point(0,.51),base+1.192,base+1.274,.101,.117,17)
  for(let i=0;i<8;i++){
    const a=PI*i/4
    metal.post(0xb19355,svane.point(.107*cos(a),.512+.107*sin(a)),base+1.259,base+1.339,.026,.004,6)
  }
  const rider=new Figure(studio,svane,base,1,0,-.17,.232)
  rider.rings(linen,[[0,.555,0,.178,.234],[0,.64,0,.195,.221],[.017,.779,.025,.165,.135],
    [.019,.928,.118,.139,.129],[.022,1.079,.191,.176,.129],[.021,1.161,.209,.179,.116],[.033,1.203,.251,.081,.071]])
  head(rider,[.026,1.332,.264],{beard:0,hair:'curls',turn:-.547,inclination:-.174},.981)
  for(const s of sides){
    rider.curve(white,[[s*.091,.699,-.037,.117],[s*.229,.584,.174,.091],
      [s*.306,.502,.253,.061],[s*.361,.22,.115,.049],[s*.386,.127,.136,.036],[s*.384,.101,.231,.033]],11)
    const end:V=s>0?[.078,1.101,.681]:[-.492,.651,-.162]
    const elbow:V=s>0?[.233,1.027,.399]:[-.294,.94,.062]
    rider.curve(cream,[[s*.117,1.145,.211,.085],[...elbow,.066],[...end,.037]],10)
    rider.oval(white,end,.056,.046,.054)
  }
  rider.patch(white,32,14,(u,v)=>{
    const a=tau*u,d=.193+.014*sin(11*a)+.14*v
    return [d*sin(a),.938-.404*v+.045*sin(a*3)*v,.015+.073*(1-v)+d*cos(a)]
  },true)
  studio.finish(w,'Freunds Svane · patineret bronze',bronze)
}

export function fountain(parent:Group){
  const body=new Work(),detail=new Work(),pt=svane.pos
  const centre=svane.point(0,0)
  for(let i=0;i<94;i++){
    const p=(a:number,y:number,r:number)=>pt(r*cos(a),y,r*sin(a))
    const a=i*tau/94,b=(i+1)*tau/94-.00065
    for(const [low,h,r,s,c] of [[-.075,.216,rim-.227,rim+.133,0x806f5d],[.211,.288,rim-.293,rim+.161,0xb6a189]]){
      const rock=body.stone
      rock.quad(c,p(a,h,r),p(b,h,r),p(b,h,s),p(a,h,s))
      for(const d of [r,s])rock.quad(c,p(a,h,d),p(b,h,d),p(b,low,d),p(a,low,d))
    }
  }
  body.stone.box(0x625e51,svane,0,.089,-.097,1.434,.229,1.713)
  body.iron.box(0x424e40,svane,0,.259,-.101,1.232,.119,1.559)
  const water=new Batch()
  water.surface(0x636e4c,Array.from({length:96},(_,i)=>svane.point(rim*cos(i*tau/96),rim*sin(i*tau/96))),()=>level)
  const splash=svane.point(0,reach)
  water.mesh(body.group,ripple(centre,[splash[0]-centre[0],splash[1]-centre[1]],0),false)
  bird(detail)
  streams(detail.group,[{frame:svane,phase:0,h:base+1.737,k:level,start,end:reach,radius:.031,arc:10.476}])
  droplets(detail.group,[frame(splash,svane.dx,svane.dz)],level,155)
  body.finish(parent,'Runddelen',centre,264)
  detail.finish(parent,'Drengen og Svanen',centre,136)
}
