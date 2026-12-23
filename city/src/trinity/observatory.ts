import * as T from 'three'
import {along, Batch, frame, random, type Frame} from '../geometry'
import {paint} from '../materials'
import {type Work,sides} from '../mason'
import {raised,rod} from '../moulding'
import {gold,gunmetal,lead,sphere,turnings} from './carving'
import {deck,observatory as f,pavilion,polar,ring,stair,tangent,tau} from './site'

function platform(b:Work,fine:Work){
  const inner=stair.inner,outer=stair.outer
  const gap=stair.opening-8,end=stair.end-8
  const rand=random(1693)
  const segment=(a:number,d:number,r:number,s:number,steps:number)=>{
    for(let i=0;i<steps;i++){
      const left=a+(d-a)*i/steps,right=a+(d-a)*(i+1)/steps
      const slab=[0xafaa9d,0xb6aea1,0xaba699,0xbbb2a4,0xb5ab9d][Math.floor(rand()*5)]
      b.stone.quad(slab,polar(left,deck,r),polar(left,deck,s),polar(right,deck,s),polar(right,deck,r))
      b.get('whitewash').quad(0xe4dacc,polar(left,deck-.29,r),polar(left,deck-.29,s),polar(right,deck-.29,s),polar(right,deck-.29,r))
      fine.stone.quad(0x756e63,polar(left,deck+.002,r),polar(left,deck+.002,s),polar(left+.00035,deck+.002,s),polar(left+.00035,deck+.002,r))
      fine.stone.quad(0x786f63,polar(left,deck+.002,r),polar(left,deck+.002,r+.009),polar(right,deck+.002,r+.009),polar(right,deck+.002,r))
    }
  }
  const rings=[1.926,2.58,3.18,3.83,inner,4.944,5.51,outer,6.661,7.228,7.854]
  for(let i=1;i<rings.length;i++){
    const r=rings[i-1],s=rings[i]
    const divisions=36+6*i
    if(r>=inner&&s<=outer)segment(end,1+gap,r,s,Math.round(divisions*(1+gap-end)))
    else segment(0,1,r,s,divisions)
  }

  for(const r of [inner,outer]){
    for(let i=0;i<8;i++){
      const a=gap+(end-gap)*i/8,d=gap+(end-gap)*(i+1)/8
      b.stone.quad(0x8c8271,polar(a,deck-.29,r),polar(a,deck,r),polar(d,deck,r),polar(d,deck-.29,r))
      for(const h of [.46,1.04])rod(b.iron,gunmetal,polar(a,deck+h,r),polar(d,deck+h,r),.032)
      if(i%2===0)b.iron.post(gunmetal,ring(a,r),deck-.04,deck+1.08,.037)
    }
    b.iron.post(gunmetal,ring(end,r),deck-.04,deck+1.09,.042)
  }
  b.stone.quad(0x8c8271,polar(gap,deck-.29,inner),polar(gap,deck,inner),polar(gap,deck,outer),polar(gap,deck-.29,outer))
  for(const h of [.46,1.04])rod(b.iron,gunmetal,polar(gap,deck+h,inner),polar(gap,deck+h,outer),.032)
}

type Pen=CanvasRenderingContext2D
function scroll(g:Pen,x:number,y:number,r:number,phase:number,direction:number){
  g.beginPath()
  g.moveTo(x+r*Math.cos(phase),y+r*Math.sin(phase))
  for(let i=1;i<=53;i++){
    const angle=phase+direction*i/53*9.34
    const radius=r*(1-.934*i/53)
    g.lineTo(x+Math.cos(angle)*radius,y+Math.sin(angle)*radius)
  }
  g.stroke()
}

function arms(g:Pen,date:boolean){
  g.beginPath()
  g.arc(128,168,74,.43,tau-.43)
  g.moveTo(143,91)
  g.lineTo(69,157)
  g.lineTo(185,157)
  g.moveTo(143,91)
  g.lineTo(143,219)
  g.stroke()
  g.textAlign='center'
  g.font='bold 62px Georgia, serif'
  g.fillText('R',30,152)
  g.fillText('F',212,149)
  if(date){
    g.fillText('16',32,219,65)
    g.fillText('43',223,219,65)
  }else g.fillText('P',207,219)
  g.beginPath()
  g.moveTo(65,81)
  g.quadraticCurveTo(132,90,190,81)
  g.bezierCurveTo(193,34,168,25,128,26)
  g.bezierCurveTo(74,26,58,43,65,81)
  g.moveTo(128,4)
  g.lineTo(128,54)
  g.moveTo(111,16)
  g.lineTo(145,16)
  g.stroke()
  for(let i=0;i<5;i++){
    const x=77+25*i
    g.beginPath()
    g.moveTo(x-9,48-i%2*4)
    g.lineTo(x,69)
    g.lineTo(x+9,48-i%2*4)
    g.stroke()
  }
}

