import {CanvasTexture,type Group} from 'three'
import {along,Batch,dist,random,type Frame,type P} from '../geometry'
import {Chapel,cream,brass,ivory,gilt,doric} from '../latin/craft'
import {shrubs} from '../latin/planting'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {bay,plantings,type Plants} from '../nordervold/plants'
import {rectangle} from '../placement'
import {grassHeads} from '../rosenborg/grass'
import {soilMaterial} from '../rosenborg/meadow'
import {foliage,plant,Row} from '../rosenborg/plants'
import {local as grove} from '../rosenborg/walks'
import {vase} from '../spirit/ornament'
import {ripple,streams} from '../spouts'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import {prop} from '../world'
import bloom from '../../assets/rosenborg/dandelion_01.webp'
import {arbour,passages,pool} from './courts'
import {axis,local,pt,route,turn} from './site'
import {garnisonTrees,grounds,parterre,walks} from './walks'

const {cos,sin,PI}=Math,tau=PI*2
const pebble=0x9b8c76,buff=0xd3c09d,linen=0xe7d9be
const diagonal=along(pt(...pool),pt(...parterre(1,0)))
const viridian=0x546858,teak=0x805b43

function fields(w:Chapel){
  const sheet=document.createElement('canvas'),s=3.14
  sheet.width=1536
  sheet.height=1024
  const g=sheet.getContext('2d')!
  g.fillStyle='black'
  g.fillRect(0,0,sheet.width,sheet.height)
  g.setTransform(s,0,0,s,485*s,0)
  g.lineJoin=g.lineCap='round'
  // Several passes soften the transition from worn gravel to summer grass.
  const path=new Path2D()
  for(const d of walks)path.addPath(new Path2D(d))
  for(const line of passages){
    path.moveTo(...local(axis,line[0]))
    for(const p of line.slice(1))path.lineTo(...local(axis,p))
  }
  path.moveTo(pool[0]+8.93,pool[1])
  path.arc(...pool,8.93,0,tau)
  path.moveTo(arbour[0]+6.61,arbour[1])
  path.arc(...arbour,6.61,0,tau)
  for(const [width,colour] of [[4.39,'#4e0016'],[3.278,'#a30013'],[2.048,'#ed0000']] as const){
    g.lineWidth=width
    g.strokeStyle=colour
    g.stroke(path)
  }
  for(const {at} of garnisonTrees){
    const [x,n]=local(axis,at)
    const smudge=g.createRadialGradient(x,n,0,x,n,3.141)
    smudge.addColorStop(0,'#6d00ba')
    smudge.addColorStop(1,'#13001c00')
    g.fillStyle=smudge
    g.fillRect(x-3.15,n-3.15,6.3,6.3)
  }
  for(const [x,n,width,d] of [[-334.901,108.33,14.427,41.25],[-342.478,101.119,29.476,14.983]]){
    g.fillStyle='#00ff00'
    g.fillRect(x,n,width,d)
  }
  const mask=new CanvasTexture(sheet)
  mask.flipY=false
  const ground=new Batch()
  for(const outline of grounds)ground.surface(0xffffff,route(...outline),()=>.028,p=>local(axis,p))
  ground.mesh(w.body.group,soilMaterial(mask,485,0,sheet.width/s,sheet.height/s),false)
}

