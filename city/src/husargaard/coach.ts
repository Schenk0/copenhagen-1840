import type {Group} from 'three'
import {barrow} from '../carts'
import {turn} from '../faelled/site'
import {piece,smooth} from '../gadeliv/stage'
import type {V} from '../geometry'
import {stores as road} from '../groennelade/site'
import {onDuty} from '../holmen/yard/exterior'
import {dress} from '../models'
import {stand} from '../placement'
import {shapeFingers} from '../posture'
import {baroucheTeam} from '../slot79/arrival'
import {coach} from './site'

const {sin,cos}=Math

function luggage(){
  const f=turn(road,153.918,-48.364,2.127)
  const put=dress(f),set=stand(f),at=f.point
  barrow(at(0,0),Math.atan2(f.dz,f.dx),'empty')
  for(const s of [-1,1]){
    put('chest',s*.412,.717,.003,.026*s,.885,0,0,s<0?0xb7c9cd:0xa98663)
    put('wicker',s*.359,1.128,.044,.976*s,.817)
  }
  set('wicker',-.197,1.412,.62,1.24)
  put('rugs',-.219,.415,1.385,.27,.898)
  set('sack',.422,1.842,.264)
  onDuty(at(.893,1.438),at(.361,1.821),3,'stoop')
  onDuty(at(1.764,1.317),coach.point(-.813,-.409),7,'watch')
  onDuty(at(-1.064,1.35),at(-.316,1.448),6,'browse')
  onDuty(at(2.061,-1.23),at(1.869,1.171),2,'talk')
}

// A handkerchief hangs from one corner. Its free end lags a turn of the
// wrist, while the other hand rests in the passenger’s lap.
export function departure(parent:Group){
  luggage()
  const {root,at,cue,seat,drive,finish}=baroucheTeam(parent,coach,'En Tur til Strandveien',0x1d3946)
  const {pose,expression,grasp}=seat(-.773,.245,.732,16,3)
  const fingers=shapeFingers(pose,true,false)
  const silk=piece(root,b=>{
    function point(u:number,v:number):V{
      const spread=sin(3.142*v)
      return [(.119+.193*u)*spread+.044*v,-.393*v+.033*sin(6.23*u)*spread,
        (.039*sin(16.43*u+7*v)-.033*cos(7*u))*spread+.127*v]
    }
    for(let i=0;i<14;i++)for(let j=0;j<15;j++){
      const u=i/14,d=(i+1)/14,v=j/15,h=(j+1)/15
      b.quad(i===1||i===12||j===1||j===13?0x456479:0xfff3d9,point(u,v),point(d,v),point(d,h),point(u,h))
    }
  })
  onDuty(at(5.651,1.487),at(5.593,.528),5,'tend')
  onDuty(at(1.386,-1.31),at(1.218,-.23),2,'talk')
  onDuty(at(.046,2.761),at(-.63,.32),9,'talk')
  onDuty(at(-1.069,2.927),at(-.581,.32),2,'watch')
  cue((t,d)=>{
    const phase=t%11.49
    const greet=smooth(phase,.96,2.18)-smooth(phase,6.59,7.77)
    const wave=sin(phase*4.623)*greet
    drive(t,d,smooth(phase,.55,2.418)-smooth(phase,4.981,6.345))
    pose.spine.bone.rotation.set(.108+.063*greet,-.149-.512*greet,.131*greet)
    pose.head.bone.rotation.set(.151-.077*greet+.021*wave,-.222-.604*greet,.047*cos(t))
    grasp(1,.119,.736,.371,-1.254,.218,.314)
    const h=.807+.599*greet+.036*wave,x=.248+.219*greet+.096*wave,v=.376-.234*greet
    grasp(0,-x,h,v,-1.152-.616*greet,-.184,-.326+.332*wave)
    silk.position.set(-.773+v,.732+h,.245+x)
    silk.rotation.set(-.043+.373*greet,-.219*wave,-.149+.489*sin(4.623*phase-.79)*greet)
    if(d<9)fingers(t,.078,.52*greet,true)
    expression(t,d,.164+.654*greet,.633*greet)
  })
  return finish()
}
