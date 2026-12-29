import {gardenHouses} from './gardenside'
import type {Wall} from '../mason'
import type {Arch} from './fronts'

export type House={
  floors:number
  bays:number
  sideBays?:number
  eave:number
  rise:number
  paint:number
  roof:number
  door?:number
  coach?:Arch
  paired?:boolean
  tavern?:number|[number,number]
  sash?:number
  join?:number
  family?:Wall
  attic?:'mansard'|'pediment'|'gable'|'hip'
  gableBays?:number
  dormers?:number[]
  projection?:number
  gallery?:number[]
  stacks?:number[]
  shop?:number
  blinds?:number[]
  ironwork?:boolean
  framed?:boolean
  base?:number
  shutters?:number[]
}

// Lot numbers and bay counts proceed away from Kongens Nytorv. The
// register dates the extra floor at no. 15 to 1866, and no. 16 still
// has the broken roof and pediment of Edvard Gram's 1799 alteration.
const red=0x9b472f, slate=0x534e49, umber=0x79402b
export const houses:Record<number,House>={
  ...gardenHouses,
  1:{floors:3,bays:4,sideBays:7,eave:11.198,rise:4.513,paint:0xe6cc9f,roof:red,door:3,
    sash:0x5e5645,join:0x70402e,base:.999,shutters:[0],framed:true},
  2:{floors:3,bays:8,eave:10.616,rise:5.173,paint:0xb35946,roof:umber,door:1,
    sash:0xf1dfbf,join:0x485246,tavern:5,attic:'pediment',dormers:[.157,.789],stacks:[.503],ironwork:true},
  3:{floors:3,bays:5,eave:10.932,rise:5.269,paint:0xd9d3bb,roof:red,door:4,tavern:0,
    sash:0xb9baa9,join:0x464536,dormers:[.314,.583],stacks:[.58],framed:true,shop:5},
  4:{floors:2,bays:5,eave:7.677,rise:4.714,paint:0xd99c46,roof:0x984932,door:2,
    sash:0x555a4d,join:0x455353,dormers:[.16,.464,.764],stacks:[.31],shutters:[3,4]},
  5:{floors:2,bays:5,eave:7.189,rise:5.919,paint:0x7d90a6,roof:umber,door:0,
    sash:0xf1e3be,join:0x4b4035,stacks:[.831],ironwork:true},
  6:{floors:4,bays:5,eave:14.304,rise:4.971,paint:0x974634,roof:red,
    sash:0xead8b8,join:0x414838,dormers:[.116,.368,.629,.867],stacks:[.299,.798],shop:6},
  7:{floors:2,bays:4,eave:7.441,rise:4.465,paint:0xdfbe75,roof:0x85402f,door:1,
    sash:0xe9ddc9,join:0x484035,dormers:[.181,.723],stacks:[.351],blinds:[2,3],ironwork:true},
  8:{floors:3,bays:4,eave:9.928,rise:4.617,paint:0x72968c,roof:0x844535,door:3,
    sash:0xecdcb9,join:0x5b3931,dormers:[.283,.737],stacks:[.534],ironwork:true},
  9:{floors:3,bays:6,sideBays:5,eave:10.434,rise:4.292,paint:0xd3a34f,roof:red,door:2,
    sash:0x3e4543,join:0x40473f,dormers:[.215,.747],tavern:[0,4],stacks:[.476],framed:true},

  10:{floors:3,bays:4,eave:10.58,rise:4.587,paint:0xd7b572,roof:umber,door:3,
    sash:0xe5d6b3,join:0x493729,dormers:[.361,.666],stacks:[.668],shutters:[0],blinds:[0,1,2],attic:'hip'},
  11:{floors:3,bays:5,eave:11.198,rise:4.941,paint:0xc4ccc1,roof:red,door:4,tavern:2,
    shop:6,join:0x33403a,dormers:[.229,.739],stacks:[.519],framed:true},
  12:{floors:4,bays:5,eave:13.996,rise:4.667,paint:0xd49339,roof:0x8c412e,door:0,
    sash:0xe5d7bd,join:0x424e47,dormers:[.208,.5,.792],stacks:[.692],ironwork:true,base:.963},
  13:{floors:3,bays:4,eave:10.301,rise:3.794,paint:0x798fa4,roof:umber,door:0,
    join:0x364442,dormers:[.23,.751],stacks:[.329],framed:true,shop:5},
  14:{floors:3,bays:6,eave:10.986,rise:4.494,paint:0xdbb773,roof:red,door:5,
    sash:0xece1c3,join:0x344e43,attic:'gable',stacks:[.124,.734],blinds:[0,1,2]},
  15:{floors:2,bays:3,eave:7.975,rise:5.211,paint:0xa46042,roof:0x823d2d,door:2,
    family:'red',join:0x5d452e,dormers:[.421],stacks:[.73],shutters:[0,1],ironwork:true},
  16:{floors:3,bays:5,eave:10.98,rise:4.931,paint:0xd9a65a,roof:slate,
    join:0x534132,attic:'mansard',dormers:[.114,.886],stacks:[.221,.843],framed:true},

  17:{floors:3,bays:4,eave:10.47,rise:5.326,paint:0x9d6652,roof:red,family:'red',door:3,
    sash:0xe9e1c4,join:0x42504a,dormers:[.121,.5,.882],tavern:0,stacks:[.365],ironwork:true},
  18:{floors:4,bays:5,eave:13.05,rise:4.952,paint:0x869ca3,roof:umber,door:0,tavern:4,
    sash:0xe9ddc9,join:0x484035,dormers:[.253,.747],gallery:[1,3],stacks:[.117,.814]},
  19:{floors:3,bays:6,eave:9.646,rise:5.679,paint:0xad4433,roof:red,door:4,
    sash:0xf2e5cf,join:0x56352a,attic:'gable',gableBays:4,ironwork:true,stacks:[.216,.763],base:.952},
  20:{floors:3,bays:4,eave:9.734,rise:4.631,paint:0x929785,roof:slate,door:0,
    join:0x303d3f,dormers:[.229,.739],stacks:[.492],shutters:[2],blinds:[1,2,3]},
  21:{floors:3,bays:5,eave:10.906,rise:5.5,paint:0xb86440,roof:red,door:3,tavern:4,
    sash:0xe6dec5,join:0x3e4744,attic:'gable',gableBays:3,stacks:[.112,.829],ironwork:true},
  22:{floors:3,bays:6,eave:11.547,rise:5.109,paint:0xddaa4c,roof:0x463d38,attic:'mansard',
    sash:0x5d5950,join:0x393631,dormers:[.144,.5,.856],stacks:[.831],framed:true},
  23:{floors:3,bays:4,eave:10.663,rise:4.698,paint:0xe2bf83,roof:slate,door:2,tavern:0,
    sash:0xede3c9,join:0x573a2c,dormers:[.237,.759],stacks:[.723],base:1.223},
  24:{floors:3,bays:5,eave:10.927,rise:4.157,paint:0xefe3c9,roof:red,door:0,
    sash:0xece3cd,join:0x38494c,attic:'hip',dormers:[.344,.67],stacks:[.273,.788],
    blinds:[2,3,4],shutters:[1],framed:true},

  25:{floors:2,bays:5,eave:8.354,rise:5.683,paint:0xc98668,roof:0x514c44,
    sash:0xe9d5af,join:0x534135,dormers:[.093,.912],stacks:[.35,.782],projection:3,framed:true},
  26:{floors:3,bays:3,eave:10.722,rise:4.631,paint:0xd49737,roof:red,door:2,
    sash:0xf0dfbb,join:0x41392e,attic:'gable',stacks:[.671],ironwork:true},
  27:{floors:3,bays:5,eave:11.197,rise:4.977,paint:0xb75c47,roof:slate,
    join:0x41493e,dormers:[.114,.494,.882],stacks:[.35,.742],projection:3,shop:6},
  28:{floors:3,bays:3,eave:10.306,rise:4.839,paint:0xd9aa54,roof:umber,door:2,
    join:0x48322a,attic:'gable',gableBays:1,stacks:[.791],base:.919},
  29:{floors:3,bays:3,eave:9.531,rise:4.775,paint:0xd2978b,roof:red,door:2,tavern:0,
    sash:0xefe0bd,join:0x533932,dormers:[.476],stacks:[.798],blinds:[0,1],framed:true},
  30:{floors:3,bays:4,eave:10.824,rise:4.634,paint:0x87a5a7,roof:red,door:0,
    sash:0xf0e3c9,join:0x324142,dormers:[.238,.757],stacks:[.315],ironwork:true},
  31:{floors:3,bays:4,eave:10.109,rise:4.74,paint:0xddd2bb,roof:0x90412d,door:3,
    sash:0x667065,join:0x58442e,stacks:[.712],shutters:[0],ironwork:true},

  32:{floors:3,bays:5,eave:11.462,rise:5.483,paint:0xb27558,roof:0x564f45,
    family:'red',join:0x504033,stacks:[.171,.679],projection:3,base:1.381,sash:0xf0dfc7},
  33:{floors:4,bays:9,eave:13.373,rise:5.151,paint:0xad7060,roof:umber,door:0,
    family:'red',join:0x46342e,attic:'gable',gableBays:3,stacks:[.299,.806],sash:0xe9dfbd,
    base:.684,coach:{x:1.841,w:2.501,spring:2.547,rise:.735}},
  34:{floors:3,bays:4,eave:10.881,rise:5.102,paint:0xe1d6ba,roof:slate,door:0,
    join:0x3e4444,dormers:[.316,.748],stacks:[.723],paired:true},
  35:{floors:3,bays:8,eave:10.633,rise:4.936,paint:0xc79551,roof:0xa9543a,door:4,
    join:0x444d45,sash:0xe6d6c1,tavern:6,attic:'hip',dormers:[.257,.546,.747],blinds:[0,1,2],stacks:[.336,.717]},
}
