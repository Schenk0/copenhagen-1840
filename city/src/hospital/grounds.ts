import {CanvasTexture,type Group} from 'three'
import {finishDomestic,leafy,plot,rose} from '../backyards/domesticPlants'
import {axis,pt,route} from '../frederiksstad/site'
import {position} from '../gates/site'
import {Batch,random,type Frame,type P} from '../geometry'
import {Chapel,cream} from '../latin/craft'
import {shrubs} from '../latin/planting'
import {sides} from '../mason'
import {rod} from '../moulding'
import {bay,plantings,type Plants} from '../nordervold/plants'
import {rectangle} from '../placement'
import {grassHeads} from '../rosenborg/grass'
import {soilMaterial} from '../rosenborg/meadow'
import {Row,plant,foliage} from '../rosenborg/plants'
import {local} from '../rosenborg/walks'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import {prop} from '../world'
import bloom from '../../assets/rosenborg/dandelion_01.webp'
import {shortcuts} from './courts'
import {hospitalTrees,turn} from './site'

const {sin,cos,PI}=Math
const paint=0x51624f,stone=0xb3a38b,earth=0x624730
const beds:P[][]=[
  [[141.318,57.317],[197.796,57.317],[197.796,125.557],[141.318,125.557]],
  [[126.944,65.693],[141.255,65.693],[141.255,155.782],[126.944,155.782]],
  [[141.356,126.128],[178.864,126.128],[178.864,156.557],[141.356,156.557]],
  [[179.176,126.161],[197.956,126.161],[197.956,158.876],[179.176,158.876]],
  [[290.436,46.096],[307.417,46.096],[307.417,143.152],[291.952,143.152]],
  [[317.836,43.939],[356.661,43.939],[356.661,119.273],[317.836,119.273]],
  [[341.795,126.398],[356.652,126.398],[356.652,174.59],[341.795,174.59]],
  [[356.989,53.025],[433.913,53.025],[384.365,112.027],[357.408,149.322]],
  [[357.151,24.074],[373.057,24.074],[373.057,46.123],[357.151,46.123]],
  [[387.49,22.047],[411.496,22.047],[411.496,52.74],[387.49,52.74]],
  [[242.989,-81.479],[295.863,-81.479],[293.973,-42.404],[242.989,-42.404]],
  [[261.941,-42.485],[291.13,-42.485],[291.13,-28.61],[261.941,-28.61]],
  [[104.543,-79.167],[136.674,-79.167],[136.674,-22.156],[104.543,-22.156]],
  [[144.966,-71.683],[169.617,-71.683],[169.617,-43.05],[144.966,-43.05]],
  [[169.684,-79.302],[203.337,-79.302],[203.337,-54.561],[169.684,-54.561]],
  [[202.412,-68.557],[235.891,-68.557],[235.891,-38.083],[206.848,-38.083]]
]
const walks=[
  'M141 74 L190 74 L190 121 L145 121 L145 79 M160 79 L160 141',
  'M149 91 L159 91 Q168 90 170 82 M152 122 L152 98 L191 98 M147 114 L190 114',
  'M141 120 L136 125 L136 151 M162 126 L162 139 L175 139 M160 143 L160 155',
  'M132 45 L132 74 L137 86 L137 112 L130 117 M145 91 L138 91',
  'M292 37 L298 42 L298 60 L301 69 L301 96 L303 118 L301 148',
  'M290 92 L305 92 M288 123 L302 123 M288 61 L299 61',
  'M330 27 L330 72 L322 84 L322 103 L330 114 M322 96 L342 96',
  'M349 151 L349 98 L345 83 L343 58 M330 61 L343 61 M330 83 L342 83',
  'M369 25 L369 43 M371 33 L359 33 M361 52 L361 102 M357 59 L409 59 L430 55',
  'M375 57 L375 101 L383 105 L394 101 M375 74 L392 74 M370 83 L396 83',
  'M109 -26 L131 -37 L131 -70 L122 -72 L122 -60 M126 -58 L134 -58',
  'M156 -36 L156 -56 L151 -61 L151 -73 M170 -73 L197 -73 L218 -62 L217 -47',
  'M243 -68 L267 -68 L284 -66 L301 -69 M270 -67 L270 -27',
  'M246 -39 L247 -54 L286 -54 L286 -38 M263 -39 L289 -39 M292 -59 L298 -63'
]

