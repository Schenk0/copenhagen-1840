import {type Frame,random} from '../geometry'
import {sides,type Work} from '../mason'
import {raised,rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {axis,engineHouse,face,local,westernGate} from './site'
import {boundaries,gatePillars} from './perimeter'
import {ash,blue,granite,sand} from './fabric'

const pearl=0xbeb39b,smoke=0x9d957d,oldOak=0x695a41

function urn(w:Work,g:Frame,x:number,h:number,n:number){
  const b=w.stone
  b.box(ash,g,x,h+.059,n,.631,.12,.631)
  turnings(b,sand,g,x,n,[
    [h+.113,.278],[h+.149,.283],[h+.179,.212],[h+.244,.148],[h+.294,.136],[h+.317,.197],
    [h+.362,.211],[h+.428,.309],[h+.567,.36],[h+.658,.363],[h+.712,.314],[h+.787,.227],
    [h+.882,.22],[h+.944,.298],[h+.999,.317],[h+1.049,.239],[h+1.134,.109],
    [h+1.153,.076],[h+1.207,.105],[h+1.288,.081],[h+1.388,.01],
  ],16)
  for(const s of sides){
    const p=(u:number,y:number)=>g.pos(x+s*u,h+y,n)
    for(const [x0,y0,u,t] of [[.263,.863,.452,.881],[.452,.881,.407,.731],[.407,.731,.367,.638]]){
      rod(b,ash,p(x0,y0),p(u,t),.039,6)
    }
  }
}

function westPier(body:Work,trim:Work,s:number){
  const [x,n]=local(gatePillars[s>0?1:0])
  const b=body.stone
  b.box(granite,axis,x,.19,n,1.311,.439,1.372)
  b.box(0x937861,axis,x,1.931,n,1.043,3.349,1.078)
  for(let i=0;i<9;i++){
    const g=face(x,n,x,n+1)
    const v=.412+i*.335
    trim.get('render').box(i%2?0xb99772:0xbd9c77,g,0,v+.165,0,1.167,.311,1.155)
  }
  for(const [y,width,h] of [[.429,1.312,.153],[.567,1.225,.133],[3.327,1.239,.163],
    [3.527,1.178,.31],[3.728,1.359,.146],[3.824,1.44,.093],[3.91,1.278,.14]]){
    b.box(y===3.91?ash:sand,axis,x,y,n,width,h,width)
  }
  urn(trim,axis,x,3.974,n)
  // Leaves folded back along the inside of the garden boundary.
  const gate=face(x+.436,westernGate*s,x+1.436,westernGate*s)
  for(const z of [.244,1.896,2.073])body.wood.box(oldOak,gate,1.287,z,0,2.464,.162,.126)
  for(let i=0;i<=14;i++){
    const u=.084+i*.172
    const top=2.201+.372*(i/14)**2
    body.wood.box(0x65593e,gate,u,top*.5+.086,.067,.107,top-.134,.119)
    trim.iron.post(blue,gate.point(u,.067),top+.01,top+.138,.066,.01,4)
  }
  for(const z of [.244,1.897])trim.iron.box(blue,gate,.394,z,-.087,.739,.072,.054)
  rod(trim.wood,oldOak,gate.pos(.151,.238,-.126),gate.pos(2.427,1.898,-.126),.073,5)
}

function render(b:Work,t:Work,g:Frame,d:number){
  const x=d/2
  b.get('render').box(0xc9b99b,g,x,1.189,0,d+.157,2.347,.408)
  b.stone.box(granite,g,x,.124,0,d+.179,.28,.483)
  b.stone.box(sand,g,x,2.324,0,d+.214,.109,.532)
  const n=Math.max(1,Math.floor(d/.682))
  for(let i=0;i<n;i++)t.stone.box(ash,g,(i+.5)*d/n,2.423,0,d/n-.006,.103,.58)
  const count=Math.max(1,Math.floor(d/3.907))
  for(let i=0;i<=count;i++){
    const u=i*d/count
    b.get('render').box(0xc4b296,g,u,1.129,-.134,.561,2.214,.47)
    b.stone.box(ash,g,u,2.261,-.169,.612,.134,.452)
  }
}

function fence(b:Work,t:Work,g:Frame,d:number,rng:()=>number){
  const bays=Math.max(1,Math.round(d/2.655)),w=d/bays
  for(const y of [.329,1.46])b.wood.box(smoke,g,d/2,y,-.031,d,.111,.077)
  for(let j=0;j<=bays;j++){
    const x=j*w
    b.wood.box(smoke,g,x,.996,0,.148,1.997,.188)
    t.wood.box(pearl,g,x,1.991,0,.201,.086,.211)
    t.wood.post(pearl,g.point(x,0),2.026,2.177,.132,.029,5)
    if(j===bays)break
    for(let i=1;i<=12;i++){
      const u=x+w*i/13
      const top=1.693+.152*(i/6.5-1)**2+.083*rng()
      const c=rng()<.15?smoke:pearl
      const wood=b.wood
      wood.box(c,g,u,top*.5+.043,.042,.087,top-.089,.076)
      const peak=g.pos(u,top+.138,.032)
      const tip=[g.pos(u-.044,top,.08),g.pos(u+.044,top,.08),g.pos(u+.044,top,.004),g.pos(u-.044,top,.004)]
      for(let k=0;k<4;k++)t.wood.tri(c,tip[k],tip[(k+1)%4],peak)
    }
  }
}

function engineHouseAt(b:Work,t:Work){
  const {l,r,b:bottom,t:top}=engineHouse
  const w=r-l,d=top-bottom,x=.5*(l+r),n=.5*(top+bottom)
  const eaves=3.12
  b.get('straw').box(0xc8ad7b,axis,x,eaves*.5,n,w,eaves,d)
  b.stone.box(granite,axis,x,.157,n,w+.09,.357,d+.112)
  b.stone.box(ash,axis,x,3.098,n,w+.261,.162,d+.237)
  for(const s of sides){
    const g=face(x,n+d*s*.5,x+s,n+d*s*.5)
    const colour=s>0?0x3e5548:0x544d37
    for(const u of [-1.483,1.483]){
      b.wood.box(0x262925,g,u,1.393,.063,2.394,2.752,.135)
      for(let i=-6;i<=6;i++){
        const v=u+i*.174
        t.wood.box(colour,g,v,1.349,.124,.167,2.537,.073)
      }
      for(const a of [-1,1]){
        for(const y of [.477,2.326]){
          t.iron.box(0x302d28,g,u+.719*a,y,.171,.884,.091,.037)
          t.iron.post(blue,g.point(u+a*.971,.187),y-.079,y+.12,.04,.04)
        }
        raised(t.iron,blue,g,u+.097*a,1.393,.172,.12,.167,.032,.011)
        t.wood.box(colour,g,u+a*1.168,1.379,.173,.123,2.764,.126)
      }
      t.wood.box(colour,g,u,2.691,.173,2.486,.148,.127)
    }
    const a=axis.pos(l-.242,eaves+.049,n+s*(d/2+.24))
    const z=axis.pos(r+.242,eaves+.049,n+s*(d/2+.24))
    const crest=axis.pos(x+s*1.113,4.928,n)
    b.roof.quad(0x4a4240,a,axis.pos(x-1.113,4.928,n),axis.pos(x+1.113,4.928,n),z,3.57,1.41)
    b.roof.tri(0x4a4240,axis.pos(x+s*(w/2+.242),eaves+.049,bottom-.24),crest,
      axis.pos(x+s*(w/2+.242),eaves+.049,top+.24),[0,0],[1.189,1.521],[2.49,0])
  }
}

export function walls(b:Work,t:Work){
  const rng=random(1752)
  for(const s of sides)westPier(b,t,s)
  for(const {g,length,wall} of boundaries){
    if(wall)render(b,t,g,length)
    else fence(b,t,g,length,rng)
  }
  engineHouseAt(b,t)
}
