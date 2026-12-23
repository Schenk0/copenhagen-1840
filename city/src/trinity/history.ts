import * as T from 'three'
import {along,Batch,frame,random,type Frame,type P} from '../geometry'
import {type Work,sides} from '../mason'
import {paint} from '../materials'
import {raised,rod} from '../moulding'
import {archTop,gold,gunmetal,mould,outline,pointed,sphere} from './carving'
import {clockTurn,core,floor,inside,partition,ring,tangent,tau} from './site'

function paper(b:Work,f:Frame,x:number,h:number,n:number,library:boolean){
  const map=paint(768,892,g=>{
    g.fillStyle='#efe0c2'
    g.fillRect(0,0,768,892)
    g.lineWidth=7
    g.fillStyle=g.strokeStyle='#51412e'
    g.strokeRect(21,23,726,846)
    g.lineWidth=2
    g.strokeRect(32,34,704,824)
    g.font='94px Maguntia, Georgia, serif'
    g.textBaseline='middle'
    g.textAlign='center'
    g.fillText(library?'Universitets-Bibliotheket':'Det runde Taarn',384,165,638)
    g.fillRect(207,239,354,5)
    const lines=library?
      ['Til Udlaan alle Søgnedage','fra Klokken 11 til 1.','For Læsende og til Aflevering','af Bøger fra 11 til 2.']:
      ['Adgang til','den øverste Deel','hver Onsdag og Løverdag','fra Klokken 12 til 1.']
    g.font='64px Maguntia, Georgia, serif'
    lines.forEach((s,j)=>g.fillText(s,384,348+j*111,603))
    g.fillRect(295,791,178,4)
  },17)
  const w=.43,z=.533
  raised(b.wood,0x603e27,f,x,h,n,w+.114,z+.116,.059,.021)
  const face=new Batch()
  face.quad(0xe4ccab,f.pos(x+w/2,h-z/2,n+.062),f.pos(x+w/2,h+z/2,n+.062),f.pos(x-w/2,h+z/2,n+.062),f.pos(x-w/2,h-z/2,n+.062))
  face.mesh(b.group,new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.89}),false)
  for(const s of sides)for(const d of sides)sphere(b.iron,0x866742,f,x+s*w*.452,h+d*z*.455,n+.063,.009,6)
}

function knocker(b:Work,f:Frame,x:number,h:number,n:number){
  const bronze=0x9b713a
  const p=f.pos
  sphere(b.iron,bronze,f,x,h,n,.069,8,.097)
  sphere(b.iron,0xb17b34,f,x,h-.019,n+.047,.037,8,.028)
  for(const s of sides){
    sphere(b.iron,0x49391f,f,x+s*.026,h+.009,n+.063,.011,5)
    sphere(b.iron,bronze,f,x+s*.046,h+.068,n+.043,.021,7)
    for(let i=0;i<5;i++){
      const a=i/4*Math.PI
      const u=x+s*(.017+.051*Math.sin(a))
      const y=h+.086*Math.cos(a)
      rod(b.iron,bronze,p(u,y,n+.027),p(u+(u-x)*.281,y-.03,n+.049),.019,5)
    }
  }
  outline(b.iron,0xb98a42,f,x,h-.097,n+.091,.059,.062,.013,12)
}