function lawns(w:Chapel){
  const sheet=document.createElement('canvas'),s=3.157
  sheet.width=1280
  sheet.height=960
  const g=sheet.getContext('2d')!
  g.fillStyle='black'
  g.fillRect(0,0,sheet.width,sheet.height)
  g.setTransform(s,0,0,s,-83*s,108*s)
  g.lineJoin=g.lineCap='round'
  const path=new Path2D()
  for(const d of walks)path.addPath(new Path2D(d))
  for(const line of shortcuts){
    path.moveTo(...position(axis,line[0]))
    for(const p of line.slice(1))path.lineTo(...position(axis,p))
  }
  for(const [x,n,r] of [[331,86,10.36],[377,79,6.18],[135,93,4.78],[299,85,5.935],[163,86,4.09]]){
    const t=g.createRadialGradient(x,n,0,x,n,r*1.6)
    t.addColorStop(0,'#e90037')
    t.addColorStop(.47,'#bd0032')
    t.addColorStop(1,'#ad003000')
    g.fillStyle=t
    g.fillRect(x-2*r,n-2*r,r*4,r*4)
  }
  for(const [width,tone] of [[5.262,'#490034'],[3.163,'#980039'],[1.912,'#d70015']] as const){
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke(path)
  }
  for(const {at} of hospitalTrees){
    const [x,n]=position(axis,at)
    const shade=g.createRadialGradient(x,n,0,x,n,2.4)
    shade.addColorStop(0,'#6400be')
    shade.addColorStop(1,'#37003800')
    g.fillStyle=shade
    g.fillRect(x-2.419,n-2.419,4.838,4.838)
  }
  const mask=new CanvasTexture(sheet)
  mask.flipY=false
  const ground=new Batch()
  for(const outline of beds)ground.surface(0xffffff,route(...outline),()=>.027,p=>position(axis,p))
  ground.mesh(w.body.group,soilMaterial(mask,-83,108,sheet.width/s,sheet.height/s),false)
}

function summer(w:Chapel){
  const r=random(173),heads=grassHeads()
  const stems=new Row(w.trim.group,'Højt græs',heads.geo,heads.material,hospitalTrees.length*4,false)
  const flowers=new Row(w.trim.group,'Mælkebøtter',plant('dandelion'),foliage(bloom,.409),hospitalTrees.length*2,false)
  const hedge=shrubs(w.body,axis,486)
  for(const [i,{at}] of hospitalTrees.entries()){
    const [u,v]=local(at),[x,n]=position(axis,at)
    for(let j=0;j<4;j++){
      const a=PI*2*r(),t=.427+.938*r(),k=.716+r()*.642
      const p=u+cos(a)*t,q=v+sin(a)*t
      stems.add(p,q,a,k,k*.732,0xbec486,.751,.027)
      if(j<2)flowers.add(p,q,a+.447,k,k,0xffefd7,.868,.034)
    }
    if(i%3===0)hedge.plant(x+.147,n-.156,.711+r()*.424,1.622)
  }
  stems.upload()
  flowers.upload()
  for(const [x,n,u,v] of [
    [143,82,143,118],[196,72,196,118],[146,123,157,123],[163,123,194,123],
    [149,118,149,106],[163.7,99,163.7,112],[166,116,188,116],[188,102,188,112],
    [130,77,130,91],[140,108,140,117],[166,136,177,136],[148,130,150,137],
    [306,84,306,96],[292,112,292,117],[322,49,322,55],[322,62,322,71],
    [353,112,353,128],[353.7,132,353.7,155],[353.7,161,353.7,172],
    [386,68,386,76],[387,85,387,93],[379,62,390,62],[359,102,359,126],
    [250,-48,258,-48],[252,-62,265,-62],[272,-62,288,-62],[174,-58,194,-58],
    [221,-42,221,-56],[127,-43,127,-54],[111,-74,122,-74]
  ])hedge.row(x,n,u,v,.716,1.619)
  hedge.finish()
}

