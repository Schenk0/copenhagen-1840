import cellarSamples from '../assets/interiors/saebe.bin'
import ostergadeSample from '../assets/interiors/ostergade.bin'
import teglgaardSample from '../assets/interiors/teglgaard.bin'
import holmensgadeSample from '../assets/interiors/holmensgade.bin'
import hotelSample from '../assets/interiors/hotel.bin'
import kladeboSample from '../assets/interiors/kladebo.bin'
import parkvejSample from '../assets/interiors/parkvej.bin'
import overgadeSample from '../assets/interiors/overgade.bin'
import littleSample from '../assets/interiors/little.bin'
import oesterbroegadeSample from '../assets/interiors/oesterbroegade.bin'
import frimandSample from '../assets/interiors/frimand.bin'
import {depth as elephantDepth,exitN} from './nyboder/elephant'
import nyboSample from '../assets/interiors/nybo.bin'
import optikSample from '../assets/interiors/optik.bin'
import peblingeSample from '../assets/interiors/peblinge.bin'
import lysSample from '../assets/interiors/lys.bin'
import sadelSample from '../assets/interiors/sadel.bin'
import syposeSample from '../assets/interiors/sypose.bin'
import parasolSample from '../assets/interiors/parasol.bin'
import kobbertrykSample from '../assets/interiors/kobbertryk.bin'
import parykSample from '../assets/interiors/paryk.bin'
import svaneSample from '../assets/interiors/svane.bin'
import sophieSamples from '../assets/interiors/sophiegade.bin'
import bookshopSamples from '../assets/interiors/wahl.bin'
import tavernSamples from '../assets/interiors/vaertshuus.bin'
import workroomSamples from '../assets/interiors/skomager.bin'
import bagerSamples from '../assets/interiors/bager.bin'
import {read,type Bytes} from './delivery'
import enghaveSamples from '../assets/interiors/enghave.bin'
import societySamples from '../assets/interiors/society.bin'
import wardSamples from '../assets/interiors/ward.bin'
import kunstSamples from '../assets/interiors/kunst.bin'
import garnisonSamples from '../assets/interiors/garnison.bin'
import springSamples from '../assets/interiors/spring.bin'
import holmsSamples from '../assets/interiors/holms.bin'
import gunsmithSamples from '../assets/interiors/gunsmiths.bin'
import drillSamples from '../assets/interiors/drill.bin'
import magasinSamples from '../assets/interiors/magasin.bin'
import theatreSamples from '../assets/interiors/theatre.bin'
import westSamples from '../assets/interiors/west.bin'
import eastSamples from '../assets/interiors/east.bin'
import arsenalSamples from '../assets/interiors/arsenal.bin'
import {eastGate,westGate} from './porte/approaches'
import cottageSamples from '../assets/interiors/cottages.bin'
import garrisonSamples from '../assets/interiors/garrison.bin'
import holmSamples from '../assets/interiors/holm.bin'
import studySamples from '../assets/interiors/study.bin'
import christiansSamples from '../assets/interiors/christians.bin'
import schoolSamples from '../assets/interiors/school.bin'
import amagerSamples from '../assets/interiors/amager.bin'
import {depth as amagerDepth} from './christiansvold/site'
import academySamples from '../assets/interiors/academy.bin'
import frelsersSamples from '../assets/interiors/frelsers.bin'
import {gallery as westGallery} from './frelsers/site'
import domhusSamples from '../assets/interiors/domhus.bin'
import northSamples from '../assets/interiors/north.bin'
import {watch,loft} from './nikolaj/site'
import * as T from 'three'
import {clamp,type P} from './geometry'
import {hall,palace,flight} from './palace/castlePlan'
import {volumes,type Volume} from './lightSurvey'
import exchangeSamples from '../assets/interiors/irradiance.bin'
import courtSamples from '../assets/interiors/vestibule.bin'
import pavilionSamples from '../assets/interiors/pavilions.bin'
import stableSamples from '../assets/interiors/stables.bin'
import towerSamples from '../assets/interiors/nikolaj.bin'
import lodgingSamples from '../assets/interiors/lodging.bin'
import hospitalSamples from '../assets/interiors/hospital.bin'
import spiritSamples from '../assets/interiors/spirit.bin'
import chapelSamples from '../assets/interiors/kapel.bin'
import petriSamples from '../assets/interiors/petri.bin'
import churchSamples from '../assets/interiors/vorFrue.bin'