function ironwork(){
  return paint(2048,256,g=>{
    g.strokeStyle=g.fillStyle='#48443b'
    g.lineWidth=7.15
    g.lineCap='round'
    for(let k=0;k<8;k++){
      g.save()
      g.translate(k*256,0)
      if(k===0||k===1)arms(g,k===0)
      else for(const s of sides){
        g.save()
        g.translate(128,128)
        g.scale(s,1)
        if(k===2||k===5||k===7){
          for(let j=0;j<3;j++){
            const phase=k===7?.62:.382
            scroll(g,50,82-j*82,49,phase,1)
            if(k===5)scroll(g,10,109-j*81,18,-phase,-1)
          }
          g.beginPath()
          g.moveTo(117,-117)
          g.bezierCurveTo(97,-42,80,40,120,117)
          g.stroke()
        }else{
          for(const d of sides){
            g.beginPath()
            g.moveTo(0,-120)
            g.bezierCurveTo(130,-117,110,-92,-27,-10)
            g.bezierCurveTo(-85,31,-81,89,0,120)
            g.stroke()
            g.scale(1,-1)
            scroll(g,98,95,24,.679,-1)
            scroll(g,94,0,25,.786,d)
          }
          if(k===3||k===6){
            g.beginPath()
            g.moveTo(51,-109)
            g.lineTo(-56,108)
            g.stroke()
          }
        }
        g.restore()
      }
      g.restore()
    }
  },8)
}

function fincke(b:Work,fine:Work){
  const r=7.697, lower=deck+.089,upper=deck+1.183
  const lace=new Batch()
  const cipher=[0,7,15,23,30,38,46]
  for(let i=0;i<54;i++){
    const t=i/54,u=(i+1)/54
    const at=(a:number,h:number)=>polar(a,h,r)
    const mark=cipher.indexOf(i)
    const code=mark<0?2+(5*i+Math.floor(i/7))%6:mark%3===0?0:1
    const a=at(t,lower),d=at(t,upper),e=at(u,upper),q=at(u,lower)
    const x=(code+.003)/8,z=(code+1-.003)/8
    lace.tri(0xffffff,a,d,e,[x,0],[x,1],[z,1])
    lace.tri(0xffffff,a,e,q,[x,0],[z,1],[z,0])
    const wide=i%3===0
    const f=tangent(t,r)
    b.iron.box(gunmetal,f,0,deck+.607,0,wide?.049:.031,1.251,.062)
    for(const y of [lower,upper])rod(b.iron,gunmetal,at(t,y),at(u,y),.027,6)
    if(wide){
      b.iron.box(gunmetal,f,0,deck+.095,0,.088,.212,.126)
      sphere(fine.iron,0x625747,f,0,upper+.052,0,.049,7,.068)
    }
    for(const y of [.156,.633,1.114])fine.iron.box(0x5d5648,f,0,deck+y,0,.079,.065,.09)
  }
  const metal=new T.MeshStandardMaterial({map:ironwork(),alphaTest:.395,side:T.DoubleSide,roughness:.613,metalness:.515})
  metal.userData.silhouette=true
  const mesh=lace.mesh(b.group,metal)
  if(mesh)mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:metal.map,alphaTest:.395,side:T.DoubleSide})
}

function shutters(b:Work,face:Frame,x:number,door=false){
  const w=door?.957:.469
  const h=door?2.05:1.266
  const y=deck+(door?1.06:1.307)
  raised(b.wood,0x5b4834,face,x,y,.016,w+.169,h+.189,.082,.026)
  for(const s of sides){
    const u=x+s*w*.25
    b.wood.box(0x615039,face,u,y,.111,w*.48,h,.057)
    for(let i=-1;i<=1;i++)b.wood.box(0x626046,face,u+i*w*.154,y,.157,w*.143,h-.012,.048)
    for(const c of sides)b.iron.box(gunmetal,face,u,y+c*h*.337,.193,w*.454,.048,.027)
    b.iron.box(gunmetal,face,u-s*w*.169,y-.141,.197,.038,.129,.054)
  }
}