function porter(b:Work){
  const t=partition.turn
  const g=along(ring(t,core),ring(t,inside))
  const w=inside-core, x=w*.5, half=partition.width*.5
  const low=floor(t), h=2.303, top=low+h, rise=.391
  const c=0xe9d9b8,oak=0x67472e
  const arch=pointed(g,x,top,half,rise)
  const stone=b.get('whitewash')
  for(const s of sides){
    const u=x+s*(x+half)*.5
    stone.box(c,g,u,low+1.548,-.086,x-half,3.346,.21)
    const door=x+s*half
    b.wood.box(0x87664a,g,door,low+h*.5,.014,.134,h,.316)
    b.wood.box(0x88664a,g,door,top,.035,.231,.182,.359)
    b.stone.box(0xaa9e87,g,door,low+.137,.029,.253,.309,.356)
    const q=frame(g.point(door,.109),-g.dz*s,g.dx*s)
    const leaf=1.074
    const centre=-leaf*.5*s
    b.wood.box(oak,q,centre,low+h*.497,0,leaf,h-.021,.157)
    for(const n of sides){
      for(const y of [.435,1.158,1.879]){
        raised(b.wood,0x39271a,q,centre,low+y,n*.064,.862,.559,n*.042,.019)
        const f=frame(q.point(centre,n*.099),n*q.dx,n*q.dz)
        raised(b.wood,0x775438,f,0,low+y,0,.752,.454,.058,.031)
      }
    }
    for(const y of [.287,2.067])b.iron.box(gunmetal,q,-.241*s,low+y,.131,.483,.072,.062)
    const room=frame(q.point(-.928*s,0),q.dx*s,q.dz*s)
    knocker(b,room,0,low+1.379,.126)
  }
  for(const n of [.016,-.19])archTop(stone,c,arch,n,low+3.263,18)
  mould(b.wood,0x927453,arch,[[0,-.196],[0,.056],[.093,.067],[.119,.031]],18)
  for(let i=0;i<18;i++){
    const a=arch(i/9-1,0,.01),d=arch((i+1)/9-1,0,.01)
    b.wood.tri(0x654325,g.pos(x,top,.01),a,d)
  }
  b.wood.box(0x936b47,g,x,top-.009,-.058,partition.width+.319,.119,.342)
  paper(b,tangent(t-.543,-inside+.03),0,low+1.342,.017,false)
}

// The eighteenth-century machine was hand-driven, showing the six inner
// planets about the Sun. The twentieth-century clock drive is absent.
function planetarium(b:Work){
  const g=along(ring(clockTurn,core),ring(clockTurn,inside))
  const low=floor(clockTurn)
  const w=inside-core,x=w/2,rx=1.846
  const spring=low+2.181,rise=.752
  const walling=b.get('whitewash')
  const cut=pointed(g,x,spring,rx,rise)
  for(const s of sides)walling.box(0xf1dfc2,g,x+s*(rx+x)*.5,(34.536+low-.134)*.5,-.098,x-rx,34.536-low+.134,.291)
  for(const n of [.037,-.241])archTop(walling,0xead8b9,cut,n,34.536,20)
  mould(walling,0xf6e5c4,cut,[[0,-.239],[0,.039],[.137,.085],[.232,.026]],20)
  const h=low+4.092,r=.938
  raised(b.wood,0x32281b,g,x,h,.058,2.173,2.154,.121,.046)
  raised(b.wood,0x855634,g,x,h,.126,2.041,2.041,.063,.029)
  const face=paint(1024,1024,pen=>{
    const rnd=random(1737)
    const dusk=pen.createRadialGradient(512,512,0,512,512,482)
    dusk.addColorStop(0,'#1c3551')
    dusk.addColorStop(.71,'#293b51')
    dusk.addColorStop(1,'#0e2031')
    pen.fillStyle=dusk
    pen.fillRect(0,0,1024,1024)
    for(let i=0;i<480;i++){
      const a=rnd()*tau,r=Math.sqrt(rnd())*462
      const x=512+Math.cos(a)*r,y=512+Math.sin(a)*r
      const w=1.31+Math.pow(rnd(),4)*5.92
      pen.fillStyle=i%4===0?'#ead9b7':'#98a4aa'
      pen.beginPath()
      for(let j=0;j<8;j++){
        const d=(j%2?.28:1)*w
        pen.lineTo(x+d*Math.cos(j*tau/8),y+d*Math.sin(j*tau/8))
      }
      pen.fill()
    }
    pen.lineWidth=3.1
    pen.strokeStyle='#ccae6f'
    pen.fillStyle='#d9bf86'
    pen.font='36px Georgia, serif'
    pen.textAlign='center'
    for(let i=1;i<=6;i++){
      pen.beginPath()
      pen.arc(512,512,69*i,0,tau)
      pen.stroke()
    }
    for(let i=0;i<240;i++){
      const a=i*tau/240
      const e=i%20?i%5?495:489:478
      pen.beginPath()
      pen.moveTo(512+Math.cos(a)*504,512+Math.sin(a)*504)
      pen.lineTo(512+Math.cos(a)*e,512+Math.sin(a)*e)
      pen.stroke()
    }
    const zodiac=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capric.','Aquarius','Pisces']
    zodiac.forEach((symbol,i)=>{
      pen.save()
      pen.translate(512,512)
      pen.rotate((i+.5)*tau/12)
      pen.fillText(symbol,0,-439,213)
      pen.restore()
    })
  },14)
  const dial=new Batch()
  dial.quad(0xffffff,g.pos(x+r,h-r,.193),g.pos(x+r,h+r,.193),g.pos(x-r,h+r,.193),g.pos(x-r,h-r,.193))
  dial.mesh(b.group,new T.MeshStandardMaterial({map:face,roughness:.687,side:T.DoubleSide}),false)
  outline(b.iron,0xc7994e,g,x,h,.226,r,r,.031,48)
  const hues=[0xafa28e,0xd4a365,0x7d90a1,0xc66741,0xba8761,0xceb292]
  ;[.48,2.741,4.657,3.862,.395,5.841].forEach((a,i)=>{
    const u=x+Math.sin(a)*(i+1)*.126, y=h+Math.cos(a)*(i+1)*.126
    rod(b.iron,0x9f723d,g.pos(x,h,.247),g.pos(u,y,.263),.011,5)
    sphere(b.iron,hues[i],g,u,y,.278,.029+i*.004,8)
    if(i===5)outline(b.iron,gold,g,u,y,.278,.088,.021,.009)
  })
  sphere(b.iron,gold,g,x,h,.312,.101,10)
  for(let i=0;i<12;i++){
    const a=i*tau/12
    rod(b.iron,gold,g.pos(x,h,.321),g.pos(x+.127*Math.sin(a),h+.127*Math.cos(a),.31),.013,5)
  }
  for(const s of sides){
    b.wood.box(0x8c6438,g,x+s*1.039,h,.152,.096,2.212,.159)
    b.wood.box(0x8c6438,g,x,h+s*1.051,.138,2.211,.107,.173)
    for(const d of sides)sphere(b.iron,0xbb9348,g,x+1.04*s,h+d*1.05,.234,.045)
  }
  rod(b.iron,0xac8740,g.pos(x-1.026,h-.86,.223),g.pos(x-1.117,h-1.123,.281),.043)
  rod(b.wood,0x5f4329,g.pos(x-1.117,h-1.123,.271),g.pos(x-1.117,h-1.123,.463),.049)
}