// The sparse files omit the open air between separated rooms. Restore
// the two layers in texture order when their building comes into range.
function expand(data:Uint8Array<ArrayBuffer>){
  const header=new DataView(data.buffer,data.byteOffset,data.byteLength)
  if(header.getUint32(0)!==0x564f4c31)throw new Error('Unrecognised lighting volume')
  const cells=header.getUint32(4,true),runs=header.getUint32(8,true)
  const out=new Uint8Array(8*cells)
  let pos=12+runs*8
  for(const base of [0,4*cells]){
    for(let i=0;i<runs;i++){
      const start=header.getUint32(12+i*8,true),end=header.getUint32(16+i*8,true)
      const length=(end-start)*4
      out.set(data.subarray(pos,pos+length),base+start*4)
      pos+=length
    }
  }
  if(pos!==data.length)throw new Error('Incomplete lighting volume')
  return out
}

// Two half-metre grids per room, incident energy and dominant direction.
// Keep a single active volume so extra interiors cost no new texture units.
function grid(source:Bytes|string,volume:Volume,sparse=false){
  const {frame:f,origin:[u0,n0],size:[nx,nn,ny]}=volume
  let light:ReturnType<typeof install>|undefined
  let retry=0
  function install(data:Bytes){
    const samples=sparse?expand(data):data
    if(samples.byteLength!==nx*nn*ny*8)throw new Error('Rebake the interior lighting after resizing the volume.')
    const texture=new T.Data3DTexture(samples,nx,nn,ny*2)
    texture.format=T.RGBAFormat
    texture.magFilter=texture.minFilter=T.LinearFilter
    texture.needsUpdate=true
    return {texture,samples}
  }
  if(typeof source!=='string')light=install(source)
  function lightAt(distance:number){
    if(!light && distance<112*112 && performance.now()>=retry){
      retry=Infinity
      read(source).then(data=>{light=install(data)}).catch(()=>{retry=performance.now()+8000})
    }
    return light
  }
  const transform=new T.Vector4(f.x,f.z,f.dx,f.dz)
  const offset=new T.Vector3(.5-2*u0,.5-2*n0,.20-2*(volume.bottom??0))
  const u1=u0+(nx-1)*.5,n1=n0+(nn-1)*.5
  function locate(x:number,z:number){
    const u=(x-f.x)*f.dx+(z-f.z)*f.dz,n=(x-f.x)*f.dz-(z-f.z)*f.dx
    const distance=(u-clamp(u,u0,u1))**2+(n-clamp(n,n0,n1))**2
    return {u,n,distance}
  }
  return {lightAt,nx,nn,ny,transform,offset,locate,volume}
}
const market=grid(exchangeSamples,volumes.exchange)
const gallery=grid(courtSamples,volumes.vestibule)
const church=grid(churchSamples,volumes.vorFrue)
const petri=grid(petriSamples,volumes.petri)
const chapel=grid(chapelSamples,volumes.kapel)
const riding=grid(stableSamples,volumes.stables,true)
const tower=grid(towerSamples,volumes.nikolaj,true)
const lodging=grid(lodgingSamples,volumes.lodging,true)
const hospital=grid(hospitalSamples,volumes.hospital,true)
const spirit=grid(spiritSamples,volumes.spirit,true)
const christians=grid(christiansSamples,volumes.christians,true)
const frelsers=grid(frelsersSamples,volumes.frelsers,true)
const holm=grid(holmSamples,volumes.holm,true)
const study=grid(studySamples,volumes.study,true)
const academy=grid(academySamples,volumes.academy,true)
const amager=grid(amagerSamples,volumes.amager,true)
const school=grid(schoolSamples,volumes.school,true)
const north=grid(northSamples,volumes.north,true)
const domhus=grid(domhusSamples,volumes.domhus,true)
const cottages=grid(cottageSamples,volumes.cottages,true)
const garrison=grid(garrisonSamples,volumes.garrison,true)
const west=grid(westSamples,volumes.west,true)
const east=grid(eastSamples,volumes.east,true)
const arsenal=grid(arsenalSamples,volumes.arsenal,true)
const holms=grid(holmsSamples,volumes.holms,true)
const gunsmiths=grid(gunsmithSamples,volumes.gunsmiths,true)
const spring=grid(springSamples,volumes.spring,true)
const garnison=grid(garnisonSamples,volumes.garnison,true)
const svane=grid(svaneSample,volumes.svane,true)
const paryk=grid(parykSample,volumes.paryk,true)
const kobbertryk=grid(kobbertrykSample,volumes.kobbertryk,true)
const parasol=grid(parasolSample,volumes.parasol,true)
const sypose=grid(syposeSample,volumes.sypose,true)
const sadel=grid(sadelSample,volumes.sadel,true)
const lys=grid(lysSample,volumes.lys,true)
const peblinge=grid(peblingeSample,volumes.peblinge,true)
const optik=grid(optikSample,volumes.optik,true)
const nybo=grid(nyboSample,volumes.nybo,true)
const frimand=grid(frimandSample,volumes.frimand,true)
const oesterbroegade=grid(oesterbroegadeSample,volumes.oesterbroegade,true)
const little=grid(littleSample,volumes.little,true)
const overgade=grid(overgadeSample,volumes.overgade,true)
const parkvej=grid(parkvejSample,volumes.parkvej,true)
const ostergade=grid(ostergadeSample,volumes.ostergade,true)
const teglgaard=grid(teglgaardSample,volumes.teglgaard,true)
const holmensgade=grid(holmensgadeSample,volumes.holmensgade,true)
const hotel=grid(hotelSample,volumes.hotel,true)
const kladebo=grid(kladeboSample,volumes.kladebo,true)
const sophie=grid(sophieSamples,volumes.sophiegade,true)
const bookshop=grid(bookshopSamples,volumes.wahl,true)
const tavern=grid(tavernSamples,volumes.vaertshuus,true)
const skomager=grid(workroomSamples,volumes.skomager,true)
const bager=grid(bagerSamples,volumes.bager,true)
const enghave=grid(enghaveSamples,volumes.enghave,true)
const society=grid(societySamples,volumes.society,true)
const ward=grid(wardSamples,volumes.ward,true)
const kunst=grid(kunstSamples,volumes.kunst,true)
const drill=grid(drillSamples,volumes.drill,true)
const magasin=grid(magasinSamples,volumes.magasin,true)
const theatre=grid(theatreSamples,volumes.theatre,true)
const cellar=grid(cellarSamples,volumes.saebe,true)
const smallRooms=[cellar,bager,tavern,skomager,bookshop,svane,paryk,kobbertryk,parasol,sypose,sadel,lys,peblinge,optik,nybo,frimand,oesterbroegade,little,overgade,parkvej,kladebo,sophie,hotel,holmensgade,teglgaard,ostergade]

