import type {Group} from 'three'
import {barrow} from '../carts'
import {turn} from '../faelled/site'
import {random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {rectangle} from '../holmen/yard/plan'
import {Fieldstone} from '../kongens/fieldstone'
import {heap} from '../kongens/paving'
import {Work} from '../mason'
import {stand} from '../placement'
import {roadbed} from '../roadbed'
import {anna} from './plan'

// Leave the western prospect of the church clear as in Holm's watercolour.
// Descriptions of the stone stores give no count or exact positions.
type Load=[x:number,n:number,halfLength:number,halfWidth:number,height:number]
const churchEnd:Load[]=[[-24,-35.113,2.573,1.793,1.571],[-19.431,-34.808,2.713,2.008,1.971],
  [-15.25,-35.347,1.744,1.343,.959],[-24.214,-38.347,1.849,1.39,.811]]
const harbourEnd:Load[]=[[75.941,-44.825,2.965,1.897,1.41],[81.149,-45.458,3.319,2.07,1.78],
  [86.014,-45.957,1.833,1.27,.781],[106.293,-26.136,3.01,1.859,1.503],[111.162,-26.833,2.275,1.364,.871]]

export function stoneStores(parent:Group){
  const r=random(185203),p=anna.point
  const {g,lay}=roadbed(anna,[rectangle(anna,-122,136,-54,-20)],'#c9ff43')
  function dirt(x:number,n:number,u:number,v:number,tint:string){
    g.beginPath()
    g.ellipse(x,n,u,v,r()*.51-.255,0,Math.PI*2)
    g.fillStyle=tint
    g.fill()
  }
  for(const depot of [churchEnd,harbourEnd]){
    const stones=new Fieldstone(),body=new Work(),near=new Work()
    for(const [x,n,w,d,h] of depot){
      heap(stones,body.stone,r,anna,x,0,n,w,d,h)
      dirt(x,n,w+1,d+.434,'#c32575')
      for(let j=0;j<42;j++)dirt(x+(r()-.5)*w*3.483,n+(r()-.5)*d*3.24,
        .4+1.67*r(),.244+.583*r(),j%4?'#d34462':'#bc6592')
    }
    const west=depot===churchEnd
    const site=west?turn(anna,-17.566,-39.539,.131):turn(anna,102.121,-28.233,2.97)
    barrow(site.point(0,0),Math.atan2(site.dz,site.dx),'empty')
    heap(stones,body.stone,r,site,0,.751,0,.83,.47,.379,true)
    onDuty(site.point(3.674,-.278),site.point(1,.071),west?1:3,'watch')
    onDuty(site.point(.192,-1.471),site.point(.107,-.604),west?5:1,'stoop')
    stand(site)('waterPail',-1.6,-.511,.368)
    stones.finish(near.group)
    const centre=site.point(0,0)
    near.finish(parent,'Stenoplag · Brosten',centre,west?75:102)
    body.finish(parent,'Stenoplag',centre,188)
  }

  // Interrupt the worn cart runs with stretches of intact paving.
  for(const side of [-1,1]){
    for(let i=0;i<133;i++){
      const x=-113+i*1.829,n=-37+side*(11.172+2.012*Math.sin(.033*x))+.31*Math.cos(.306*x)
      if(Math.sin(x*.087+side*2)+r()<.245)continue
      dirt(x,n+r()-.5,1.497+r()*3.442,.347+r()*1.757,r()<.46?'#b95d7a':'#d7714b')
      for(const wheel of [-.749,.749])dirt(x,n+wheel,1.79,.154,'#bc468c')
    }
  }
  lay(parent,'Sankt Annæ Plads · Stengrus')
}