function summer(w:Chapel,plants:Plants){
  const r=random(1835),blades=grassHeads()
  const stems=new Row(w.trim.group,'Græs under træerne',blades.geo,blades.material,garnisonTrees.length*4,false)
  const flowers=new Row(w.trim.group,'Mælkebøtter',plant('dandelion'),foliage(bloom,.409),garnisonTrees.length*2,false)
  const leafy=shrubs(w.body,axis,1842)
  for(const [i,{at}] of garnisonTrees.entries()){
    const [x,n]=grove(at)
    const [a,b]=local(axis,at)
    for(let j=0;j<4;j++){
      const q=tau*r(),d=.55+1.049*r(),k=.71+r()*.73
      const u=x+d*cos(q),v=n+d*sin(q)
      stems.add(u,v,q,k,k*.617,0xc0c97a,.692,.031)
      if(j<2)flowers.add(u,v,q+.422,k,k,0xf5ebcc,1.063,.033)
    }
    if(i%3===0)leafy.plant(a+.417*r(),b+.381*r(),.813+.571*r(),1.243)
  }
  stems.upload()
  flowers.upload()
  const clumps=[
    [-440,248,-428,248],[-412,291,-404,297],[-441,279,-430,278],[-399,220,-389,211],
    [-400,275,-382,296],[-356,303,-343,299],[-346,267,-330,285],[-356,231,-369,213],
    [-333,235,-323,226],[-311,262,-303,276],[-256,264,-243,264],[-298,306,-295,289],
    [-184,216,-185,235],[-171,269,-154,268],[-137,281,-125,281],[-105,268,-104,278],
    [-133,237,-126,237],[-181,279,-164,279],[-181,258,-181,273],[-95,277,-95,267],
    [-78,218,-76,238],[-70,302,-68,278],[-119,295,-126,297],[-169,302,-145,303],
    [-314,150,-314,142],[-316,125,-314,115],[-346,114,-346,124],[-339,93,-333,87],
    [-352,139,-361,136],[-250,126,-250,133],[-241,161,-255,161],
    [-175,117,-171,124],[-216,97,-209,97],[-167,147,-166,122],[-82,158,-104,158],
    [-109,104,-85,100],[-145,131,-145,141],[-183,81,-170,81],[-183,31,-172,32],
    [-139,40,-139,55],[-129,91,-140,90]
  ]
  for(const [x,n,u,v] of clumps){
    leafy.row(x,n,u,v,1.313+r()*.897,2.214)
    for(let j=0;j<=4;j++){
      const t=j/4
      plants.plant(axis,x+(u-x)*t,.033,n+(v-n)*t,1.97+r()*.814,1.104+r()*.376)
    }
  }
  leafy.finish()
}

// Low clipped edges, coloured drifts and a narrow ribbon of visible soil.
function border(w:Chapel,plants:Plants,f:Frame,x:number,n:number,l:number,d:number,id:number){
  const r=random(7610+id)
  const g=turn(f,x,n,1,0)
  const b=w.trim.get('chips')
  const palette=[0xaf3d3b,0xf4cc79,0xd66c63,0xe9aeb0,0xf2e5b7,0xb15678]
  w.body.get('floorboards').box(0x5a422e,g,0,.033,0,l,.063,d)
  for(const s of sides){
    w.body.stone.box(pebble,g,0,.078,s*d/2,l,.137,.149)
    w.body.stone.box(pebble,g,s*l/2,.078,0,.147,.137,d)
    for(let u=-l/2+.24;u<l/2;u+=.651)plants.plant(g,u,.077,s*(d/2-.133),.681,.27+.081*r())
  }
  for(let u=-l/2+.463;u<l/2-.3;u+=.787){
    const y=.281+r()*.211
    const v=(r()-.5)*d*.291
    plants.plant(g,u,.061,v,.99,y)
    for(let i=0;i<5;i++){
      const a=u+r()*.853-.426,z=v+r()*.73-.371
      const h=y*1.127+r()*.147
      const c=palette[(id+(r()>.891?1:0))%palette.length]
      const stem=g.pos(a,h,z)
      for(let j=0;j<4;j++){
        const angle=j*PI*.5+i
        const tip=(q:number)=>g.pos(a+.085*cos(q),h+.037+.051*r(),z+.085*sin(q))
        b.tri(c,stem,tip(angle),tip(angle+1.57))
      }
    }
  }
}