// Use the actual door and wall outlines. A street-level glance through
// the glass should keep the wide street camera.
export function smallRoomAt([x,z]:P,ground:number){
  for(const area of smallRooms){
    const {u,n,distance}=area.locate(x,z)
    if(!distance && (area!==sadel&&area!==svane||ground>.26) && area.volume.contains(u,n,ground+.12))return area.volume
  }
}
const rooms=[market,gallery,grid(pavilionSamples,volumes.pavilions),church,riding,petri,chapel,tower,spirit,hospital,domhus,lodging,school,north,amager,frelsers,christians,academy,study,holm,cottages,garrison,west,east,arsenal,theatre,magasin,drill,spring,holms,garnison,kunst,ward,society,enghave,gunsmiths,...smallRooms]
// Every fragment in a view uses the same room. Choose its colour response
// here so adding interiors doesn't grow every plaster and cloth shader.
const response=new Map<typeof market,{base:T.Vector3;gain:T.Vector3}>()
function lightFor(areas:typeof market[],base:[number,number,number],gain:[number,number,number]){
  const tone={base:new T.Vector3(...base),gain:new T.Vector3(...gain)}
  for(const area of areas)response.set(area,tone)
}
lightFor([market],[.017,.016,.014],[1,1,1])
const neutral={base:new T.Vector3(.008,.008,.009),gain:new T.Vector3(1,1,1)}
lightFor([west,east,north,amager],[.025,.024,.021],[1.834,1.926,1.969])
lightFor([holms,cottages,gunsmiths],[.022,.018,.014],[2.108,2.035,1.843])
lightFor([spring,drill,magasin,theatre,garrison,arsenal],[.015,.014,.013],[1.621,1.734,1.825])
lightFor([school,academy,study,holm],[.014,.013,.012],[1.534,1.683,1.745])
lightFor([frelsers,christians],[.015,.014,.013],[1.562,1.683,1.728])
lightFor([tower],[.009,.009,.01],[1.34,1.412,1.484])
lightFor(smallRooms,[.027,.022,.018],[2.178,2.106,1.979])
lightFor([cellar],[.037,.033,.031],[2.339,2.267,2.126])
lightFor([enghave,society,ward,kunst,garnison,petri,chapel,spirit,domhus,hospital,lodging],[.013,.012,.011],[1.476,1.581,1.641])
// The pale walls keep exchanging light beyond the six calculated bounces.
lightFor([church],[.033,.029,.024],[2.06,2.2,2.28])

