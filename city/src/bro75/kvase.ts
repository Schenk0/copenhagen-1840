import {Group,Matrix4,type Scene,type Vector3} from 'three'
import {workman} from '../fladen/crew'
import {along,frame,type Frame} from '../geometry'
import {propModel} from '../models'
import {bridges} from '../world'

// 9 June entries in Adresseavisen. Sales notices count the vessels on
// each side from the city. Leave the two moving leaves and their cribs
// clear. Side, order, rigs and the overnight stay are reconstructions.
type FishingBoat={motion:Matrix4,scale:Vector3,fromEye:number,phase:number}
type Tie=(f:Frame,u:number,rig:'laid'|'ketch'|'coaster'|'box'|'open',length:number,
  ink:number,settings:{reverse?:boolean,angle?:number,outfit?:'kvase'|'basket'|'dip'|'rope'})=>FishingBoat

export function fishingBoats(scene:Scene,tie:Tie){
  const [x,z,u,v,width]=bridges[6]
  const f=along([x,z],[u,v])
  const vendors:ReturnType<typeof fishSeller>[]=[]
  for(const s of [-1,1]){
    const edge=frame(f.point(0,s*width/2),-s*f.dx,-s*f.dz)
    function berth(station:number,length:number,rig:'laid'|'ketch'|'coaster',ink:number,reverse:boolean,dye?:number){
      const boat=tie(edge,-s*station,rig,length,ink,{reverse,outfit:'kvase',angle:.019*Math.sin(station)})
      if(dye!==undefined)vendors.push(fishSeller(scene,boat,reverse?1:-1,dye))
    }
    if(s>0){
      berth(15.85,10.94,'laid',2,true,2)
      berth(32.03,11.31,'coaster',3,false,0)
      berth(73.23,11.59,'ketch',5,true)
      tie(edge,-23.72,'open',1.937,2,{outfit:'dip'})
      tie(edge,-81.15,'box',1.88,1,{outfit:'rope'})
    }else{
      berth(12.38,11.47,'ketch',1,true)
      berth(28.84,10.62,'laid',4,false,1)
      berth(70.62,11.14,'coaster',7,true,3)
      tie(edge,19.92,'box',1.846,4,{outfit:'basket'})
      tie(edge,79.48,'open',2.021,1,{outfit:'dip'})
    }
  }
  return (time:number,zoom:number)=>{for(const sell of vendors)sell(time,zoom)}
}

// Keep the feet on the narrow walk beside the hatch even as the hull
// rolls. Strip the hull scale so the men and their catch stay life size.
function fishSeller(scene:Scene,boat:FishingBoat,side:number,dye:number){
  const deck=new Group()
  deck.name='Fiskekvase'
  deck.matrixAutoUpdate=false
  const stance=new Group()
  stance.position.set(-.543*boat.scale.x,.806*boat.scale.y,1.22*boat.scale.z*side)
  stance.rotation.y=side<0?Math.PI:0
  deck.add(stance)
  scene.add(deck)
  const lift=workman(stance,dye===2?4:3,dye,0,0,0)
  const basket=new Group()
  stance.add(basket)
  // The trade kit is available by the first scene update.
  const unscale=new Matrix4().makeScale(1/boat.scale.x,1/boat.scale.y,1/boat.scale.z)
  return (t:number,zoom:number)=>{
    const d=boat.fromEye/zoom
    deck.visible=d<85
    if(!deck.visible)return
    deck.matrix.multiplyMatrices(boat.motion,unscale)
    deck.matrixWorldNeedsUpdate=true
    if(!basket.children.length){
      const tray=propModel('wicker',true)
      tray.scale.setScalar(.97)
      basket.add(tray)
      for(let j=0;j<3;j++){
        const fish=propModel('plaice',true)
        fish.position.set(.007*(1-j),.093+.026*j,(j-1)*.059)
        fish.rotation.set(.37,j%2?.227:3.106,0)
        basket.add(fish)
      }
    }
    const a=boat.phase+t*(.901+.037*dye)
    const reach=.5+.5*Math.sin(a+.33*Math.sin(.63*a))
    const y=.701+.564*reach
    const z=.441+.111*reach
    basket.position.set(0,y-.11,z)
    lift(t+boat.phase,d,.834+.048*reach,.438-.389*reach,y,z)
  }
}
