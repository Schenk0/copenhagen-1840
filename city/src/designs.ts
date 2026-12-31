import {openShops} from './shopfront'
import {squareRow} from './hoejbrofront/palette'
import {throughHouse} from './backyards/layout'
import {threshold} from './thresholds'
import {kringleOutset,laneHouse} from './loevstraede'
import {lights} from './facade'
import { entrance } from './entrances'
import { ulfeldtHouse } from './ulfeldt'
import { along,clamp,dist, random,type P } from './geometry'
import { dress } from './models'
import {grocerStock} from './urtehandel'
import { houses,cornerStreets } from './world'

const plaster = [
  0xcba05e, 0xdbb87e, 0xb87754, 0xd4c0a3, 0xe5d6b7, 0xb7b8ac, 0xcfa872, 0xd6c6af, 0xe9dbbf, 0xc58b66,
  0xe3d3bd, 0xb18676, 0xdab685, 0xabb0a1, 0xc6b49b, 0xe7d8b8,
]
const pale=[0xd6d0bc,0xe3dccb,0xe5e0d1,0xccc6b5,0xd7cfba,0xbfbeb0,0xf0e3c9,0xcac8c0,0xe9e8d9,0xe2d6c6]
const pantiles=[0x9c503a,0xac5836,0xb45c3d,0x874936,0xaa6546,0x5c544e,0x535052,0x534c48]
// Painted inner sashes distinguish the older narrow houses from the
// pale joinery on either side of the bookseller in Faber's view.
const sashPaint:Partial<Record<string,number>>={
  'Frimands:99':0x5c6358,'Frimands:104':0x514333,
  'Frimands:108':0xeee0bf,'Frimands:109':0x526265,
  'Frimands:110':0xf0e3c9,'Frimands:111':0x868365,
  'Frimands:112':0x534438,'Frimands:113':0xe3cfaa,
  'Frimands:114':0xdddcca,'Frimands:118':0xd0bea1,'Frimands:119':0xece7d4,
  'Strand:3':0x5c493b,'Strand:8':0x696b5b,'Strand:13':0xdcd6c7,
}
const doors = [0x3c5044, 0x3d3e3a, 0x5c3c2b, 0x584133, 0x53332d]
export const trades=['Urmager','Skomager','Skrædder','Bogbinder','Parykmager','Klæder','Urtekræmmer','Kaffe','Hatte','Silke','Porcelain','Brændeviin','Viin','Handsker','Gjørtler','Sadelmager'].map(s=>s.toUpperCase())
const special: Record<string, [number, number, number]> = {
  Nyboder: [2, 0xd7a041, 0xb45639],
  Holmen: [2, 0xa65e47, 0x524e4b],
  Kastellet: [2, 0xa54d36, 0xb65a41],
  Gammelholm: [2, 0xcf9e6d, 0xac583a],
  'Frimands:123': [3, 0xd4a46a, 0x954225],
}
// House numbers are the Strand quarter's 1806 plot numbers. The present
// street numbers are 22 to 52, even only. The far end includes two later
// fourth storeys (44 in 1855 and 50 in 1853) deliberately omitted here.
// First six fronts, paint and roof pitches are readings of the views.
type Survey=[bays:number,storeys:number,cornice:number,colour:number,tile:number,door:number,brick?:boolean]
const waterfront:Record<string,Survey>={
  'Strand:1': [6,4,14.301,0xd3b88a,0x6a4839,1],
  'Strand:2': [3,3,11.802,0xbca488,0x804332,2],
  'Strand:3': [3,4,13.473,0xac8d69,0x80402a,2],
  'Strand:4': [5,4,15.019,0xc0ad8e,0x624838,0],
  'Strand:5': [3,3,12.312,0xdac5ac,0x63473b,0],
  'Strand:6': [3,3,12.138,0xbbab97,0x794832,2],
  'Strand:7': [8,4,13.207,0x8d503f,0x70402f,7,true],
  'Strand:8': [3,4,14.806,0xe2d6c6,0x8e4a31,2],
  'Strand:9': [3,4,14.803,0xb68863,0x573f34,2,true],
  'Strand:10': [4,4,15.536,0xb0a899,0x8c4c35,3],
  'Strand:11': [4,4,14.305,0xaa654e,0x714338,3,true],
  'Strand:12': [7,3,12.136,0xbda993,0x9b5638,4],
  'Strand:13': [7,3,12.25,0xb3a282,0x8a4c33,0],
  'Strand:14': [6,3,11.821,0xd6c197,0x705048,2],
  'Strand:15': [5,3,11.696,0xceac77,0x8b523d,1],
  'Strand:16': [7,4,14.297,0xad7559,0x664636,0,true]
}