// A jump to a new district may outrun the download. Use daylight until the
// correct room is ready, without carrying the last interior into this one.
const unlit=new T.Data3DTexture(new Uint8Array(8),1,1,2)
unlit.needsUpdate=true
export const roomUniforms={
  roomLight:{value:unlit},roomFrame:{value:market.transform},
  probeOffset:{value:market.offset},roomType:{value:0},
  roomBase:{value:response.get(market)!.base},roomGain:{value:response.get(market)!.gain}
}

export const interiorLight=`
  uniform highp sampler3D roomLight;
  uniform vec4 roomFrame;
  uniform vec3 probeOffset;
  uniform int roomType;
  uniform vec3 roomBase,roomGain;
  vec3 roomLocation(vec3 p){
    vec2 d=p.xz-roomFrame.xy;
    return vec3(dot(d,roomFrame.zw),dot(d,vec2(roomFrame.w,-roomFrame.z)),p.y);
  }
  float probeShelter(vec3 q){
    // A chamber can narrow to an arch, split or rise into a cupola.
    // Let the occupied probes describe the shape of the room.
    vec3 size=vec3(textureSize(roomLight,0));
    vec3 cell=probeOffset+q*2.;
    vec3 end=vec3(size.xy,size.z*.5);
    if(any(lessThan(cell,vec3(0.,0.,-.27)))||any(greaterThan(cell,end)))return 0.;
    cell.z=clamp(cell.z,.5,end.z-.5);
    return smoothstep(.196,.788,texture(roomLight,cell/size).a);
  }
  float shelter(vec3 q){
    if(roomType<0)return 0.;
    if(roomType>1)return probeShelter(q);
    float wall;
    if(roomType==1){
      vec2 d=abs(q.xy-vec2(0.,${hall.centre}));
      wall=max(d.x-${palace.gate},max(q.y-${palace.nose},${palace.entrance}-q.y));
      wall=min(wall,max(d.x-${hall.edge},d.y-${(hall.from-hall.to)/2}));
      wall=min(wall,max(d.x-${flight.stop},d.y-${flight.half}));
      wall=max(wall,q.z-8.21);
      // The four concave niches sit too deep for a sky sample taken
      // behind the roof line. Use the same volume as the gate here.
      float niche=min(abs(d.x-${palace.nichePitch}),abs(d.x-${2*palace.nichePitch}));
      float profile=max(niche-.92,max(2.46-q.z,q.z-7.13));
      wall=min(wall,max(profile,abs(q.y-1.947)-.443));
    }else{
      wall=max(abs(q.x)-62.35,abs(q.y)-8.97);
      float base=q.x>50.&&abs(q.y)<2.57?-.14:3.806;
      wall=max(wall,max(q.z-10.063,base-q.z));
    }
    return 1.-smoothstep(-.046,.39,wall);
  }
  vec3 fromRoom(vec3 p,vec3 n) {
    vec3 local=vec3(dot(n.xz,roomFrame.zw),dot(n.xz,vec2(roomFrame.w,-roomFrame.z)),n.y);
    vec3 q=roomLocation(p)+local*.349;
    if(roomType==0)q.xy=clamp(q.xy,vec2(-62.02,-8.60),vec2(62.02,8.60));
    vec3 size=vec3(textureSize(roomLight,0));
    vec3 uvw=(probeOffset+2.*q)/size;
    uvw.z=clamp(uvw.z,.5/size.z,.5-.5/size.z);
    vec4 colour=texture(roomLight,uvw);
    vec3 incident=colour.rgb*(255./237.)/max(.49,colour.a);
    vec3 dir=(texture(roomLight,uvw+vec3(0.,0.,.5)).rgb*255.-128.)/127.;
    float scattering=clamp(1.+1.53*dot(local,dir),.21,2.4);
    vec3 fill=incident*incident*scattering*vec3(2.22,2.17,2.08);
    vec3 light=roomBase+fill*roomGain;
    if(roomType==${rooms.indexOf(riding)}){
      float hall=smoothstep(61.2,63.,abs(q.x))*(1.-smoothstep(29.13,30.77,abs(q.y)));
      return mix(light,vec3(.016,.015,.013)+fill*vec3(1.59,1.52,1.469),hall);
    }
    return light;
  }
`

