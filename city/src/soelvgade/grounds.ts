import {CanvasTexture} from 'three'
import {Batch,type P} from '../geometry'
import {rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {rectangle} from '../placement'
import {soilMaterial} from '../rosenborg/meadow'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {oak,iron} from './masonry'
import {soelvgade} from './plan'
import {axis as f,pt,route,signs} from './site'

function earth(w:YardWork){
  const mask=document.createElement('canvas')
  mask.width=mask.height=768
  const g=mask.getContext('2d')!
  g.fillStyle='#280011'
  g.fillRect(0,0,768,768)
  g.setTransform(2,0,0,2,128,2940)
  g.lineCap='round'
  const lane=(wide:number,...line:P[])=>{
    g.beginPath()
    for(const p of route(...line))g.lineTo(...p)
    g.lineWidth=wide
    g.strokeStyle=wide>15?'#b00055':'#f10066'
    g.stroke()
  }
  lane(32,[42,12],[70,21],[84,42])
  lane(28,[81,105],[89,154],[104,173])
  lane(6,[3,-3],[26,10],[64,34],[97,57],[108,82],[102,121],[93,161],[114,192])
  lane(3.43,[37,5],[61,18],[88,15],[89,47],[108,59],[111,68])
  lane(4.139,[46,97],[72,112],[89,111],[122,125],[158,108],[172,71],[193,54],[197,34])
  lane(4.31,[61,142],[92,146],[123,125],[143,144],[168,139])
  lane(3.9,[105,193],[126,188],[143,147],[141,71])
  lane(2.84,[179,76],[178,48],[134,46],[127,37],[128,1])
  lane(34,[98,225],[140,214])
  lane(3.18,[76,223],[113,211],[127,210],[127,192])
  lane(3.19,[118,223],[119,215],[138,212])
  lane(4.2,[143,182],[177,197],[185,212])
  lane(3.6,[187,90],[186,140])
  lane(4.73,[165,117],[201,119])
  lane(5,[165,277],[178,296],[198,288],[209,277])
  lane(4.08,[173,252],[176,302],[163,307])
  for(const s of soelvgade.sites)for(const p of s.footprints){
    g.beginPath()
    for(const a of p)g.lineTo(...a)
    g.closePath()
    g.fillStyle=g.strokeStyle='#00ff00'
    g.lineWidth=1.698
    g.fill()
    g.stroke()
  }
  const map=new CanvasTexture(mask)
  map.flipY=false
  map.anisotropy=4
  const terrain=new Batch()
  const areas=[
    route([14,2],[92,2],[97,51],[109,61],[112,74],[123,124],[131,185],[82,191],[46,112],[81,87],[74,68],[34,78]),
    route([120,3],[141,3],[142,22],[167,16],[198,26],[198,145],[174,149],[166,146],[166,180],
      [145,188],[134,180],[125,130],[121,79]),
    route([118,230],[94,205],[100,196],[138,195],[149,224],[151,238],[145,238],[138,230]),
    route([151,265],[188,260],[208,268],[211,293],[196,298],[191,310],[160,307])
  ]
  for(const area of areas)terrain.surface(0xffffff,area,()=>.029,p=>p)
  terrain.mesh(w.body.group,soilMaterial(map,64,1470,384,384))
}

function post(w:YardWork,u:number,v:number,h:number,r:number){
  const p=pt(u,v)
  w.body.wood.post(0x72583e,p,-.052,h,r,r*.733,9)
  w.body.iron.post(iron,p,h-.139,h-.058,r*.807)
  prop(rectangle(f,u,v,r*2,r*2))
  groundContact(p,0,r*2.52,r*2.52)
}

function rig(w:YardWork,u:number,v:number){
  const {wood}=w.body
  const height=7.117
  const p=(x:number,y:number,n=0)=>f.pos(u+x,y,v+n)
  for(const s of signs){
    post(w,u+s*5.31,v,height+.487,.192)
    beam(wood,oak,p(s*5.31,5.416),p(s*3.822,height),.171,.177)
  }
  beam(wood,oak,p(-6.017,height),p(6.017,height),.313,.293)
  for(const x of [-3.23,-2.564,-.383,1.103,2.668,3.349]){
    const bottom=x>2?2.151:x< -2?.662:.193
    rod(wood,0x966f4b,p(x,bottom),p(x,height+.184),.034)
    if(x>2)ring(wood,0xab844b,f,u+x,bottom-.174,v,.19,.032,.136)
    if(x===-.383||x===1.103)for(let y=.424;y<6.671;y+=.684)
      wood.post(0x835d3c,pt(u+x,v),y,y+.082,.079)
  }
  for(let i=0;i<16;i++)
    rod(wood,0x926743,p(-3.28,.884+.376*i),p(-2.516,.884+.376*i),.034)
}

function laundryLines(w:YardWork){
  const fabric=new Textiles()
  for(const [u,v,n,size] of [[153,84,5,1.71],[143,83,4,1.794],[154,282,3,4.264],[185,281,3,4.764]]){
    const sail=v>270
    const high=sail?6.412:2.86
    const length=(size+.783)*n
    const at=(x:number)=>high-.388*Math.sin(Math.PI*x/length)
    for(const x of [u,u+length])post(w,x,v,high+.223,sail?.119:.068)
    for(let i=0;i<16;i++){
      const a=i/16*length,b=a+length/16
      rod(w.body.wood,oak,f.pos(u+a,at(a),v),f.pos(u+b,at(b),v),.018)
    }
    for(let i=0;i<n;i++){
      const fall=sail?4.906:1.814-.193*(i%3)
      fabric.patch(i%3===1?0xc6b79c:0xe9dcc1,24,12,[size,fall],(a,b)=>{
        const x=(size+.783)*i+.333+a*size
        const belly=(sail?.658:.158)*Math.sin(b*Math.PI)*Math.sin(a*Math.PI)
        return f.pos(u+x,at(x)-b*fall,v+belly+.058*(b+.25)*Math.sin(a*38+b+i)+.091*b)
      },0,sail?5.86:3.98)
    }
  }
  fabric.finish(w.body.group)
}

export function exercises(w:YardWork){
  earth(w)
  rig(w,81,132)
  rig(w,87,155)
  laundryLines(w)
}
