import {innerBerths} from './havn75/berths'
import {fishingBoats} from './bro75/kvase'
import {strandvejBerths} from './strandvej/berths'
import {traffic} from './hyre/channel'
import {batteriBerths} from './batteri/berths'
import {langelinieBerths} from './langelinie/berths'
import {strandgadeBerths} from './strandgade/berths'
import {krudtBerths} from './krudtloeb/berths'
import {kalvebodBerths} from './kalvebod/berths'
import {quintusBerths} from './quintus/berths'
import {toldbodBerths} from './toldbod/berths'
import {arsenalBerths} from './toejhus/berths'
import {orlogBerths} from './orlog/berths'
import {companyBerths} from './asiatisk/quay'
import {nearest} from './world'
import {rasphusBerths,southCanalBerths} from './rasphus/berths'
import {wildersBerths} from './wilders/berths'
import {nyhavnBerths} from './nyhavn/berths'
import * as T from 'three'
import {along,dist,type Frame,type P,random,type V} from './geometry'
import {waterline,strand,fishWalk,landingPosts} from './landing'
import {loadModel,refineBatch} from './models'
import {playing,read} from './delivery'
import canvas from '../assets/havn75/sejl.glb'
import offing from '../assets/reden/offing.glb'
import {type Mooring,moorings} from './mooring'
import {Docks,beam} from './timbers'
import {rod} from './moulding'
import {timberBerths,woodQuay,eastQuay,nyboersBerths,approachBank} from './havenPlan'
import {shipwright} from './vessel'
import {strandBoats,type Outfit} from './strandBoats'
import {navalBerths} from './holmen/yard/berths'
import data from '../assets/workshop/boats.glb'
import type catalogue from '../assets/workshop/boats.json'
import smakke from '../assets/workshop/smakke.glb'
import type fishing from '../assets/workshop/smakke.json'
import brig from '../assets/workshop/brig.glb'
import type brogade from '../assets/workshop/brig.json'

const airing=['klyver','storsejl'] as const
type Piece=typeof airing[number]|keyof typeof catalogue|keyof typeof fishing|keyof typeof brogade
const pieces={
  box:['hyttefad'],
  open:['livewell'],
  skiff:['jolle'],
  working:['smakke'],
  tender:['jolle','spar'],
  dipping:['jolle','spar','slack'],
  sailing:['jolle','spar','hoisted'],
  lighter:['pram'],
  laid:['jagt','stowed'],
  coaster:['jagt','gaff'],
  headsail:['jagt','klyver'],
  brailed:['jagt','storsejl'],
  sloop:['jagt','gaff','squares'],
  ketch:['jagt','galeas'],
  brig:['jagt','brig'],
  merchant:['merchant'],
  timber:['trader','poles'],
  bark:['trader','tallship'],
  drying:['jolle','spar','hoisted','jib']
} as const satisfies Record<string,readonly Piece[]>
type Rig=keyof typeof pieces
type Berth={
  parts:readonly Piece[]
  outfit?:Outfit
  origin:P
  yaw:number
  trim:T.Color
  scale:T.Vector3
  motion:T.Matrix4
  phase:number
  mass:number
  lines:Mooring[]
  near:number
  range:number
  fromEye:number
}
type Setting={anchored?:boolean;sheltered?:boolean;reverse?:boolean; gap?:number; angle?:number; low?:boolean; rafts?:Berth; outfit?:Outfit}
const paint=[0xc9a162,0x76513a,0xd7d1b3,0x586e66,0x924936,0x424e5b,0x926f48,0xb3924f]

