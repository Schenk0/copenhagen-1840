import type {Wall} from '../mason'

export type House={
  floors:number
  bays:number
  eave:number
  rise:number
  paint:number
  roof:number
  door?:number
  tavern?:number
  sash?:number
  join?:number
  family?:Wall
  attic?:'mansard'|'pediment'|'gable'|'hip'
  dormers?:number[]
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
  10:{floors:3,bays:4,eave:10.58,rise:4.587,paint:0xc9a566,roof:umber,door:3,
    sash:0xe5d6b3,join:0x493729,dormers:[.264,.734],stacks:[.668],shutters:[0],blinds:[0,1,2],attic:'hip'},
  11:{floors:3,bays:5,eave:11.198,rise:4.941,paint:0xaeb6ad,roof:red,door:4,tavern:2,
    shop:6,join:0x33403a,dormers:[.229,.739],stacks:[.519],framed:true},
  12:{floors:4,bays:5,eave:13.996,rise:4.667,paint:0xc58b42,roof:0x8c412e,door:0,
    sash:0xe5d7bd,join:0x424e47,dormers:[.208,.5,.792],stacks:[.692],ironwork:true,base:.963},
  13:{floors:3,bays:4,eave:10.301,rise:3.794,paint:0x81979b,roof:umber,door:0,
    join:0x364442,dormers:[.23,.751],stacks:[.329],framed:true,shop:5},
  14:{floors:3,bays:6,eave:10.986,rise:4.494,paint:0xd9b064,roof:red,door:5,
    sash:0xece1c3,join:0x344e43,attic:'gable',stacks:[.124,.734],blinds:[0,1,2]},
  15:{floors:2,bays:3,eave:7.975,rise:5.211,paint:0xa46042,roof:0x823d2d,door:2,
    family:'red',join:0x5d452e,dormers:[.421],stacks:[.73],shutters:[0,1],ironwork:true},
  16:{floors:3,bays:5,eave:10.98,rise:4.931,paint:0xd9a65a,roof:slate,
    join:0x534132,attic:'mansard',dormers:[.114,.886],stacks:[.221,.843],framed:true},
}
