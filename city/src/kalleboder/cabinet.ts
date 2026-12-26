import {type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {Figure,type Node,Studio} from '../latin/studio'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {iron} from './masonry'
import {north} from './site'

const bone=0xe0cfa6,shade=0xbfaa84,stain=0xc6b18b

// A small cetacean on a temporary iron armature. Dimensions in metres
// with the head at the left of the workbench, tail at the right.
function skull(g:Figure){
  g.oval(bone,[-2.176,2.403,0],.568,.355,.442,14)
  g.oval(shade,[-2.149,2.614,0],.38,.238,.327,11)
  for(const s of sides){
    g.curve(bone,[[-1.95,2.317,.293*s,.179],[-2.469,2.428,.333*s,.127],
      [-2.782,2.319,.193*s,.118],[-3.197,2.173,.137*s,.088],[-3.713,2.011,.036*s,.041]],9)
    g.curve(stain,[[-1.834,2.318,.291*s,.055],[-2.117,2.105,.416*s,.167],
      [-2.457,2.045,.337*s,.093],[-3.373,1.868,.113*s,.055],[-3.698,1.872,.017*s,.064]],9)
    g.curve(shade,[[-2.013,2.466,.371*s,.071],[-2.231,2.529,.514*s,.093],
      [-2.418,2.476,.494*s,.107],[-2.496,2.337,.423*s,.059]],8)
    for(let i=0;i<15;i++){
      const a=i/14
      g.bar(bone,[-3.69+a*.869,1.896+a*.12,(.019+.21*a)*s],[-3.711+a*.85,1.974+.166*a,(.031+.206*a)*s],.014,.003)
    }
  }
}

const centre=(u:number):V=>[-1.767+u*5.387,2.423+.285*Math.sin(3.876*u)-.467*u*u,.174*Math.sin(5.96*u)]
function vertebrae(g:Figure){
  const n=43
  g.curve(iron,Array.from({length:24},(_,j)=>[...centre(j/23),.018]))
  for(let i=0;i<n;i++){
    const u=i/n
    const [x,y,z]=centre(u)
    const r=(.154+.062*Math.sin(5.631*u))*(1-.767*u*u)
    g.bar(i%3?bone:stain,centre(u),centre(u+.018),r,r*.981,9)
    g.curve(bone,[[x,y+r*.49,z,.384*r],[x+.038,y+r*1.548,z,.23*r],[x+.147,y+r*2.174,z,.134*r]])
    for(const s of sides){
      g.bar(stain,[x,y,z+s*r*.749],[x+.034,y-.29*r,z+s*r*2.286],r*.229,r*.108)
      if(i<2||i>14)continue
      const size=.516+.484*Math.sin(Math.PI*(i-2)/14)
      const rib:Node[]=[]
      for(let j=0;j<=9;j++){
        const a=j/9
        const reach=.232+.418*Math.sin(Math.PI*a*.921)
        rib.push([x+.224*a+.163*Math.sin(a*Math.PI),y+size*(.018-1.305*a),z+s*reach*size,.036-.014*a])
      }
      g.curve(bone,rib,7)
    }
  }
  g.curve(stain,[[-1.278,1.644,0,.072],[-.918,1.37,.092,.096],[-.365,1.252,.119,.052]])
  for(const s of sides){
    const p=(x:number,y:number,z:number):V=>[x,y,s*z+.088]
    g.oval(bone,p(-1.106,2.226,.524),.235,.336,.074,11)
    g.bar(stain,p(-1.163,2.032,.57),p(-1.287,1.742,.73),.114,.09)
    for(const a of sides)
      g.bar(bone,p(-1.251+a*.071,1.764,.73),p(-1.106+a*.091,1.517,.891),.053,.048)
    for(let j=0;j<5;j++){
      const length=.182+.184*Math.sin(j*.821)
      for(let i=0;i<5;i++){
        const at=(t:number)=>p(-1.301+.086*j+(.23+j*.004)*t,1.526-length*t,.878+.217*t+.036*j)
        g.bar(bone,at(i*.2),at(i*.2+.203),.034-.004*i,.029-.003*i)
      }
    }
  }
}

export function collections(w:YardWork){
  const f=north(90.831,-49.173,Math.PI+.096)
  const p=f.pos
  const studio=new Studio()
  const g=new Figure(studio,f,0,1)
  skull(g)
  vertebrae(g)
  studio.finish(w.trim,'Museet · hvalskelet')
  const wood=w.body.wood
  const oak=0x92633e,tar=0x553b2e
  for(const x of [-2.632,0,2.625]){
    for(const s of sides){
      beam(wood,oak,p(x,.027,.819*s),p(x,.933,-.096*s),.159,.158)
      beam(wood,tar,p(x-.624,.887,0),p(x,.377,.378*s),.09,.103)
    }
    wood.box(tar,f,x,.346,0,.167,.138,1.238)
  }
  wood.box(tar,f,0,.899,0,7.672,.214,.218)
  // Figure coordinates are viewer-relative, while the timber bench uses
  // the building's x direction. Put each support into its own vertebra.
  for(const u of [.057,.426,.816]){
    const [a,y,z]=centre(u),x=-a
    rod(w.body.iron,iron,p(x,.838,0),p(x,y,z),.023)
    rod(w.trim.iron,iron,p(x-.116,y-.025,z),p(x+.144,y-.025,z),.019)
  }
  rod(w.body.iron,iron,p(3.084,.848,0),p(3.084,1.933,0),.02)
  rod(w.body.iron,iron,p(3.084,1.933,-.219),p(3.084,1.933,.219),.021)
  prop(rectangle(f,0,0,7.691,1.387))
  const place=stand(f)
  place('stool',-2.453,2.247,.173)
  place('case',-2.707,1.337,.061)
  place('case',3.626,-1.182,-.132)
  dress(f)('volumes',-2.682,.359,1.337,.144,.826)
  onDuty(f.point(-4.737,.482),f.point(-2.844,.131),5,'watch')
  onDuty(f.point(2.568,1.676),f.point(2.672,.057),1,'tend')
  onDuty(f.point(.897,-2.337),f.point(.525,-.05),2,'draw')
}
