import {along,dist,type P} from '../../geometry'
import {doorLeaf,pierce} from '../../holmen/stonework'
import {sides,wall} from '../../mason'
import {dress} from '../../models'
import {course,raised,rod} from '../../moulding'
import {pediment} from '../../order'
import {groundContact} from '../../traffic'
import type {YardWork} from '../../wing'
import {theatre as f,tilkoersel} from './plan'
import {lime,ochre,stone} from './stage'

// Each carriage could drive diagonally in, let a passenger alight
// under cover and leave by the neighbouring face of the pavilion.
function passage({body,trim}:YardWork,a:P,b:P,blind:boolean){
  const g=along(a,b),w=dist(a,b)
  const flank=blind?stone:lime
  body.stone.box(flank,g,w*.5,5.336,.03,w+.387,1.18,.398)
  course(body.stone,stone,g,-.256,w+.256,4.611,[
    [.006,-.193],[.006,.235],[.076,.234],[.13,.263],[.218,.268],[.248,.218],[.374,.218],[.398,.261],[.453,.275],[.466,.196]
  ])
  for(let i=0;i<7;i++){
    const u=.078+(w-.156)*i/6
    trim.stone.box(stone,g,u,5.524,.275,.232,.817,.105)
    for(const d of sides)trim.stone.box(lime,g,u+.076*d,5.524,.333,.04,.799,.034)
    for(let j=0;j<4;j++)trim.stone.box(0xc0ad8e,g,u+(j-1.5)*.064,4.974,.261,.038,.071,.047)
  }
  course(body.stone,flank,g,-.342,w+.342,5.814,[
    [-.01,.188],[.039,.329],[.081,.339],[.091,.411],[.141,.46],[.221,.473],[.238,.413],[.272,.407],[.287,.017]
  ])
  pediment(body,g,w*.5,6.073,.238,w*.526,.838,flank)
  wall(body.get('render'),ochre,g,0,w,5.926,8.088,-.109)
  course(body.stone,lime,g,-.179,w+.179,7.953,[
    [-.104,-.209],[-.056,.068],[.026,.082],[.075,.193],[.163,.226],[.195,.214],[.198,-.374]
  ])
}

export function porticoes(work:YardWork){
  const {body,trim}=work
  for(const {p,s} of tilkoersel){
    const facing=along(p[3],p[2])
    const w=dist(p[3],p[2])
    const door={x:w*.5,y:.132,w:2.133,h:3.164}
    pierce(body.get('render'),facing,0,w,-.075,4.852,[door],ochre)
    doorLeaf(work,facing,door,.338,0x684d34)
    body.stone.box(stone,facing,w*.5,.054,.096,2.617,.146,.489)
    for(const a of sides)raised(trim.stone,lime,facing,w*.5+a*1.173,1.734,-.037,.218,3.349,.182,.045)
    body.stone.box(lime,facing,w*.5,3.39,.013,2.568,.21,.38)
    for(const i of [0,1,2,3]){
      const a=p[i],b=p[(i+1)%4]
      const g=along(a,b)
      if(i!==2)passage(work,a,b,(i===1&&s===1)||(i===3&&s===-1))
      for(const [y,h,r,c] of [
        [.191,.443,.674,0xa08c70],[.459,.099,.612,stone],
        [2.478,4.156,.519,lime],[4.461,.053,.593,stone],
        [4.579,.168,.617,lime],[4.721,.133,.716,lime]
      ])body.stone.box(c,g,0,y,0,r,h,r)
      groundContact(a,Math.atan2(g.dz,g.dx),1.218,1.217,.859)
    }

    body.stone.surface(stone,p,()=>4.792)
    body.stone.surface(0x887361,p,()=>8.101)
    const center=along(p[3],p[1]).point(w/Math.SQRT2,0)
    const cx=center[0],cz=center[1]
    for(const a of p)rod(body.iron,0x756557,[a[0],8.119,a[1]],[cx,8.343,cz],.046)
    for(let i=0;i<4;i++){
      const a=p[i],b=p[(i+1)%4]
      body.get('sheet').tri(0x716356,[a[0],8.092,a[1]],[cx,8.335,cz],[b[0],8.092,b[1]])
    }
    body.stone.tri(stone,f.pos(5.914*s,8.119,0),f.pos(8.617*s,8.119,-.126),f.pos(8.617*s,8.119,-2.974))
    dress(facing)('lantern',w*.5,3.542,.375,0,.892)
  }
}