function beds(w:Chapel,plants:Plants){
  for(const s of sides){
    for(const v of sides){
      border(w,plants,diagonal,18.271*s,6.776*v,12.112,2.434,s+v+3)
      border(w,plants,axis,-149.736+s*7.327,245.35+v*5.135,7.618,2.762,3+s+v)
      border(w,plants,axis,-201.319+s*7.033,117.4+v*7.36,8.179,2.357,2+s-v)
    }
    for(const n of [230,239,251,260])bay(w,plants,axis,-149.736+s*3.437,.039,n,.819,n)
    for(const u of [-12.737,12.737,24.63])bay(w,plants,diagonal,u,.039,4.027*s,.863,49)
    for(const [x,n] of [[-164.544,222.991],[-176.246,224.145],[-140.41,270.279],[-123.1,262.087]]){
      const u=x+s*2.841
      w.body.stone.box(buff,axis,u,.504,n,.738,1.094,.738)
      w.body.stone.box(cream,axis,u,1.091,n,.848,.163,.848)
      vase(w,axis,u,1.169,n,1.624,cream)
      prop(rectangle(axis,u,n,.778,.778))
    }
  }
  for(const [x,n,u,d,id] of [[-433,254,13,2.26,1],[-440,283,8,2.71,0],[-324,234,7,2.49,4],
    [-246,255,8,2.176,3],[-81,222,10,2.617,0],[-105,271,5,2.617,1],
    [-360,137,9.273,2.33,4],[-175,37,8.7,2.73,2],[-147,104,10,2.845,0],
    [-93,111,8,2.831,1]])border(w,plants,axis,x,n,u,d,id)
  // Garden produce for the households along Amaliegade.
  for(let i=0;i<6;i++)for(let j=0;j<11;j++){
    const x=-174.116+i*1.362,n=45.4+j*1.364
    if(!j)w.body.get('floorboards').box(0x66573c,axis,x,.027,n+6.85,1.161,.049,14.94)
    plants.plant(axis,x,.064,n,.713+.103*(j%3),.253+.196*(i%3))
  }
}

function bench(w:Chapel,f:Frame,x:number,n:number,reverse=false){
  const g=turn(f,x,n,reverse?-1:1,0)
  const wood=w.body.wood
  for(const a of [-.968,.968]){
    for(const v of [-.228,.228])wood.box(viridian,g,a,v<0?.497:.222,v,.106,v<0?.97:.446,.097)
    wood.box(viridian,g,a,.405,0,.126,.091,.608)
    wood.box(viridian,g,a,.714,0,.133,.067,.569)
    wood.box(viridian,g,a,.581,.13,.087,.286,.088)
  }
  for(const i of [-1,0,1]){
    wood.box(0x63705a,g,0,.473,i*.174,2.312,.073,.164)
    wood.box(0x66765e,g,0,.807+i*.134,-.228,2.291,.122,.079)
  }
  prop(rectangle(g,0,0,2.262,.61))
}

function pergola(w:Chapel,plants:Plants,f:Frame,count:number){
  const {body,trim}=w
  const step=2.949,d=.758
  const h=3.094
  for(const s of sides){
    const n=s*1.968
    body.wood.box(viridian,f,0,h,n,step*count+.411,.249,.14)
    for(let i=0;i<=count;i++){
      const x=step*(i-.5*count)
      body.wood.box(viridian,f,x,h*.5,n,.191,h,.193)
      body.stone.box(pebble,f,x,.114,n,.332,.213,.336)
      for(const q of sides){
        beam(trim.wood,viridian,f.pos(x,h-.731,n),f.pos(x+q*.674,h,n),.089,.117)
      }
      prop(rectangle(f,x,n,.238,.238))
      if(i<count&&i%3!==1){
        const edge=n+s*.081
        for(let l=0;l<=6;l++){
          const top=2.495
          for(const q of sides){
            const u=x+step*l/6
            const point=(t:number)=>f.pos(u+q*t,.34+top*t/d,edge)
            rod(trim.wood,viridian,point(0),point(Math.min(d,q<0?u-x:x+step-u)+.001),.025,4)
          }
        }
        plants.plant(f,x+.41,.091,n,.87,1.819,true)
        plants.plant(f,x+1.772,.036,n,1.411,.927)
        body.wood.box(viridian,f,x+step/2,.346,edge,step,.09,.091)
      }
    }
  }
  for(let j=0;j<=count*4;j++){
    const u=(j/4-count/2)*step
    body.wood.box(viridian,f,u,h+.172,0,.121,.137,4.882)
    for(const s of sides)plants.plant(f,u,h-.224,s*(1.297+.412*cos(j)),.978,.559)
  }
}

