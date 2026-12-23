import {DoubleSide,MeshLambertMaterial} from 'three'
import {Batch,random,type Frame} from '../geometry'
import {sides,type Work} from '../mason'
import {paint} from '../materials'
import {raised,rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {ash,blue,granite,sand} from './fabric'
import {axis,face,tau} from './site'
import {stones} from './burials'

const inscriptions={
  brandt:['I. H. BRANDT','FAMILIEBEGRAVELSE'],
  koch:['Hans Christian Koch','1710   ·   1779','Else Beniamin Koch','1705   ·   1797'],
  erasmy:['Edle Johanne','Margrethe Erasmy','15 DEC. 1835'],
}

function ledger(t:Work,g:Frame,wide:number,depth:number,name:keyof typeof inscriptions){
  const lines=inscriptions[name]
  const map=paint(320,512,ctx=>{
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.font=name==='erasmy'?'italic 22px Georgia, serif':'small-caps bold 22px Georgia, serif'
    ctx.fillStyle=ctx.strokeStyle='#4b3726'
    ctx.lineWidth=2
    if(name==='erasmy'){
      ctx.beginPath()
      ctx.ellipse(160,256,146,224,0,0,tau)
      ctx.stroke()
    }else ctx.strokeRect(21,27,278,458)
    lines.forEach((s,i)=>ctx.fillText(s,160,262+(i-.5*(lines.length-1))*42,243))
  })
  const b=new Batch(),p=(s:number,k:number)=>g.pos(s*wide*.5,.249,k*depth*.5)
  b.quad(0xffffff,p(-1,-1),p(-1,1),p(1,1),p(1,-1))
  b.mesh(t.group,new MeshLambertMaterial({map,side:DoubleSide,alphaTest:.262}),false)
  if(name!=='brandt')return
  // The concession of 1837 included a paling. The later monument of
  // Johann Heinrich Brandt would not be put up until 1849.
  for(const s of sides){
    for(const k of sides){
      t.stone.post(0xd8d0b9,g.point((wide*.5-.079)*s,(depth*.5-.097)*k),.232,.257,.059,.059,10)
    }
    const a=wide*.5+.416,d=depth*.5+.411
    const f=(u:number,z:number,y:number)=>g.pos(u,y,z)
    for(const h of [.129,.681]){
      rod(t.iron,blue,f(s*a,-d,h),f(s*a,d,h),.019,5)
      rod(t.iron,blue,f(-a,s*d,h),f(a,s*d,h),.019,5)
    }
    for(let i=0;i<12;i++){
      const q=g.point(a*s,d*(2*i/12-1))
      t.iron.post(blue,q,.046,.794,.014,.014,5)
      t.iron.post(blue,q,.794,.863,.027,.001,5)
    }
    for(let i=1;i<10;i++){
      const q=g.point(a*(2*i/10-1),d*s)
      t.iron.post(blue,q,.046,.794,.014,.014,5)
      t.iron.post(blue,q,.794,.863,.027,.001,5)
    }
  }
}

function crown(t:Work,g:Frame,c:number,h:number,shape:'head'|'urn'|'obelisk'){
  const b=t.stone
  if(shape==='head'){
    raised(b,c,g,0,h*.5+.264,-.107,.523,h,.176,.025)
    raised(b,ash,g,0,h*.5+.264,.063,.364,h*.821,.017,.007)
    b.box(c,g,0,h+.269,-.014,.612,.103,.248)
    for(const s of sides)rod(b,c,g.pos(0,h+.491,0),g.pos(.332*s,h+.284,0),.064)
    return
  }
  b.box(c,g,0,h*.5+.242,0,.479,h,.387)
  b.box(ash,g,0,h+.246,0,.574,.108,.504)
  if(shape==='obelisk'){
    turnings(b,c,g,0,0,[[h+.283,.273],[h+.327,.259],[h+1.068,.172],[h+1.221,.009]],4,Math.PI*.25)
  }else{
    turnings(b,sand,g,0,0,[[h+.287,.171],[h+.322,.167],[h+.388,.088],[h+.455,.137],[h+.513,.197],
      [h+.69,.21],[h+.752,.091],[h+.821,.147],[h+.869,.109],[h+.941,.034]],10)
  }
}

export function graves(b:Work,t:Work){
  const rng=random(1696)
  for(const {x,n,length,width,shape,family} of stones){
    const c=family?0xa67051:[ash,granite,0xb49b7e,0x966b51,0x9a8f7a][Math.floor(rng()*5)]
    const high=family?.246:.128+.113*rng()
    b.stone.box(c,axis,x,high*.5,n,length,high,width)
    if(shape==='ledger'){
      const g=face(x,n,x,n-1)
      ledger(t,g,width,length,family)
      continue
    }
    const u=x-length*.5+.263
    const f=face(u,n,u,n-1)
    if(shape==='flat'){
      b.stone.box(c,axis,x,high+.022,n,length-.087,.058,width-.072)
      continue
    }
    if(shape==='wood'){
      const h=.68+.613*rng()
      const oak=rng()<.5?0x695a41:0x9b947d
      t.wood.box(oak,f,0,h*.5+.146,0,.077,h,.073)
      t.wood.box(oak,f,0,h-.107,.026,.574,.081,.071)
      if(rng()<.6)b.wood.box(0x675133,f,0,h-.321,.039,.334,.133,.037)
    }else crown(t,f,c,.38+rng()*.573,shape)
  }
}