function stones(b:Work){
  // The stones left at the tower in 1832 stood in the light wells, on
  // both sides of the library door. Their sequence is conjectural.
  const sequence=[3.75,3.875,4.125,4.25,4.375,4.625,4.875,5.125]
  const rng=random(1807)
  const hues=[0x9f9686,0xa18b72,0x797267,0xb0977e]
  sequence.forEach((t,i)=>{
    const f=tangent(t,6.469)
    const h=floor(t)+.513
    const height=.831+rng()*.774,w=.267+rng()*.232
    const form:P[]=[[-.956,0],[-1,.211],[-.893,.774],[-.649,.889],[.029,1],[.716,.89],[.911,.683],[1,.082],[.742,0]]
    const back=(j:number,n:number)=>f.pos(w*form[j][0],h+height*form[j][1],n)
    for(let j=0;j<form.length;j++){
      const next=(j+1)%form.length
      const c=hues[i%hues.length]
      b.stone.tri(c,back(j,-.156),f.pos(0,h+height*.472,-.198),back(next,-.156))
      b.stone.tri(c,back(next,.149),f.pos(0,h+height*.472,.17),back(j,.149))
      b.stone.quad(c,back(j,-.156),back(j,.149),back(next,.149),back(next,-.156))
    }
    b.wood.box(0x60452e,f,0,h-.065,0,w*2+.128,.136,.47)
    b.wood.box(0x423324,f,0,h-.171,0,w*2+.182,.109,.527)
    for(const s of sides){
      const X=s*.431*w
      for(let j=0;j<7;j++){
        const y=h+height*(.123+j*.094)
        rod(b.stone,0x615444,f.pos(X,y,-.217),f.pos(X+s*.011,y+.087,-.216),.007,4)
        const branch=rng()>.5?1:-1
        rod(b.stone,0x615444,f.pos(X,y+.03,-.217),f.pos(X+branch*.039,y+.073,-.217),.006,4)
      }
    }
  })
}

export function collections(b:Work){
  const f=tangent(0,-inside+.021)
  paper(b,f,-.491,floor(4.5)+1.55,.206,true)
  porter(b)
  planetarium(b)
  stones(b)
}