export function atVedStranden(key:string,[,z]:P){
  return key==='Øster:47'||key==='Øster:152'||(z>-20&&/^Øster:15[3-6]$/.test(key))
}

export const designs=houses.map(([key,p,seed])=>{
    const r = random(799 + seed * 2707),
      pick = (list: number[]) => list[Math.floor(r() * list.length)]
    const face = along(p[0], p[1]),
      w = dist(p[0], p[1])
    // Pale lime and sandstone details were common after the fires.
    // These are neighbourhood tendencies, not a reconstruction of paint samples.
    const [quarter]=key.split(':')
    const rebuilt=['Snarens','Vester','Nørre','Øster','Strand'].includes(quarter)||
      quarter==='Klædeboe'&&face.z>-524||
      quarter==='Købmager'&&face.z>-248||
      quarter==='Frimands'&&face.z>-273&&face.x<-204
    const madeByHand=atVedStranden(key,p[0])
    const lane=laneHouse(key,face.x)
    const address=lane??ulfeldtHouse(key,face.x,face.z)
    const survey=face.z > -60 && (key!=='Strand:14'||face.z>0)?waterfront[key]:undefined
    const service=key==='Kastellet'||key==='Holmen'||(quarter==='Christianshavns Kvarter' && seed%4===0)
    const classical=address?[97,98,99,101,119].includes(address.lot):rebuilt&&seed%7!==3 ||quarter==='Sankt Annæ Øster'&&w>13
    const kind=lane?(lane.ashlar?3:2):address&&[119,118,114,106].includes(address.lot)?2:survey?.[6]?5:survey?3:service?4:classical&&w>7&&seed%5!==1?3:2
    const [floors, color, tile] = address?[address.floors,address.color,address.tile]:survey?[survey[1],survey[3],survey[4]]:special[key] ?? [
      r() < 0.21 ? 2 : r() < 0.6 ? 3 : 4,
      service?pick([0xa5694c,0xa36954,0xc28b5a,0xd8b887]):pick(classical||seed%4===2?pale:plaster),
      pick(pantiles),
    ]
    const usual = 3.03 + r() * 0.39
    const base=address?.base??(survey ? 1.075+.318*r() : .52+.52*r())
    const h=address?.h??survey?.[2]??base+usual*floors+.2
    const y=(h-base-.2)/floors
    const style = r() < 0.27 ? 1 : 0,
      join = lane?.join??pick(doors),
      edge = address ? [0xe3d8bd,0xe3d4b8,0xf2e5ce,0xd1b795][seed%4] : r() > 0.35 ? (classical?0xcbbca3:0xe4d6be) : 0xceb894
    const sash = lane?.sash ?? (address?.lot===107?0x75634d:sashPaint[key]) ?? (style === 0 || survey || (address && ![107,113,118].includes(address.lot)) ? [0xe8e5d7,0xf2eed9,0xd8d5ca,0xdad1b7][seed%4] : [0x424739,0x584336,0x464846][seed%3])
    const depth = ([x, z]: P) => (z - face.z) * face.dx - (x - face.x) * face.dz
    const span = clamp(Math.max(...p.map(depth)), 3, 14)
    const high = span * 0.5,
      rise = address?Math.min(address.rise,1.3*high):Math.min(5.35, high * (0.76 + r() * 0.22))
    const bays = address?.bays??survey?.[0]??Math.max(1, Math.round(w / (key === 'Strand:16' ? 2.23 : 2.55)))
    const bw = w / bays
    const bayDoor = address ? (address.door<0 ? -1 : bw*(address.door+.5)) : survey?bw*(survey[5]+.5): r() < 0.5 ? bw / 2 : w - bw / 2
    const commerce = face.x > -145 && face.x < 96 && face.z > -294 && face.z < 32
    const hasBay = lane?!!lane.bay:!survey&&(commerce && seed % 3 === 0 && w > 6 && bw > 2.14) || key === 'Frimands:118'
    const shutter=lane?!!lane.shutter:address?[108,109,118].includes(address.lot):!survey&&seed%5===1
    const opening=openShops.get(seed)?.entry??throughHouse(seed,entrance(bw,bays,key==='Købmager:70'?bw*.5:bayDoor,seed,base+y,base,address?.lot,lane?.gate))
    // The 1759 basket arch and double door at Gråbrødre Torv 3.
    const entry=address?.lot===110&&opening?{...opening,rise:.263,single:false,cellar:true}:opening
    const door=entry?.x??-1
    const narrow = key==='Nyboder'||key==='Kastellet'||key==='Holmen'
    const display=threshold(seed)
    const counter=display&&display.trade>=0?display:undefined
    const hasSign=!lane&&address?.lot!==103&&key!=='Frimands:118'&&w>4.5&&!narrow && ((commerce && seed%4===0) || seed%14===3 || key==='Frimands:109'||key==='Frimands:124')
    const grocer=address?.lot===105
    const trade=grocer?trades.indexOf('URTEKRÆMMER'):counter?.trade??(hasSign?(key==='Frimands:109'?2:(Math.imul(seed,25513)>>>3)%trades.length):-1)
    const awning=counter?counter.canvas:lane?!!lane.canopy:survey?['Strand:2','Strand:6','Strand:8','Strand:11'].includes(key):(commerce||face.x>566&&face.x<827&&face.z<-306&&face.z>-429)&&w>6&&seed%5<2
    const fitting: 'faberKringle'|'klenzKringle'|'baker'|'oil'|'boardSign'|null =
      key==='Frimands:124'?'faberKringle':address?.lot===103?'klenzKringle':
      lane?(lane.lamp?'oil':null):key==='Frimands:108'||seed%131===21?'baker':
      key==='Frimands:123'?'oil':trade>=0?'boardSign':seed%9<3&&w>4?'oil':null
    const room=grocer?4:counter?(counter.trade===3?6:seed%2?4:5):lane?.sign||lane?.bay?(lane.lot===53?6:lane.lot===126?7:4):key==='Frimands:123'?8:key==='Frimands:118'?7:key==='Strand:16'?6:commerce&&seed%5===1?4:seed%7===2?5:-1
    const portico=lane?false:survey?key==='Strand:4':classical&&bays>=4&&seed%5<2
    const gable = address?address.roof==='gable':survey?false:
      w < 10 && w > 5 && r() < 0.28
    const ends=cornerStreets.get(p)??[]
    return {key,seed,ends,address,lane,kind,madeByHand,survey,counter,trade,awning,fitting,portico,shutter,commerce,entry,hasBay,room,w,face,floors,color,tile,y,base,h,edge,sash,join,high,rise,bays,bw,door,gable,
      ...squareRow(key,w,base)}
})