function basin(w:Chapel){
  const f=diagonal,p=f.pos,b=w.body.stone
  const center=pt(...pool)
  const edge:P[]=[]
  const segments=44
  const radius=6.126,narrow=.872
  for(let i=0;i<segments;i++){
    const q=tau*i/segments,t=tau*(i+1)/segments
    const at=(a:number,y:number,d:number)=>p((radius+d)*cos(a),y,(radius+d)*sin(a)*narrow)
    const level=.523
    const colour=i%3?buff:pebble
    b.quad(colour,at(q,.013,.149),at(q,.446,.149),at(t,.446,.149),at(t,.013,.149))
    b.quad(0x805b40,at(q,.019,-.234),at(t,.019,-.234),at(t,level,-.234),at(q,level,-.234))
    b.quad(cream,at(q,.397,.264),at(q,level,.264),at(t,level,.264),at(t,.397,.264))
    b.quad(linen,at(q,level,-.256),at(t,level,-.256),at(t,level,.264),at(q,level,.264))
    edge.push(f.point((radius+.067)*cos(q),(radius+.067)*sin(q)*narrow))
  }
  prop(edge)
  const water=new Batch()
  water.surface(0x537067,edge,()=>.412)
  const out=turn(f,0,0,0,-1),splash=out.point(0,2.596)
  water.mesh(w.body.group,ripple(center,[splash[0]-center[0],splash[1]-center[1]],0),false)
  const steps:P[]=[[.07,1.604],[.79,1.604],[.93,1.167],[1.002,1.131],[1.213,.98],
    [1.357,.87],[1.986,.681],[2.124,.861],[2.261,.964],[2.339,.971],[2.448,.845]]
  turnings(b,pebble,f,0,0,steps,16)
  dress(out)('neptune',0,2.428,0,Math.PI,1.291)
  for(const sign of sides){
    const g=turn(f,0,0,sign,0)
    dress(g)('shellKey',0,1.179,.939,0,.654)
  }
  const u=out.point(0,.944)
  b.post(0x795b35,u,1.48,1.652,.131,.149,8)
  rod(w.trim.iron,brass,out.pos(0,1.518,.749),out.pos(0,1.491,1.174),.076,8)
  streams(w.body.group,[{frame:out,phase:0,h:1.489,k:.393,start:1.168,end:2.596,radius:.042,arc:1.213}])
}