function meridian(b:Work,middle:Work,fine:Work){
  const {apothem,extent,halfWidth:w}=pavilion
  const r=apothem/Math.cos(Math.PI/8)
  const y=deck+2.493
  const wall=0xcab98f
  const roof=b.get('sheet')
  turnings(b.wood,wall,f,0,0,[[deck-.01,r],[y,r],[y+.016,r+.136],[y+.149,r+.136]],8,Math.PI/8)
  turnings(roof,0x73756a,f,0,0,[[y+.146,r+.164],[y+.217,r+.135],[y+.766,.278],[y+.817,0]],8,Math.PI/8)
  for(let i=0;i<8;i++){
    const a=(i-.5)*tau/8,d=a+tau/8
    const p=f.point(Math.cos(a)*r,Math.sin(a)*r),q=f.point(Math.cos(d)*r,Math.sin(d)*r)
    const face=along(q,p)
    const w=2*r*Math.sin(Math.PI/8)
    middle.wood.box(0x917456,face,w*.5,deck+.133,0,w,.242,.158)
    middle.wood.box(0xa38d6a,face,w*.5,y-.104,0,w,.132,.122)
    if(i===2||i===6)continue
    for(let j=0;j<12;j++)middle.wood.box(wall,face,w*(j+.5)/12,deck+1.274,.018,w/12-.006,2.328,.045)
    if(i===0||i===4)shutters(fine,face,w*.5,true)
    rod(middle.iron,lead,f.pos(Math.cos(a)*(r+.143),y+.214,Math.sin(a)*(r+.143)),f.pos(Math.cos(a)*.183,y+.779,Math.sin(a)*.183),.022,5)
  }
  for(const s of sides){
    const lo=1.69,far=extent
    const range=far-lo
    const end=frame(f.point(0,s*far),f.dx*s,f.dz*s)
    b.wood.box(0xc3b08d,end,0,deck+1.102,-range*.5,w*2,2.203,range)
    for(const side of sides){
      const x=w*side
      const face=along(end.point(x,side<0?-range:0),end.point(x,side<0?0:-range))
      middle.wood.box(0x927756,face,range*.5,deck+.102,0,range,.203,.155)
      for(let j=0;j<19;j++)middle.wood.box(wall,face,range*(j+.5)/19,deck+1.144,.021,range/19-.007,1.975,.044)
      shutters(fine,face,1.387)
    }
    for(let i=0;i<20;i++)middle.wood.box(wall,end,w*(2*(i+.5)/20-1),deck+1.112,.022,w*.1-.005,2.166,.041)
    for(const n of [-.013,-range]){
      middle.wood.box(0x897456,end,0,deck+.097,n,w*2+.117,.178,.142)
      middle.wood.box(0x9d8163,end,0,deck+2.181,n,w*2+.171,.129,.15)
    }
    // Shuttered slot across the end wall and roof on the meridian.
    shutters(fine,end,0)
    const at=(x:number,n:number)=>end.pos(x,deck+2.28-n*.108,n)
    for(const side of sides){
      const x=(w+.123)*side
      roof.quad(0x62665e,at(.277*side,.128),at(.277*side,-range),at(x,-range),at(x,.128),1.427,range)
      rod(middle.iron,lead,at(x,.139),at(x,-range),.048)
    }
    b.wood.box(0x7d694b,end,0,deck+2.321,.027,.689,.208,.228)
    roof.quad(0x43483f,at(-.285,.139),at(-.285,-range),at(.285,-range),at(.285,.139),.551,range)
    for(const side of sides)rod(middle.iron,lead,at(.259*side,.149),at(.259*side,-range),.048)
  }
  // Noon signal staff, bare in the early morning.
  b.wood.post(0x8f7353,f.point(1.386,.781),deck+1.811,deck+7.86,.078,.043,9)
  sphere(middle.iron,gold,f,1.386,deck+7.89,.781,.079)
  rod(middle.wood,0x705632,f.pos(1.318,deck+2.587,.802),f.pos(1.331,deck+7.848,.802),.011)
  b.get('red').box(0xa58361,f,-1.685,deck+2.732,-.78,.41,2.59,.48)
  b.stone.box(0xa58c72,f,-1.685,deck+3.983,-.78,.514,.151,.591)
}

export function observatoryRoof(main:Work,middle:Work,fine:Work){
  platform(main,fine)
  fincke(main,fine)
  meridian(main,middle,fine)
}