export function fittings(){
  for(const front of designs){
    const {key,face,seed,y,base,bw,w,door,entry,fitting,madeByHand,h:height,floors,lane,address}=front
    if(madeByHand)continue
    if(address?.lot===105||address?.lot===119&&address.roof==='hip')grocerStock(front)
    if(!entry||entry.passage)continue
    const {depth,half,width,bottom,gate,single}=entry
    const set=dress(face)
    if(lane?.lot===53&&gate){
      const wicket=door-half*.5
      set('latch',wicket+.453,1.149,.171-depth)
      set('knocker',wicket,1.726,.214-depth,0,1.16)
    }else if(!entry.walkIn){
      set('latch',door+(single?half-.164:.082),bottom+1,.072-depth)
      if(seed%4!==1)set('knocker',door-(single?0:half*.48),bottom+1.49,.095-depth,0,.92)
    }
    if(w>3&&seed%3&&!gate) {
      const side=door>w*.5?-1:1
      set('scraper',door+(width+.259)*side,.006,.596,side*.12)
      if(seed%4!==3 && bottom>.412) {
        set('stoopRail',door+side*(width-.021),0,.096,0,[1,(bottom+.70)/1.14,.91])
      }
    }
    const r=random(seed*20391+711)
    if(seed%4!==2){
      set('sorrel',w*.45,.0,.08,-.13,.37+.528*r())
      if(w>6) {
        const a=w*r()
        set('sorrel',a,-.004,1.085,.15,.38+r()*.62)
        if(r()>.65)set('sorrel',a+.19,-.004,1.127,-.12,.33)
      }
    }
    const direction=door>w*.5?-1:1
    const x=door+direction*Math.max(bw*.5,width+.013)
    const h=base+y-.14
    if(key==='Frimands:118')set('oil',door-bw*.5,h-.969,.134,0,.865)
    else if(fitting)set(fitting,x,h,lane?.lot===124?kringleOutset:.078,0,fitting==='oil'?.92:1)
    if(fitting==='klenzKringle')set('klenzBread',2*bw,lights(base,(height-base)/floors,0,floors).y,.008)
    if(!lane)continue
    const sill=lights(base,(height-base)/floors,0,floors).y
    if(lane.lot===124){
      const u=3.5*bw+.224
      set('plantpot',u,sill+.024,.181,.17,1.35)
      set('posy',u,sill+.272,.181,.413,1.37)
      set('pitcher',u-.366,sill+.029,.159,.626,1.26)
    }else if(lane.lot===53&&gate){
      set('daisies',1.5*bw-.137,sill+.024,.14,-.097,[1.09,1.18,.748])
      set('plantpot',1.5*bw+.399,sill+.024,.168,.272,.931)
    }else if(lane.lot===52&&!lane.sign){
      for(const [offset,size,glass] of [[-.36,1.073,0xc0daa5],[-.139,.871,0x809977],[.189,1.23,0xffeeee],[.378,.935,0xc0daa5]]){
        set('decanter',2.5*bw+offset,sill,.434,.529,size,0,0,glass)
      }
    }else if(lane.gate==='central'){
      for(const s of [-1,1])set('oil',door+s*(width-.042),entry.top-entry.rise-.362,.179,-s*.386,.979)
    }
  }
}


export type Front=typeof designs[number]

// Side streets require the same depth in the windows and masonry courses
// as the principal front. Avoid inventing a second entrance and shop.
export function streetSide(front: Front, p: P[], i: number): Front {
  const a = p[i], b = p[(i+1)%p.length]
  const w = dist(a,b)
  const {lot} = front.address ?? {}
  const bays = front.lane?.returnBays??(lot === 119 ? 4 : lot === 111 ? 5 : lot === 114 && i === 4 ? 6 :
    lot === 99 && i === 2 ? 3 : Math.max(1,Math.round(w/(lot ? 1.94 : 2.19))))
  return {
    ...front, w, face:along(a,b), bays, bw:w/bays, seed:front.seed+i*31, door:-1,
    entry:undefined, counter:undefined, shutter:false, portico:false, hasBay:false, room:-1, fitting:null, awning:false, trade:-1, gable:false,
  }
}

// Projecting shop boxes sit between ordinary casements. Avoid running
// a single repeated display all the way down a long commercial frontage.
export function projecting({hasBay,bays,lane}:Front,i:number){
  if(!hasBay||i===0||i===bays-1)return false
  return lane?.bay?.includes(i)??true
}