function pavilion(w:Chapel,plants:Plants){
  const f=turn(axis,...arbour,1,0),put=dress(f)
  const {body,trim}=w,p=f.pos
  const hue=0x6a837b,green=0x395e54,paint=0x95afb2
  const ring=4.493,high=4.21
  const stations=12
  const angle=(j:number)=>(j+.5)*tau/stations
  const floor:P[]=[]
  for(let j=0;j<stations;j++){
    const theta=angle(j),a=angle(j+1)
    const x=cos(theta)*ring,n=sin(theta)*ring
    const at=(q:number,y:number,r:number)=>p(cos(q)*r,y,sin(q)*r)
    const from=f.point(x,n),to=f.point(cos(a)*ring,sin(a)*ring)
    const len=dist(from,to),g=along(to,from)
    const v=turn(g,len*.5,0,1,0)
    floor.push(f.point((ring+.774)*cos(theta),(ring+.774)*sin(theta)))
    doric(w,f,x,n,.294,high,.184,linen)
    body.stone.box(cream,f,x,.216,n,.586,.32,.586)
    body.stone.box(buff,f,x,.447,n,.548,.123,.548)
    prop(rectangle(f,x,n,.492,.492))
    if((j+2)%3!==1){
      body.wood.box(green,v,0,.897,0,len,.107,.214)
      body.wood.box(green,v,0,.238,0,len,.129,.232)
      for(let l=-4;l<=4;l++)trim.wood.box(cream,v,l*.204,.573,0,.057,.629,.053)
      prop(rectangle(v,0,0,len-.12,.17))
      bay(w,plants,v,0,.035,.869,.771,j)
    }
    body.wood.box(green,v,0,high+.236,0,len+.123,.49,.436)
    body.wood.box(cream,v,0,high+.471,0,len+.33,.112,.735)
    for(let l=-4;l<=4;l++)trim.wood.box(cream,v,l*.246,high+.32,.284,.124,.196,.181)
    trim.wood.box(brass,v,0,high+.114,.219,len+.067,.052,.09)
    dress(v)('festoon',0,high+.169,.271,0,[.396,.389,.326])
    body.wood.tri(paint,p(0,high+.071,0),at(theta,high+.071,5.31),at(a,high+.071,5.31))
    rod(trim.wood,cream,p(0,high+.023,0),at(a,high+.026,4.47),.057)
    const copper=(q:number,t:number)=>at(q,high+.543+2.373*sin(t*PI*.5),5.113*cos(t*PI*.5))
    for(let i=0;i<8;i++){
      const start=i/8,end=(i+1)/8
      const tl=copper(theta,start),tr=copper(a,start),bl=copper(theta,end),br=copper(a,end)
      body.iron.quad(i%3?hue:0x688077,tl,bl,br,tr)
      rod(body.iron,green,tl,bl,.044)
    }
  }
  const stone=body.get('honed')
  stone.surface(0xb7aa8c,floor,()=>.083)
  for(let j=0;j<24;j++){
    const r=2.842,theta=tau*j/24,t=theta+tau/24
    const a=theta+.026,b=t-.026
    const edge=(q:number,d:number)=>p(cos(q)*d,.089,sin(q)*d)
    stone.tri(j%2?0x52615b:cream,edge(a,.71),edge(b,.71),edge((a+b)/2,r))
  }
  body.stone.post(green,f.point(0,0),high-.128,high+.161,.631,.788,16)
  turnings(body.iron,brass,f,0,0,[[7.049,.621],[7.244,.515],[7.347,.227],[7.659,.119]],12)
  sphere(body.iron,gilt,f,0,7.679,0,.331,12)
  body.iron.post(brass,f.point(0,0),7.779,8.597,.097,.012,8)
  rod(trim.iron,brass,p(0,high-.09,0),p(0,high-1.032,0),.018)
  put('lantern',0,high-1.352,0,0,1.062)
}

export function gardens(parent:Group){
  const w=new Chapel()
  fields(w)
  const plants=plantings(w.body.group)
  summer(w,plants)
  beds(w,plants)
  for(const [x,n,flip] of [[-175,237,0],[-142,224,1],[-119,273,1],[-171,253,0],
    [-173,127,1],[-245,158,1],[-256,253,0],[-346,147,1],[-356,135,0],
    [-81,273,1],[-186,54,0],[-421,259,1]])bench(w,axis,x,n,!!flip)
  for(const s of sides)for(const x of [-9.813,9.813])bench(w,diagonal,x,s*10.66,s>0)
  const centre=pt(-264,195)
  w.body.finish(parent,'Haverne bag Bredgade',centre,363)
  w.trim.finish(parent,'Løvgange',centre,258)

  const room=new Chapel()
  pavilion(room,plants)
  pergola(room,plants,turn(axis,-169.177,245.352,1,0),4)
  room.body.finish(parent,'Lysthus',pt(...arbour),233)
  room.trim.finish(parent,'Lysthus · søjler',pt(...arbour),114)

  const water=new Chapel()
  basin(water)
  pergola(water,plants,turn(diagonal,-6.971,20.177,1,0),5)
  water.body.finish(parent,'Palæhaven',pt(...pool),243)
  water.trim.finish(parent,'Palæhaven · lystgang',pt(...pool),108)
  plants.finish()
}