function berths(scene:T.Scene){
  // The mooring posts span two kilometres. A single batch even drew
  // every loop of rope while walking through the inland markets.
  const posts=new Map<number,Docks>()
  const bollards=new T.Group()
  const rand=random(72115)
  const ships:Berth[]=[]
  function tie(quay:Frame,u:number,rig:Rig,length:number,ink:number,settings:Setting={}){
    const {reverse=false,gap,angle=0,low=false,rafts,anchored}=settings
    const parts=pieces[rig]
    const merchant=parts[0]==='merchant'
    const bowIn=parts[0]==='trader'
    const small=parts[0]==='jolle'||parts[0]==='smakke'
    const large=parts[0]==='jagt'||parts[0]==='pram'||bowIn||merchant
    const dir=reverse?-1:1
    const ratio=length/(large?11.3:small?6.38:1.72)
    const span=large?ratio**.72:ratio
    const breadth=span*(large?1.967:small?1.1:.583)
    const off=low?fishWalk.width:0
    const out=anchored?0:bowIn?length*.521+1.156:gap??(breadth+(low?.48:large?.885:.99)+off)
    const yaw=-Math.atan2(quay.dz,quay.dx)+(bowIn?Math.PI*.5:reverse?Math.PI:0)+angle
    const ship:Berth={
      parts,outfit:settings.outfit,origin:quay.point(u,-out),yaw,trim:new T.Color(paint[ink]),
      scale:merchant?new T.Vector3(1,1,1):new T.Vector3(ratio,large?ratio**.879:ratio,span),
      motion:new T.Matrix4(),phase:rand()*Math.PI*2,
      mass:(large?1.72:small?1:.663)*Math.sqrt(ratio)*(settings.sheltered?2.45:1),lines:[],
      near:merchant?124:large?19+length*.97:small?18.4:10.4,
      range:large?329:small?162:71,fromEye:0
    }
    for(const dirX of [-1,1]){
      const head=dirX>0
      const eye:V=merchant?(head?[11.67,3.106,-2.04]:[-12.08,3.305,-2.814])
        :bowIn?[4.412,1.296,dirX*1.013]:large?(head?[4.412,1.296,-dir*1.013]:[-4.614,1.466,-dir*1.298])
        :parts[0]==='smakke'?(head?[2.993,.768,.295]:[-2.997,.706,.343])
        :small?(head?[2.864,.733,0]:[-2.833,.674,0]):[.662*dirX,.321,.023]
      const alongBank=u+length*dir*dirX*(bowIn?.18:.535)
      let end:V
      if(anchored){
        // Fore and aft cables run down to the bed, with no quay posts.
        end=quay.pos(u+dirX*length*.77,waterline-3.8,breadth*.87)
      }else if(low){
        const best=landingPosts.reduce((a,b)=>Math.abs(a-alongBank)<Math.abs(b-alongBank)?a:b)
        end=strand.pos(best,fishWalk.deck+.091,-fishWalk.width-.097)
      }else if(rafts){
        const opposed=dirX*(Math.cos(rafts.yaw-yaw)>0?1:-1)
        const z=dir*(opposed===dirX?1:-1)
        end=opposed>0?[4.413,1.298,z*1.013]:[-4.614,1.466,z*1.298]
      }else{
        const at=quay.pos(alongBank,.36,-.307)
        end=at
        const cell=Math.floor(at[0]/91)+64*Math.floor(at[2]/91)
        let wharf=posts.get(cell)
        if(!wharf)posts.set(cell,wharf=new Docks())
        const base=quay.pos(alongBank,-1.653,-.316)
        beam(wharf.pine,0x5c4331,base,quay.pos(alongBank,.517,-.316),.197,.209,.017,quay)
        wharf.iron.box(0x443a30,quay,alongBank,.442,-.314,.215,.067,.228)
        let last=quay.pos(alongBank,.319,-.453)
        for(let i=1;i<=27;i++){
          const a=Math.PI*i/6
          const radius=.116/Math.max(.814,Math.abs(Math.cos(a)),Math.abs(Math.sin(a)))
          const knot=quay.pos(alongBank+radius*Math.sin(a),.319+i*.00348,-.316-radius*Math.cos(a))
          rod(wharf.pine,0x927752,last,knot,.021,5)
          last=knot
        }
      }
      ship.lines.push({eye,end,aboard:rafts?.motion,
        thickness:large?.023:small?.015:.012,slack:large?.22:small?.135:.061})
    }
    // Include the projecting anchor and the foot of the stem in the
    // hired boat's clearance, below the overhanging bowsprit.
    traffic.add(ship.origin,yaw,merchant?30:length,merchant?4.5:breadth)
    ships.push(ship)
    return ship
  }

  // Gammel Strand. The partly lowered sail in Petersen's view is by the
  // stairs towards the bridge. Leave the low platform free to walk on.
  tie(along([-21.83,12.63],[-15.94,10.01]),3.2,'skiff',5.49,3)
  tie(strand,10.74,'tender',7.44,2,{reverse:true,angle:.041,outfit:'furled'})
  tie(strand,21.98,'skiff',5.81,4,{low:true,angle:-.032,outfit:'nets'})
  tie(strand,26.7,'box',1.936,7,{low:true,angle:.094,outfit:'basket'})
  tie(strand,28.91,'open',1.613,3,{low:true,reverse:true,outfit:'dip'})
  tie(strand,31.12,'box',2.08,4,{low:true,angle:-.111,outfit:'rope'})
  tie(strand,36,'working',6.243,3,{low:true,reverse:true,angle:.026})
  tie(strand,41.08,'box',1.734,3,{low:true,angle:-.182,outfit:'basket'})
  tie(strand,44.931,'open',1.73,2,{low:true,angle:-.034,reverse:true,outfit:'dip'})
  tie(strand,53.42,'dipping',7.41,3,{reverse:true,angle:.007})
  tie(strand,63.84,'skiff',6.371,0,{angle:.061,outfit:'nets'})
  tie(strand,72.59,'tender',6.87,6,{reverse:true,angle:.031})
  // From Hotel Royal, Neubourg's photograph shows a cluster of masts and
  // diagonal spars on the near side of the bridge. Positions are inferred.
  const bank=along([66.19,-26.25],[101.4,-14.2])
  const first=tie(bank,8.493,'ketch',13.223,1,{sheltered:true,gap:3.156,angle:-.005,reverse:true})
  tie(bank,9.444,'laid',11.292,4,{sheltered:true,gap:7.811,angle:.022,reverse:true,rafts:first})
  tie(bank,22.314,'ketch',11.838,0,{sheltered:true,gap:3.104,angle:.017})
  tie(bank,32.807,'dipping',7.61,2,{reverse:true,angle:-.01})
  const east=along([101.4,-14.2],[135.39,4.22])
  tie(east,7.88,'laid',12.22,6,{reverse:true,angle:.009})
  tie(east,21.14,'sailing',7.33,2,{reverse:true,angle:-.021})
  const channel=along([135.39,4.22],[235.71,79.15])
  tie(channel,11.125,'coaster',14.86,3,{angle:.024})
  tie(channel,31.22,'ketch',13.37,7,{reverse:true})
  tie(channel,57.46,'tender',7.19,1,{angle:.043})
  tie(channel,76.96,'lighter',13.76,1,{reverse:true})
  tie(channel,106.24,'skiff',6.12,3)

  // The early photograph from Christiansborg shows a set of sails
  // broadside at the corner and vessels lying bow to the warehouse.
  const approach=approachBank
  tie(approach,5.63,'tender',7.99,2,{angle:-.053})
  tie(approach,18.16,'coaster',11.77,3,{reverse:true,angle:.023})
  tie(approach,36.41,'ketch',14.13,0)
  tie(approach,51.72,'laid',10.27,5,{reverse:true,angle:-.024})
  tie(approach,66.318,'dipping',7.223,6,{angle:.014})
  tie(approach,75.61,'tender',6.45,3,{reverse:true})
  tie(along([304,169],[310,152]),8.394,'drying',9.892,0,{reverse:true,angle:-.016})
  for(const [quay,list] of [[woodQuay,timberBerths],[eastQuay,nyboersBerths]] as const){
    for(const {u,length,ink,angle} of list){
      tie(quay,u,length>=19.8?'bark':'timber',length,ink,{angle})
    }
  }
  // Small craft only in the stagnant Børsgrav behind the exchange.
  const back=along([349,232],[441.63,264.9])
  tie(back,6.11,'skiff',6.71,1,{angle:-.047})
  tie(back,41.37,'tender',7.12,3,{reverse:true})
  tie(back,93.31,'skiff',5.19,5)
  nyhavnBerths(tie)
  companyBerths(tie)
  rasphusBerths(tie)
  wildersBerths(tie)

  const stores=along([911.94,-450.56],[963.47,-578.26])
  const tollHouse=along([1016.35,-714.83],[1094.91,-908.68])
  tie(stores,32,'brig',24,0)
  tie(stores,78,'sloop',16,3,{reverse:true})
  tie(along([963.47,-578.26],[1001.93,-675.11]),24,'brig',27,2,{reverse:true})
  tie(tollHouse,51,'ketch',20,1)
  tie(tollHouse,125,'brig',25,2)
  navalBerths(tie)
  orlogBerths(tie)
  arsenalBerths(tie)
  toldbodBerths(tie)
  quintusBerths(tie)
  kalvebodBerths(tie)
  batteriBerths(tie)
  langelinieBerths(tie)
  strandgadeBerths(tie)
  krudtBerths(tie)
  strandvejBerths(tie)
  // The brig in Holm's view from Gammelholm lies just short of Brogade.
  // The hull is already modelled at its full length of 28 metres.
  tie(along([671,215],[600.92,273.87]),40,'merchant',28,2,{gap:6.42})
  southCanalBerths(tie)
  innerBerths(tie)
  const sellFish=fishingBoats(scene,tie)
  for(const [id,wharf] of posts){
    const group=new T.Group()
    group.name='Fortøjningspæle '+id
    group.userData.fixedWorld=true
    group.userData.groundDetail=true
    wharf.finish(group)
    bollards.add(group)
  }
  scene.add(bollards)
  return {ships,sellFish}
}

