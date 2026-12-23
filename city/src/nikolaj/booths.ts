import {random} from '../geometry'
import {face,rect} from './site'

type Roof='barrel'|'ridge'|'gable'|'lean'|'tilt'|'shade'|'rail'|'bench'|'basket'
export type Trade='butcher'|'tripe'|'dairy'|'garden'|'iron'|'clothes'|'dealer'
type Pitch=[x:number,n:number,bearing:number,width:number,roof:Roof,trade?:Trade,shut?:boolean]

// Christensen counted 82 booths AND pitches. Sterm gives the outline,
// Holm and Klæstrup show some groups and their proportions. Interpolate
// the spaces, uses and irregular rows between them. The point is always
// the middle of the selling edge, bearing clockwise from the north.
const pitches:Pitch[]=[
  // Viingaardstræde. The last group ends at the path from Skvaldergade.
  [2.91,-34.86,183,3.19,'lean'],
  [7.03,-34.16,178,3.87,'barrel'],
  [11.19,-34.48,176,3.67,'ridge','butcher',true],
  [15.32,-33.95,184,3.41,'gable'],
  [20.21,-33.38,178,4.03,'barrel'],
  [24.14,-33.76,176,3.04,'lean'],
  [27.95,-33.09,183,3.71,'ridge'],
  [32.13,-32.95,181,3.34,'barrel','butcher',true],
  [35.87,-32.63,179,3.28,'barrel'],
  [40.38,-32.1,183,3.5,'barrel'],
  [44.88,-32.52,174,3.31,'ridge','butcher',true],
  [48.91,-32.84,179,3.91,'barrel'],
  [53.17,-32.08,183,3.42,'lean'],

  // Hvælvingen, the south group in Rørbye's view and the return
  // north of the great buttresses.
  [-4.78,-13.21,276,3.02,'barrel'],
  [-4.08,-16.8,280,3.43,'gable'],
  [-3.19,-20.48,281,2.83,'tilt'],
  [-3.1,-24.12,280,3.43,'lean'],
  [-2.46,-28.08,277,3.23,'barrel'],
  [-1.58,-32.16,280,3.72,'ridge'],
  [-9.83,12.69,280,3.24,'ridge','butcher',true],
  [-10.11,16.32,278,3.16,'lean'],
  [-10.49,20.35,282,3.72,'barrel'],
  [-10.76,24.31,277,3.29,'ridge'],
  [-11.45,28.16,278,3.31,'tilt'],
  [-12.03,31.72,279,2.9,'barrel'],

  // Toward Store Kirkestræde and Lille Kongensgade.
  [-8.61,36.03,355,3.42,'gable'],
  [-4.27,35.64,357,4.41,'barrel'],
  [1.73,36.03,1,3.91,'lean','butcher',true],
  [6.63,36.39,353,4.65,'ridge'],
  [11.26,36.84,354,3.73,'barrel'],
  [15.97,36.01,2,4.58,'gable'],
  [20.94,36.57,7,3.93,'tilt'],
  [25.68,36.98,357,4.11,'ridge'],
  [30.07,36.13,4,3.46,'barrel','butcher',true],
  [35.03,36.76,356,4.24,'barrel'],
  [39.76,37.14,358,4.36,'ridge'],
  [44.68,36.81,3,4.51,'lean'],
  [49.57,37.37,352,3.52,'barrel'],
  [53.59,37.56,356,3.58,'gable','butcher',true],

  // Ends facing Kirkestien. Leave the centre open to the drill ground.
  [55.47,-27.42,86,3.21,'barrel','butcher',true],
  [55.31,-23.32,93,3.48,'ridge'],
  [55.72,-19.35,87,3.38,'lean'],
  [55.82,18.48,92,3.71,'tilt'],
  [55.31,22.95,88,4.2,'barrel'],
  [55.64,27.56,91,4.36,'lean'],
  [55.84,32.06,87,3.69,'ridge','butcher',true],

  // Amager women, petty grocers and tripe sellers inside the ring.
  [3.19,-23.58,82,3.02,'bench','dairy'],
  [4.42,-27.02,98,2.79,'ridge','tripe'],
  [12.73,-25.15,354,3.98,'shade','garden'],
  [17.36,-24.46,4,3.23,'basket','garden'],
  [26.11,-25.21,348,3.56,'lean','dairy'],
  [30.86,-24.64,2,3.44,'bench','garden'],
  [36.01,-25.34,12,3.24,'shade','tripe'],
  [-2.04,18.62,102,3.85,'lean','garden'],
  [-2.89,23.36,88,3.94,'barrel','dairy'],
  [5.02,27.78,177,4.16,'shade','garden'],
  [10.26,28.11,185,3.56,'lean','tripe'],
  [15.04,27.23,170,3.15,'basket','garden'],
  [20.12,28.06,186,3.88,'barrel','dairy'],
  [25.04,27.43,173,3.37,'basket','garden'],

  // The eastern L, mostly open pitches among the backs of Holmensgade.
  // Holm's view along Viingaardstræde catches this ragged southern edge.
  [65.81,-31.35,182,3.69,'lean','dealer'],
  [70.41,-31.56,174,4.27,'ridge','clothes'],
  [75.12,-31.31,179,3.94,'barrel'],
  [79.42,-31.01,185,3.36,'tilt'],
  [83.73,-30.68,177,4.02,'lean','iron'],
  [88.31,-30.84,180,4.21,'gable','dealer'],
  [92.98,-30.24,176,3.73,'tilt','clothes'],
  [97.5,-30.05,183,3.82,'ridge','clothes'],
  [101.85,-29.85,176,3.7,'barrel','iron',true],
  [105.68,-28.87,170,2.75,'gable'],
  [63.27,-24.97,261,3.88,'rail','clothes'],
  [63.98,-19.46,275,4.11,'shade','dealer'],
  [63.24,-3.08,273,3.39,'bench','iron'],
  [63.96,2.71,267,3.86,'rail','clothes'],
  [64.36,7.61,279,3.27,'bench','dealer'],
  [64.08,12.38,273,3.71,'shade','iron'],
  [64.32,17.92,272,4.34,'bench','clothes'],
  [78.35,13.43,88,3.96,'rail','clothes'],
  [77.81,5.08,95,3.68,'bench','iron'],
  [75.23,-21.04,344,4.21,'rail','clothes'],
  [87.11,-21.94,187,4.07,'shade','iron'],
  [96.41,-19.81,162,4.37,'bench','dealer'],
]

const r=random(971840)
export const booths=pitches.map(([x,n,bearing,w,roof,trade='butcher',shut=false],id)=>{
  const a=bearing*Math.PI/180
  const g=face(x,n,x+Math.cos(a),n-Math.sin(a))
  const hut=roof!=='shade'&&roof!=='rail'&&roof!=='bench'&&roof!=='basket'
  const open=!shut&&roof!=='tilt'
  const end=w*.5,depth=hut?2.151+r()*.704:roof==='shade'?1.966:roof==='rail'?1.343:roof==='basket'?1.141:.524
  const top=2.118+r()*.247
  const rise=roof==='lean'?.313+r()*.287:.542+r()*.424
  const lip=roof==='tilt'?1.001:open?.319:.086
  const footprint=rect(g,-end-.041,end+.041,-depth-.039,lip)
  const braces=hut&&open&&id%5===1?[-1,1].map(s=>{
    const v=s*(end-.069)
    return rect(g,v-.047,v+.047,.74,1.153)
  }):[]
  return {id,g,w,end,depth,top,rise,open,hut,trade,roof,footprint,braces}
})

export type Booth=typeof booths[number]
