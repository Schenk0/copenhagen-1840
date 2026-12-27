import {DoubleSide,type Group,MeshStandardMaterial} from 'three'
import {Batch} from '../geometry'
import {legend,Work} from '../mason'
import {paint} from '../materials'
import {rod} from '../moulding'
import {print} from '../prints'
import {turnings} from '../trinity/carving'
import {weigh} from './balance'
import {herrested} from './herrested'
import {house} from './house'
import {axis,centre,counter,entry,floor,span} from './plan'
import {drawers} from './stock'

const iron=0x433831,gilt=0xeac077
function sugarSign(w:Work){
  const u=14.119,y=3.626
  const p=(n:number,v:number)=>axis.pos(u,y+v,n)
  rod(w.iron,iron,p(0,-.343),p(0,.462),.036)
  rod(w.iron,iron,p(0,0),p(1.497,0),.029,9)
  rod(w.iron,iron,p(.011,.442),p(.834,0),.017,7)
  const scroll=(t:number)=>p(1.486+.137*(1-t)*Math.sin(7.865*t),.137-.137*(1-t)*Math.cos(7.865*t))
  for(let i=0;i<16;i++)rod(w.iron,iron,scroll(i/16),scroll((i+1)/16),.017,6)
  // Painted wooden sugar loaves stand out in silhouette along the street.
  for(const [z,k] of [[.406,.759],[.811,1],[1.235,.759]]){
    const base=y-.727*k-.173
    rod(w.iron,iron,p(z,0),p(z,-.215),.013)
    turnings(w.wood,0xf5ebce,axis,u,z,[[base,.176*k],[base+.028,.189*k],
      [base+.611*k,.073*k],[base+.707*k,.037*k],[y-.163,0]],13)
    for(const [v,r] of [[.04,.189],[.118,.173],[.531,.093]]){
      const h=base+v*k
      turnings(w.iron,v===.118?0x325785:gilt,axis,u,z,[[h,r*k],[h+.032,(r-.005)*k]],13)
    }
  }
}

function labels(group:Group){
  const names=['Peber','Caneel','Nelliker','Muscat','Ingefær','Ris','Annis','Mandler',
    'Svesker','Rosiner','Sago','Hirse','Kaffe','Thee']
  const map=paint(1024,512,g=>{
    g.fillStyle='#efe0b3'
    g.fillRect(0,0,1024,512)
    g.font='bold 59px Georgia, serif'
    g.textBaseline='middle'
    g.textAlign='center'
    for(const [i,name] of names.entries()){
      const x=(i%4)*256,y=Math.floor(i/4)*128
      g.fillStyle=g.strokeStyle='#53341e'
      g.lineWidth=3
      g.strokeRect(x+8,y+7,240,114)
      g.fillText(name,x+128,y+64,217)
    }
  },8)
  const labels=new Batch()
  for(let i=0;i<14;i++){
    const u=i%4,v=Math.floor(i/4)
    const crop:[number,number,number,number]=[u*.25,v*.25,(u+1)*.25,(v+1)*.25]
    print(labels,axis,drawers.u+drawers.pitch*i,drawers.h+.022,drawers.n+.179,.178,.06,crop)
    print(labels,axis,drawers.u+drawers.pitch*i,floor+counter.top+.899+.021*(i%3),-4.542,.192,.086,crop)
  }
  labels.mesh(group,new MeshStandardMaterial({map,vertexColors:true,side:DoubleSide,roughness:.757}),false)
}

export function buildGrocer(parent:Group){
  herrested(parent)
  house(parent)
  const trim=new Work()
  legend(trim,entry,span*.5,3.376,.093,1.987,.291,['URTEKRÆMMER'])
  legend(trim,axis,10.278,3.397,.127,3.422,.274,['KAFFE   ·   THEE   ·   SUKKER'])
  legend(trim,axis,1.043,3.391,.109,.774,.317,['Nº 119'])
  sugarSign(trim)
  labels(trim.group)
  trim.finish(parent,'Sukkertoppene',centre,51)
  return weigh(parent)
}