const stock=new Map<string,T.BufferGeometry>()
export async function buildBoats(){
  const kits=await Promise.all([loadModel(data),loadModel(smakke),loadModel(brig)])
  for(const kit of kits)kit.traverse(o=>{if(o instanceof T.Mesh)stock.set(o.name,o.geometry)})
}

export function rowingHull(){return stock.get('jolle')!}

// Centre of the navigable channel from Langebro to the roadstead.
// Blend out the extra distance where the waterfront encloses the streets.
const channel:P[]=[[-112,691],[287,422],[671,146],[869,-231],[1159,-908],[1401,-1723]]
// The naval anchorage widens the basin by the breadth of Christiansholm.
const anchorage:[P,P]=[[1160,-319],[1413,-958]]
export function harbourView(p:P){
  let d=dist(p,nearest(p,...anchorage))-96
  for(let i=1;i<channel.length;i++)d=Math.min(d,dist(p,nearest(p,channel[i-1],channel[i])))
  const inner=.465*(1-T.MathUtils.smoothstep(d,131,262))
  // North of the customs house and over the bastions the roadstead
  // extends well past the end of the merchant harbour.
  const north=T.MathUtils.smoothstep(-p[1],972,1231)
  const east=T.MathUtils.smoothstep(p[0],885,1174)
  const mouth=T.MathUtils.smoothstep(p[0],1530,1990)*T.MathUtils.smoothstep(-p[1],207,872)
  return Math.max(inner,north*east,.874*mouth)
}

