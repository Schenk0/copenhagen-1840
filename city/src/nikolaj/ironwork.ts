import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,type Frame,type P} from '../geometry'
import {paint} from '../materials'
import {rod} from '../moulding'
import {type Tower,wrought} from './masonry'

const tau=Math.PI*2

export function railing(b:Batch,g:Frame,l:number,r:number,y:number,n:number,h:number,bays:number,ornate=false){
  const step=(r-l)/bays
  const p=(u:number,z:number)=>g.pos(u,y+z,n)
  for(const z of [.114,h-.151,h]){
    b.box(wrought,g,(l+r)*.5,y+z,n,r-l,z===h?.045:.023,z===h?.067:.037)
  }
  for(let i=0;i<=bays;i++){
    const u=l+step*i
    b.box(wrought,g,u,y+h*.49,n,.043,h*1.03,.047)
    b.box(0x706459,g,u,y+.066,n,.099,.098,.109)
    if(i===bays)continue
    if(ornate){
      for(const s of [-1,1]){
        const curve=(a:number)=>{
          const dx=Math.cos(a)*step*.46
          return p(u+step*.5+s*dx,h*.5+Math.sin(a)*(.5*h-.18))
        }
        let edge=curve(-Math.PI*.5)
        for(let j=1;j<=7;j++){
          const next=curve(Math.PI*(j/7-.5))
          rod(b,wrought,edge,next,.014,4)
          edge=next
        }
      }
      continue
    }
    const divisions=Math.max(2,Math.round(step/.218))
    for(let k=1;k<divisions;k++){
      b.box(wrought,g,u+k*step/divisions,y+h*.5,n,.019,h-.126,.023)
    }
  }
}

function dial(){
  const map=paint(768,768,g=>{
    g.translate(384,384)
    const ivory=g.createRadialGradient(65,-145,41,0,0,385)
    ivory.addColorStop(0,'#e1d5b9')
    ivory.addColorStop(.82,'#cec3aa')
    ivory.addColorStop(1,'#938572')
    g.fillStyle=ivory
    g.fillRect(-384,-384,768,768)
    g.lineWidth=7
    g.strokeStyle=g.fillStyle='#24201d'
    for(const r of [223,344,369]){
      g.beginPath()
      g.arc(0,0,r,0,tau)
      g.stroke()
    }
    for(let i=0;i<60;i++){
      const wide=i%5?4:9
      g.fillRect(-wide*.5,-369,wide,24)
      g.rotate(tau/60)
    }
    g.textAlign='center'
    g.textBaseline='middle'
    g.font='bold 101px Georgia, serif'
    for(const roman of ['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']){
      g.fillText(roman,0,-277,137)
      g.rotate(tau/12)
    }
  },19)
  return new MeshStandardMaterial({map,side:DoubleSide,roughness:.722})
}

// One clockwork and four dials. The minute hand points west on a dial
// viewed head on. No simulation time elapses on the town clocks.
export function clocks(w:Tower,frames:Frame[],y:number){
  const dials=new Batch()
  const b=w.body.iron
  for(const g of frames){
    const p=(q:P,n:number)=>g.pos(q[0],q[1]+y,n)
    const uv=([u,v]:P):P=>[.5-.5*u,.5+.5*v]
    const edge=(i:number,r=1):P=>[Math.cos(tau*i/48)*r,Math.sin(tau*i/48)*r]
    for(let i=0;i<48;i++){
      const a=edge(i),z=edge(i+1),u=edge(i,1.079),v=edge(i+1,1.079)
      dials.tri(0xffffff,p([0,0],.179),p(a,.179),p(z,.179),[.5,.5],uv(a),uv(z))
      b.quad(0x544d42,p(u,-.04),p(v,-.04),p(v,.205),p(u,.205))
      b.quad(0x785f45,p(u,.205),p(v,.205),p(z,.236),p(a,.236))
      b.quad(0x544d42,p(a,.236),p(z,.236),p(z,.17),p(a,.17))
    }
    for(const [angle,radius,depth] of [[.75*tau,.88,.274],[8.75*tau/12,.645,.24]]){
      const at=(d:number,s:number)=>g.pos(s*Math.cos(angle)-d*Math.sin(angle),y+s*Math.sin(angle)+d*Math.cos(angle),depth)
      const c=0x211e19
      b.quad(c,at(-.218,-.044),at(-.218,.044),at(radius*.74,.028),at(radius*.74,-.028))
      b.quad(c,at(radius*.54,0),at(radius*.703,.072),at(radius,0),at(radius*.703,-.072))
    }
    rod(b,0x80643b,p([0,0],.178),p([0,0],.313),.069,10)
  }
  const m=dials.mesh(w.body.group,dial(),false)
  if(m)m.name='St. Nicolai · urskiver'
}
