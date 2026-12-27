import {DoubleSide,type Group,MeshStandardMaterial} from 'three'
import flint from '../../assets/nyhavn/KKS16149.jpg'
import {resident} from '../crowd'
import {along,Batch} from '../geometry'
import {Work} from '../mason'
import {paint} from '../materials'
import {dress} from '../models'
import {rod} from '../moulding'
import {pictureFrame,print,printMesh} from '../prints'
import {house} from './house'
import {axis,first,floor,point,residentAt,room,stair} from './plan'
import {tableTop,washTop} from './room'
import {settee} from './soft'

function number(work:Work){
  const map=paint(256,184,g=>{
    g.fillStyle='#213c35'
    g.fillRect(0,0,256,184)
    g.lineWidth=5
    g.fillStyle=g.strokeStyle='#ffdc8a'
    g.strokeRect(6,6,244,172)
    g.font='bold 131px Georgia, serif'
    g.textAlign='center'
    g.fillText('337',128,134,221)
  })
  const plate=new Batch()
  print(plate,axis,1.975,1.703,.067,.28,.203)
  plate.mesh(work.group,new MeshStandardMaterial({map,roughness:.721,side:DoubleSide}),false)
}

// One wooden form amongst the cloth and thread. The lost shoes are
// absent, as we do not know what became of them after the notice.
function last(work:Work){
  const f=along(point(1.197,2.033),point(1.381,2.224))
  const rings=[
    [-.117,.009,.023,.083],[-.098,.029,.014,.107],[-.071,.032,.011,.115],
    [-.038,.033,.016,.121],[-.014,.036,.014,.076],[.026,.047,.003,.054],
    [.075,.045,.001,.038],[.113,.036,.005,.033],[.133,.012,.013,.024]
  ]
  function shape(i:number,j:number){
    const [x,w,l,h]=rings[i],a=j*Math.PI/6
    return f.pos(x,tableTop+l+(.5+.5*Math.sin(a))*(h-l),w*Math.cos(a))
  }
  for(let i=1;i<rings.length;i++)for(let j=0;j<12;j++){
    work.wood.quad(j>=7&&j<11?0x9e6334:0xd19a5e,shape(i-1,j),shape(i,j),shape(i,j+1),shape(i-1,j+1))
  }
  for(const i of [0,rings.length-1]){
    for(let j=1;j<11;j++)work.wood.tri(0xaa703c,shape(i,0),shape(i,j),shape(i,j+1))
  }
  work.wood.post(0x482d1c,f.point(-.064,0),tableTop+.112,tableTop+.118,.007,.008,8)
  for(const [x,y,c] of [[.941,2.183,0xcba363],[1.046,2.254,0x7f3b2b],[.936,2.306,0x55655f]]){
    const p=point(x,y)
    work.wood.post(0xc3894e,p,tableTop,tableTop+.078,.028,.028,8)
    work.get('whitewash').post(c,p,tableTop+.008,tableTop+.069,.031,.031,10)
    work.wood.post(0x4e301e,p,tableTop+.078,tableTop+.08,.009,.009,7)
  }
}

function furnishings(work:Work){
  const put=dress(axis)
  put('trestle',.909,floor,-2.562,-.16,.957)
  put('empireChair',3.874,floor,-4.048,.968,.971)
  put('stand',4.501,floor,-1.131,.12,.934)
  put('books',4.494,floor+.459,-1.122,.141,.839)
  put('rugs',.651,tableTop,-2.219,-.143,.876)
  put('hamper',.592,tableTop,-1.901,.253)
  put('coffeeCup',.97,tableTop,-1.87,.21)
  put('pitcher',.592,washTop,-3.708,.33,1.173)
  put('bowl',.622,washTop,-3.273,-.4,1.127)
  put('ewer',4.192,floor+.721,-.357,-.309,.839)
  put('posy',4.192,floor+.779,-.357,-.286,.829)
  const landing=first*.5
  put('pail',2.867,landing,-11.711,.421,.908)
  put('broom',2.463,landing,-11.882,-.077,.942,.112)
  const hooks=along(point(stair.left,5.896),point(stair.left,6.99))
  work.wood.box(0x71442b,hooks,.438,floor+1.687,.034,.906,.094,.069)
  for(const u of [.131,.433,.741]){
    rod(work.wood,0x96643d,hooks.pos(u,floor+1.668,.055),hooks.pos(u,floor+1.719,.158),.023)
  }
  dress(hooks)('shawl',.433,floor+.911,.129,-.031,1.024)
  last(work)
  const sheet=new Batch()
  const w=.728,h=w*829/1024,y=floor+1.846
  const mount=pictureFrame(work,settee,0,y,.006,w,h,.043)
  print(sheet,settee,0,y,mount,w,h)
  printMesh(work,sheet,flint)
  for(const s of [-1,1]){
    rod(work.iron,0x715429,settee.pos(s*w*.471,y+h*.5+.011,.019),settee.pos(0,y+h*.5+.268,.021),.004,4)
  }
}

export function buildSophiegade(parent:Group){
  house(parent)
  const work=new Work()
  number(work)
  furnishings(work)
  work.finish(parent,'Ved Vinduet',point(room.door,2.2),36)
  resident(residentAt,Math.atan2(axis.dz,-axis.dx)+.488,10,'watch',floor)
}