export function harbour(scene:T.Scene,strain:(p:P)=>void){
  const {ships,sellFish}=berths(scene)
  const t={value:0}
  const finish=shipwright(t)
  const lines=moorings(scene,ships.length*2,finish)
  const untinted=new T.Color()
  const batches:T.InstancedMesh[]=[]
  const loads=new Map<Outfit,T.InstancedMesh>()
  function batch(name:string,count:number,shadow=false,geometry=stock.get(name)!){
    const mesh=new T.InstancedMesh(geometry,finish,count)
    batches.push(mesh)
    mesh.name=name
    mesh.castShadow=mesh.receiveShadow=true
    if(shadow)mesh.layers.set(1)
    else {
      mesh.userData.moored=true
      mesh.setColorAt(0,untinted)
    }
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    scene.add(mesh)
    mesh.count=0
    return mesh
  }
  function board(mesh:T.InstancedMesh,s:Berth){
    mesh.setMatrixAt(mesh.count,s.motion)
    mesh.setColorAt(mesh.count++,s.trim)
  }
  const sets=new Map<Piece,[T.InstancedMesh,T.InstancedMesh,T.InstancedMesh]>()
  const total=new Map<Piece,number>()
  for(const s of ships)for(const p of s.parts)total.set(p,1+(total.get(p)??0))
  // Start with the furled rig already aboard. The two loose sails can
  // arrive after opening and keep these same batches, shadows and lines.
  for(const p of airing){
    stock.set(p,stock.get('gaff')!)
    stock.set(p+'_far',stock.get('gaff_far')!)
  }
  for(const [p,n] of total)sets.set(p,[batch(p,n),batch(p+'_far',n),batch(p+'_far',n,true)])
  playing.then(()=>read(canvas,'low')).then(bytes=>loadModel(bytes)).then(kit=>{
    for(const name of airing){
      const rig=sets.get(name)
      const close=kit.getObjectByName(name),far=kit.getObjectByName(name+'_far')
      if(!rig||!(close instanceof T.Mesh)||!(far instanceof T.Mesh))continue
      rig[0].geometry=close.geometry
      rig[1].geometry=rig[2].geometry=far.geometry
    }
  }).catch(error=>console.warn('Keeping the furled canvas',error))
  const outlines=new Map<Piece,T.InstancedMesh>()
  playing.then(()=>read(offing,'low')).then(bytes=>loadModel(bytes)).then(kit=>{
    for(const [name,count] of total){
      const shape=kit.getObjectByName(name)
      if(shape instanceof T.Mesh)outlines.set(name,batch(name+'_offing',count,false,shape.geometry))
    }
  }).catch(error=>console.warn('Keeping the full harbour rigs',error))
  const pos=new T.Vector3()
  const rotation=new T.Euler(0,0,0,'YXZ')
  const dir=new T.Quaternion()
  return (time:number,eye:P,reach:number,magnification=1,zoom=1)=>{
    const elapsed=time-t.value
    t.value=time
    for(const mesh of batches)mesh.count=0
    for(const s of ships){
      s.fromEye=dist(s.origin,eye)
      if(s.fromEye>s.range*(1+4*reach))continue
      const {mass:m,origin:[x,z],yaw,phase}=s
      const heave=time*1.515/Math.sqrt(m)+.71*phase
      // A rising boat tugs on its line. Offer the last part of the lift
      // once per wave and let the mixer choose which hulls to hear.
      if((s.outfit||s.parts[0]==='smakke')&&s.fromEye<14&&elapsed>0&&elapsed<.21){
        const rising=(heave-1.11)%(Math.PI*2)
        if(rising>=0&&rising<elapsed*1.515/Math.sqrt(m))strain(s.origin)
      }
      const wind=time*.743/m+phase
      const sway=1/Math.max(1,m*.618)
      pos.set(x+.063*sway*Math.sin(wind),waterline+(.017*Math.sin(heave)+.011*Math.cos(.64*time-z*.5))/m,
        z+.038*sway*Math.cos(wind*.82))
      rotation.set(.028*Math.sin(heave*.945)/m,yaw+.011*Math.sin(wind)/m,.009*Math.cos(heave*.823)/m)
      s.motion.compose(pos,dir.setFromEuler(rotation),s.scale)
      const lod=s.fromEye<s.near*magnification?0:1
      // An 11.3 m coaster at 340 m spans less than two degrees. Keep
      // its original profile and outer stays. Restore the full rig
      // as soon as the telescope brings the boat close again.
      const distant=s.fromEye>Math.max(s.range,340*s.scale.x)*zoom
      for(const p of s.parts){
        // The small moving shadow pass needs a continuous silhouette,
        // including the rigging, but never the planking or deck fittings.
        const pieces=sets.get(p)!
        const mesh=distant?outlines.get(p)??pieces[lod]:pieces[lod]
        const cast=pieces[2]
        if(s.fromEye<49+9*s.scale.x)cast.setMatrixAt(cast.count++,s.motion)
        board(mesh,s)
      }
      const kit=s.outfit
      if(kit&&s.fromEye<strandBoats[kit].range*magnification){
        let load=loads.get(kit)
        if(!load){
          const n=ships.filter(boat=>boat.outfit===kit).length
          load=batch('Fiskegangen · '+kit,n,false,strandBoats[kit].build())
          load.layers.enable(1)
          loads.set(kit,load)
        }
        board(load,s)
      }
    }
    for(const s of ships)if(s.fromEye<67*magnification)for(const m of s.lines)lines.add(m,s.motion)
    sellFish(time,magnification)
    lines.finish()
    for(const mesh of batches){
      refineBatch(mesh)
      mesh.visible=mesh.count>0
      if(!mesh.visible)continue
      mesh.instanceMatrix.needsUpdate=true
      if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
      mesh.computeBoundingSphere()
    }
  }
}
