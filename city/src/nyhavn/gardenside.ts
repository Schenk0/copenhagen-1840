import type {House} from './houses'

const brick=0xa55239,clay=0x9d5031,pitch=0x50443e
const chalk=0xe7dcbf,green=0x45473c

// The two broad gables belonged to the same house long before the legal
// merger of nos. 280 and 281. The 1846 upper floors at 274 and 279 are absent.
export const gardenHouses:Record<number,House>={
  273:{floors:4,bays:6,eave:13.672,rise:4.639,paint:0xe4ddca,roof:pitch,
    sash:0xc2b599,join:0x49332b,stacks:[.571],dormers:[.194,.504,.806],tavern:5,
    coach:{x:1.591,w:2.444,spring:2.988,rise:.735}},
  274:{floors:3,bays:5,eave:10.926,rise:4.631,paint:0xac6c57,roof:clay,door:0,
    family:'red',join:0xd9cdae,sash:0xe9debd,stacks:[.257,.861],dormers:[.232,.721]},
  275:{floors:3,bays:5,eave:10.78,rise:5.21,paint:0xd7c6a9,roof:clay,
    sash:chalk,join:green,projection:3,attic:'gable',gableBays:3,stacks:[.387],tavern:1,
    coach:{x:1.729,w:2.611,spring:3.121,rise:.93}},
  276:{floors:3,bays:6,eave:11.226,rise:5.792,paint:0xa8adb1,roof:0x4e5053,
    sash:chalk,join:0x524130,attic:'mansard',dormers:[.112,.89],stacks:[.181,.839],
    coach:{x:1.946,w:2.815,spring:3.077,rise:1.056}},
  277:{floors:4,bays:7,eave:13.823,rise:4.896,paint:0xb4b0a7,roof:brick,
    sash:0xf0e3c9,join:0x4d3021,dormers:[.253,.488,.737],stacks:[.207,.871],base:1.387},
  278:{floors:3,bays:6,eave:10.428,rise:5.322,paint:0xd4ba81,roof:0x954a35,
    sash:0xe9d8b8,join:green,stacks:[.286],dormers:[.118,.367,.634,.883]},
  279:{floors:3,bays:6,eave:11.414,rise:5.368,paint:0xce8650,roof:brick,
    sash:chalk,join:0x473923,dormers:[.281,.72],stacks:[.458],framed:true,
    coach:{x:1.957,w:3.106,spring:3.246,rise:1.039}},
  280:{floors:3,bays:10,eave:10.881,rise:5.797,paint:0xa54031,roof:clay,
    sash:0xf0dfbb,join:0x4b3329,tavern:[3,5],stacks:[.193,.694],
    coach:{x:15.981,w:2.985,spring:3.116,rise:1.221}},
  282:{floors:3,bays:9,eave:10.695,rise:5.881,paint:0xdfb65d,roof:0x964633,
    sash:chalk,join:0x52382a,stacks:[.177,.697],
    coach:{x:1.852,w:2.882,spring:3.018,rise:.934}},
  283:{floors:3,bays:5,eave:10.334,rise:4.497,paint:0xc7b392,roof:0x605649,door:2,
    sash:0xebe1bd,join:0x4d4d40,stacks:[.345],attic:'hip',dormers:[.227,.735],tavern:4}
}