const look=new T.Vector3()

// Exposure follows the delayed adaptation of the eye near the entrances.
// A broad average avoids pumping as a single post crosses the camera.
export function metering(camera:T.PerspectiveCamera,focus:P,attention:number){
  // When looking over a shoulder in a little room, meter closer to
  // the walker. The camera may still be up against a bright window.
  const {position}=camera
  const x=position.x+(focus[0]-position.x)*attention
  const z=position.z+(focus[1]-position.z)*attention
  const y=position.y
  let area=market,where=area.locate(x,z)
  for(const candidate of rooms){
    const at=candidate.locate(x,z)
    // The church and the chapel approach share a corner of their grids.
    if(at.distance<where.distance||(at.distance===0&&candidate.volume.contains(at.u,at.n,y))){
      area=candidate
      where=at
    }
  }
  const {nx,nn,ny,transform,offset}=area
  const light=area.lightAt(where.distance)
  if(!light){
    roomUniforms.roomType.value=-1
    roomUniforms.roomLight.value=unlit
    return 1
  }
  const {texture,samples}=light
  roomUniforms.roomLight.value=texture
  roomUniforms.roomType.value=rooms.indexOf(area)
  const tone=response.get(area)??neutral
  roomUniforms.roomBase.value=tone.base
  roomUniforms.roomGain.value=tone.gain
  roomUniforms.roomFrame.value=transform
  roomUniforms.probeOffset.value=offset
  const {u,n,distance}=where
  if(distance>.72)return 1
  let shade=0
  if(area===gallery){
    if(y>8.3||Math.abs(u)>flight.stop||n>palace.nose||n<palace.entrance)return 1
    const limit=Math.abs(n-hall.centre)
    if((Math.abs(u)>palace.gate&&limit>7.93)||(Math.abs(u)>hall.edge&&limit>flight.half))return 1
    shade=clamp(Math.min(palace.nose-n,n-palace.entrance)*.422,0,1)
  }else if(area===market){
    if(y>9.9||Math.abs(n)>9.31||Math.abs(u)>63.43)return 1
    shade=clamp((63.43-Math.abs(u))*.607,0,1)
  }else{
    if(!area.volume.contains(u,n,y))return 1
    shade=area===church?clamp(Math.min(u,16.3-Math.abs(n))*.702,0,1):1
  }
  const ix=Math.floor(u*2+offset.x),iz=Math.floor(n*2+offset.y),iy=Math.floor(y*2+offset.z)
  let ambient=0,weight=0
  for(const a of [-2,0,2])for(const b of [-2,0,2])for(const c of [-1,0,1]){
    const cell=clamp(ix+a,2,nx-3)+nx*(clamp(iz+b,2,nn-3)+nn*clamp(iy+c,0,ny-1))
    ambient+=(samples[4*cell+1]/237)**2
    weight+=samples[4*cell+3]/255
  }
  if(area!==market&&area!==gallery){
    if(weight<2)return 1
    if(area===riding&&Math.abs(u)>61.4&&Math.abs(n)<30.6)
      return 1+clamp(1.067*(.022+ambient/weight)**-.69-1,.018,10.382)
    if(area===north||area===amager||area===west||area===east){
      // Stay sensitive to the sunlit end of the passage. The transverse
      // gallery above it is short enough to see daylight on both sides.
      const gate=area===west?westGate:eastGate
      const depth=area===north?36.423:area===amager?amagerDepth:gate.front-gate.back
      const cover=y>5.9?4.72-Math.abs(u):Math.min(-n,depth+n)
      return 1+clamp(cover*.321,0,1)*clamp(.854*(.026+ambient/weight)**-.741-1,0,8.78)
    }
    if(area===cottages||area===nybo){
      // Adapt independently at all four doors, including the yard.
      const yardEnd=area===nybo?exitN:-24.836
      const depth=area===nybo?elephantDepth:7.67
      const cross=n<yardEnd*.5?yardEnd-n:n
      const cover=clamp(Math.min(-cross,depth+cross)*.839,0,1)
      return 1+cover*clamp(1.021*(.021+ambient/weight)**-.724-1,0,10.38)
    }
    if(area===theatre){
      const cover=clamp(-n*.487,0,1)
      return 1+cover*clamp(1.066*(.017+ambient/weight)**-.761-1,0,12.681)
    }
    if(area===spring){
      const cover=clamp(Math.min(u-216.047,260.559-u,n,9.413-n)*.841,0,1)
      return 1+cover*clamp(.992*(.022+ambient/weight)**-.687-1,0,8.94)
    }
    if(area===holms){
      const cover=clamp(Math.min(-n,8.733+n)*.983,0,1)
      return 1+cover*clamp(1.109*(.018+ambient/weight)**-.748-1,0,14.31)
    }
    if(area===gunsmiths){
      const cover=clamp(u*.77,0,1)
      return 1+cover*clamp(1.109*(.018+ambient/weight)**-.748-1,0,14.31)
    }
    if(area===drill){
      const cover=clamp(Math.min(u-46.256,182.256-u,n-.194,14.213-n)*.727,0,1)
      return 1+cover*clamp(1.134*(.018+ambient/weight)**-.724-1,0,13.85)
    }
    if(area===magasin){
      const cover=clamp(Math.min(u,413-u,n,7.54-n)*.833,0,1)
      return 1+cover*clamp(1.156*(.014+ambient/weight)**-.74-1,0,16.741)
    }
    if(area===arsenal){
      // Doorways punctuate both aisles of the gun hall.
      const cover=clamp(Math.min(u,163-u,12.15-Math.abs(n))*.654,0,1)
      return 1+cover*clamp(1.233*(.019+ambient/weight)**-.739-1,0,14.61)
    }
    if(area===garrison){
      const cover=clamp((8.11-n)*.438,0,1)
      return 1+cover*clamp(.892*(.021+ambient/weight)**-.741-1,0,10.28)
    }
    if(area===school){
      const cover=clamp((-n-.26)*.413,0,1)
      return 1+cover*clamp(.839*(.032+ambient/weight)**-.716-1,0,9.748)
    }
    if(area===academy||area===study){
      // As an open casement or balcony fills the view, meter for the sunlit square.
      // Looking back towards the plaster casts should keep the room bright.
      const {dx,dz}=area.volume.frame
      camera.getWorldDirection(look)
      const facing=T.MathUtils.smoothstep(look.x*dz-look.z*dx,.285,.956)
      const aperture=area===study?Math.min(Math.abs(u-29.194),Math.abs(u-52.75)):Math.abs(u)
      const door=1-T.MathUtils.smoothstep(aperture,.638,2.658)
      const opening=door*facing*(1-T.MathUtils.smoothstep(-n,.827,4.36))
      const cover=clamp(y>5||area===study?(-n-.207)*.519:(u-1.773)*.539,0,1)*(1-.873*opening)
      const lift=area===study?1+(1-opening)*(.241+.177*T.MathUtils.smoothstep(-n,8,9.7)):1
      return 1+cover*lift*clamp(.918*(.026+ambient/weight)**-.709-1,0,10.741)
    }
    if(area===christians){
      const cover=clamp((20.39-n)*.387,0,1)
      return 1+cover*clamp(.839*(.025+ambient/weight)**-.739-1,0,11.876)
    }
    if(area===frelsers){
      const cover=clamp(Math.min((westGallery+1.35-y)*.724,(u+25.923)*.512),0,1)
      return 1+cover*clamp(.827*(.023+ambient/weight)**-.761-1,0,13.346)
    }
    if(area===tower){
      // Broad arches open directly onto the city at watch level.
      const inside=1-clamp(Math.min(y-watch,loft-y)*.84,0,1)
      return 1+inside*clamp(.918*(.016+ambient/weight)**-.76-1,0,13.13)
    }
    if(area===holm){
      const cover=clamp(Math.min(u-7.823,21.291-u)*.628,0,1)
      return 1+cover*clamp(1.321*(.026+ambient/weight)**-.709-1,0,13.71)
    }
    if(smallRooms.includes(area)){
      const {dx,dz}=area.volume.frame
      camera.getWorldDirection(look)
      const facing=T.MathUtils.smoothstep(look.x*dz-look.z*dx,.223,.88)
      const windows=1-T.MathUtils.smoothstep(-n,.94,4.31)
      const cover=T.MathUtils.smoothstep(-n,area===cellar?-.136:.043,area===cellar?.816:1.39)*(1-.766*facing*windows)
      return 1+cover*clamp(.922*(.018+ambient/weight)**-.756-1,0,13.43)
    }
    if(area===enghave||area===society||area===ward||area===kunst||area===garnison||area===petri||area===chapel||area===spirit||area===domhus||area===hospital)return 1+clamp(.918*(.026+ambient/weight)**-.709-1,0,9.742)
    if(area===lodging){
      // A casement fills the eye when standing at the harbour window.
      // Keep the room light when turning back towards the desk.
      const {dx,dz}=lodging.volume.frame
      camera.getWorldDirection(look)
      const facing=T.MathUtils.smoothstep(look.x*dz-look.z*dx,.32,.941)
      const glass=(1-T.MathUtils.smoothstep(-n,.49,2.713))*facing
      return 1+(1-.854*glass)*clamp(.918*(.026+ambient/weight)**-.709-1,0,9.742)
    }
    if(area===church)return 1+shade*clamp(1.48*(.038+ambient/weight)**-.663-1,0,11.31)
    return 1+shade*clamp(.839*(.022+ambient/weight)**-.642-1,.018,8.781)
  }
  return 1+shade*clamp(1.08*(.0028+ambient/27)**-.599-1,.216,13.16)
}