function border(w:Chapel,g:Frame,span:number,colour:number){
  const rnd=random(Math.abs(g.z)*623)
  const d=1.437
  w.body.get('floorboards').box(earth,g,0,.043,0,span,.097,d)
  for(const s of sides){
    w.body.stone.box(stone,g,0,.086,s*d/2,span,.159,.119)
    w.body.stone.box(stone,g,s*span/2,.086,0,.109,.159,d)
  }
  for(let x=-span/2+.24;x<span/2;x+=.457){
    for(const s of [-1,0,1]){
      const n=s*.38+.22*(rnd()-.5),u=x+.17*(rnd()-.5)
      const h=.313+.217*rnd()
      leafy(w.trim,g,u,n,.121,.81,h,0xc0d695)
      if(!s||rnd()>.453){
        const y=.224+h*.688
        rod(w.trim.wood,0x597044,g.pos(u,y-.241,n),g.pos(u,y,n),.01,4)
        rose(w.trim,g,u,n,y,.078+rnd()*.051,rnd()>.21?colour:0xf2dfa8)
      }
    }
  }
}

// A long green tunnel on the orchard walk. Slender laths rise to the
// centre and bear roses unevenly trained over the lead ribs.
function tunnel(w:Chapel,g:Frame,span:number,arches:number){
  const p=g.pos
  const r=random(15216)
  const step=span/(arches-1),radius=1.814
  for(let i=0;i<arches;i++){
    const n=step*i
    for(const s of sides){
      const x=s*radius
      w.body.wood.box(paint,g,x,1.116,n,.137,2.294,.134)
      w.body.stone.box(stone,g,x,.176,n,.314,.332,.311)
      w.body.wood.box(paint,g,x,2.222,n,.273,.164,.25)
      prop(rectangle(g,x,n,.236,.234))
      if(i+1===arches)continue
      for(const b of [0,.686,1.382]){
        for(const t of sides)beam(w.trim.wood,paint,p(x,.122+b,n+step*(t===1?0:1)),
          p(x,.822+b,n+step*(t===1?1:0)),.037,.053)
      }
    }
    const rib=(j:number,t:number)=>p(radius*cos(j*PI/14),2.29+1.315*sin(j*PI/14),t)
    for(let j=0;j<=14;j++){
      if(j<14)beam(w.body.wood,paint,rib(j,n),rib(j+1,n),.102,.138)
      if(i+1===arches)continue
      if(j%2===0)beam(w.body.wood,paint,rib(j,n),rib(j,n+step),.093,.066)
      const k=n+r()*step
      if(r()>.656)continue
      const a=j*PI/14
      for(let d=0;d<3;d++){
        const x=radius*cos(a),h=2.238+1.314*sin(a)+r()*.185
        const v=k+r()*.81-.357
        leafy(w.trim,g,x,v,h,1.212,.894)
        if(r()>.386)rose(w.trim,g,x-.217*cos(a),v,h+.083,.13,r()>.481?0xc24758:0xf1a198)
      }
    }
  }
  for(const s of sides)for(let n=.09;n<span;n+=.668){
    const x=radius*s
    for(let j=0;j<4;j++){
      const y=.181+j*.571
      leafy(w.trim,g,x,n,y,.875,1.02)
      rose(w.trim,g,x-.209*s,n+r()*.353,y+.247,.089,j%2?0xd5818a:0x992d43)
    }
  }
}

function seat(w:Chapel,g:Frame){
  w.body.wood.box(0x88704d,g,0,.509,0,2.158,.098,.576)
  for(const s of sides){
    w.body.wood.box(paint,g,.827*s,.261,0,.122,.516,.526)
    w.body.wood.box(paint,g,.827*s,.732,-.216,.081,.521,.092)
  }
  for(const y of [.764,.928])w.body.wood.box(paint,g,0,y,-.211,2.07,.124,.088)
  prop(rectangle(g,0,0,2.163,.581))
}

