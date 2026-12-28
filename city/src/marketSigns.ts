import * as T from 'three'
import {Batch,random,type V} from './geometry'
import {paint} from './materials'

// The ox is a conjectural trade mark painted directly on the bowed end.
// Leave the planking visible between the horns and the gilt flourishes.
export function ox(g:CanvasRenderingContext2D){
  const bone='#ead3a1',ochre='#bf884c',umber='#502b20'
  const fill=(colour:string,line:string)=>{
    g.fillStyle=colour
    g.fill(new Path2D(line))
  }
  g.save()
  g.translate(256,246)
  g.scale(1,2.38)
  for(const s of [-1,1]){
    g.save()
    g.scale(s,1)
    fill(ochre,'M-2 -60 Q33 -76 59 -54 L55 -8 Q44 22 32 61 L30 89 Q13 104 -2 99Z')
    fill(bone,'M-2 -61 Q19 -69 52 -53 L42 -19 L31 -11 L19 53 L-2 57Z')
    fill(bone,'M41 -50 C80 -80 126 -33 169 -99 Q157 -43 104 -46 Q68 -48 51 -24Z')
    fill(ochre,'M51 -39 Q77 -59 101 -50 Q63 -51 53 -27Z')
    fill(bone,'M49 -26 Q84 -37 115 -15 Q77 -2 48 -13Z')
    fill(umber,'M59 -21 Q87 -25 105 -16 Q81 -19 61 -14Z')
    fill(umber,'M24 -15 Q37 -21 51 -11 L44 1 L36 -1Z')
    fill(umber,'M2 -51 L17 -42 L10 -25 L6 -36Z')
    fill(bone,'M-2 48 Q18 37 31 50 Q47 67 33 82 Q14 88 -2 82Z')
    fill(umber,'M10 68 Q21 46 28 62 Q27 76 10 68Z')
    fill(umber,'M-1 86 L27 82 L13 91 L-1 93Z')
    fill(ochre,'M63 74 Q117 23 213 39 Q238 39 230 19 Q221 9 212 21 Q220 2 234 15 Q254 48 200 47 Q121 38 63 74Z')
    fill(bone,'M120 43 Q146 0 193 16 Q163 39 120 43 M93 64 Q149 40 170 62 Q136 79 93 64')
    g.restore()
  }
  const r=random(1840)
  g.restore()
  // Weather the leaf and the mineral paint in the direction of the grain.
  for(let i=0;i<580;i++)g.clearRect(r()*512,r()*512,r()*2.2,3+19*r())
}

// Four paintings share one texture and one draw call. Inset the artwork
// inside each tile so that fine mip levels do not pick up its neighbours.
export function stallSigns(){
  const ink=new Batch()
  const faces:((g:CanvasRenderingContext2D)=>void)[]=[]
  function graphic([a,b,c,d]:[V,V,V,V],draw:(g:CanvasRenderingContext2D)=>void){
    const i=faces.length
    const u=i%2*.5+.005,v=(1-Math.floor(i/2))*.5+.005
    ink.tri(0xffffff,a,b,c,[u,v],[u,v+.49],[u+.49,v+.49])
    ink.tri(0xffffff,a,c,d,[u,v],[u+.49,v+.49],[u+.49,v])
    faces.push(draw)
  }
  function mesh(parent:T.Group){
    const map=paint(1024,1024,g=>{
      faces.forEach((draw,i)=>{
        g.save()
        g.translate(i%2*512+5,Math.floor(i/2)*512+5)
        g.scale(502/512,502/512)
        g.beginPath()
        g.rect(0,0,512,512)
        g.clip()
        draw(g)
        g.restore()
      })
    },12)
    ink.mesh(parent,new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:.32}),false)
  }
  return {graphic,mesh}
}