function kitchen(w:Chapel,plants:Plants){
  for(const [i,[x,n,k]] of [
    [163.611,81.89,3],[171.149,81.921,3],[178.912,81.941,5],
    [181.733,67.216,0],[181.822,61.97,1],[165.521,66.673,5],[150.148,101.165,2],
    [128.748,101.308,1],[129.026,96.984,0],[132.305,38.67,4],
    [293.501,90.356,5],[293.544,85.916,3],[291.075,108.067,1],[290.841,103.62,0],
    [323.437,56.921,6],[330.364,54.963,2],[402.267,41.853,4],[402.231,35.422,6],
    [263.207,-47.115,3],[281.579,-43.669,4],[274.21,-48.182,1],[273.863,-44.16,0],
    [149.74,-52.812,1],[149.626,-48.619,0],[173.562,-63.852,5],[183.776,-59.028,6],
    [121.004,-47.923,0],[120.783,-43.538,5],[120.81,-39.421,6]
  ].entries())plot(w.trim,turn(axis,x,n,1,0),5.41,3.966,k,741+i)
  for(const [i,[x,n]] of [[152.365,56.991],[157.005,56.991],[161.317,75.304],[175.156,75.354],
    [157.721,98.862],[162.296,98.86],[157.713,116.664],[162.274,116.647],
    [156.742,128.319],[163.131,128.323],[385.128,69.683],[385.089,77.771],
    [345.82,171.271],[351.126,171.271],[445.723,28.715],[445.738,37.133]].entries()){
    bay(w,plants,axis,x,.027,n,.852,i)
    prop(rectangle(axis,x,n,.749,.739))
  }
}

export function gardens(parent:Group){
  const w=new Chapel()
  const plants=plantings(w.trim.group)
  lawns(w)
  summer(w)
  tunnel(w,turn(axis,160,100.816,1,0),14.813,6)
  for(const [x,n,len,c] of [
    [152.669,83.165,7.36,0xd66d58],[154.191,95.911,6.189,0xe89c5e],[171.279,95.692,9.613,0xb25555],
    [151.341,120.576,9.871,0xd17c59],[181.031,120.682,12.964,0xb54d51],
    [160.744,145.376,6.528,0xeeae64],[162.435,88.583,9.731,0xd88b8c],
    [297.229,119.166,7.485,0xedc271],[329.058,48.688,7.526,0xd16f5b],
    [390.767,48.063,6.594,0xebc99b],[251.142,-57.48,8.517,0xcd724d],
    [183.829,-76.398,14.444,0xcf7557],[256.727,-71.861,10.928,0xc04165]
  ])border(w,turn(axis,x,n,1,0),len,c)
  kitchen(w,plants)
  for(const [x,n,s] of [[155,105,1],[171,113,1],[183.781,78.386,-1],[151.136,151.225,1],
    [303.482,108.372,-1],[343.914,157.322,1],[377,83.919,-1],[214.161,-53.943,1],[287.573,-71.312,1]]){
    seat(w,turn(axis,x,n,s,0))
  }
  const post=turn(axis,173.627,105.442,1,0)
  turnings(w.body.stone,cream,post,0,0,[[.031,.536],[.181,.548],[.28,.384],[.441,.292],
    [1.052,.186],[1.176,.352],[1.312,.425],[1.407,.634],[1.464,.633],[1.469,.048]],12)
  w.trim.iron.post(0x958655,post.point(0,0),1.481,1.502,.542,.547,20)
  for(let j=0;j<19;j++){
    const a=PI/18*j
    rod(w.trim.iron,paint,post.pos(.348*cos(a),1.503,.348*sin(a)),post.pos(.511*cos(a),1.503,.511*sin(a)),.009,4)
  }
  w.trim.iron.tri(0x423e2f,post.pos(-.284,1.504,0),post.pos(.299,1.504,0),post.pos(.109,1.932,0))
  prop(rectangle(post,0,0,.897,.897))
  plants.finish()
  finishDomestic(w.trim)
  w.body.finish(parent,'Haverne bag Bredgade',pt(273,52),422)
  w.trim.finish(parent,'Haverne · blomster',pt(273,52),283)
}
