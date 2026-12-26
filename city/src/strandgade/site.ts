import {type Wing} from '../courts'
import {face,path,pt} from '../frelsers/site'
import {along,dist,type P,type V} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import type {Grove} from '../rosenborg/walks'

const wing=(a:P,b:P,c:P,d:P,span?:number,ratio=.5):Wing=>{
  const [A,B,C,D]=path(a,b,c,d)
  const gate:Wing['gate']=span?[dist(A,B)*ratio,dist(C,D)*ratio,span]:undefined
  return {p:[A,B,C,D],gate}
}
export const frontOf=(w:Wing)=>along(w.p[0],w.p[1])
export const span=(w:Wing)=>dist(w.p[0],w.p[1])
export const spot=(x:number,n:number,a=0)=>face(x,n,x+Math.cos(a),n+Math.sin(a))

// Coordinates follow the church survey. Go along x towards Wilders Bro
// and increase n going from the canal to Strandgade.
export const irgens=wing([59.832,282.559],[77.048,282.898],[78.556,265.681],[61.344,265.366])
export const guard=wing([34.064,282.045],[59.817,282.556],[60.835,270.949],[34.913,270.521],3.311,.821)
export const armoury=wing([78.563,265.664],[82.498,221.153],[72.076,220.694],[68.104,265.468],3.146,.372)
export const south=wing([72.051,220.694],[53.653,219.96],[52.451,232.381],[70.923,233.088])
export const stables=wing([67.858,236.502],[30.728,235.311],[30.194,243.047],[67.143,244.251],3.731,.363)
export const mess=wing([42.465,246.339],[43.844,267.734],[51.603,267.256],[50.121,245.854])

// Bjørn's red house and the big shell above the street door. The east
// side meets the canal obliquely. The southwest service gate points
// straight across Store Kongensgade to the foundry.
export const house=wing([89.432,283.056],[122.72,283.601],[122.993,271.827],[90.461,271.236],3.576,.593)
export const returnRange=wing([94.022,232.497],[90.471,271.205],[100.749,271.392],[104.003,232.646],3.04,.398)
export const canalside=wing([138.573,283.843],[128.482,222.275],[116.634,222.081],[126.712,283.646],3.118,.466)
export const bay=wing([122.745,283.611],[126.689,283.654],[124.719,271.841],[123.013,271.831])
export const ironGate=wing([116.607,222.053],[94.982,221.723],[94.03,232.477],[118.282,232.854],3.698,.265)
export const works=wing([96.087,210.246],[126.812,210.727],[125.098,199.628],[97.112,199.174],4.024,.546)
export const moulding=wing([101.418,152.795],[98.171,187.698],[103.462,188.026],[106.741,152.91])
export const machine=wing([97.151,199.154],[109.649,199.329],[109.951,188.442],[98.147,187.771])
export const eastWall=wing([125.077,199.597],[119.105,160.847],[113.946,160.971],[119.104,199.478],3.087,.399)
export const waterGate=wing([117.963,153.146],[106.757,152.948],[106.051,161.055],[119.124,160.841],3.713)
export const smith=spot(102.666,172.381,-1.477)
export const drive=spot(102.521,183.074,-1.477)
export const flues=[
  {x:101.666,n:172.336,height:14.165},
  {x:100.586,n:183.07,height:17.751},
  {x:105.828,n:193.368,height:13.488}
]

export const shopFront=along(moulding.p[2],moulding.p[3])
export const shopWidth=dist(moulding.p[2],moulding.p[3])
export const postsAlongFoundry=[.153,8.255,12.616,18.066,22.189,26.578,31.12,shopWidth-.151]
export const forgeWalls=[
  rectangle(frontOf(moulding),0,span(moulding),-.233,0),

  ...postsAlongFoundry.map(x=>rectangle(shopFront,x-.124,x+.124,-.234,-.025)),
  rectangle(shopFront,shopWidth-.229,shopWidth,-5.069,-.251),
  rectangle(drive,-4.049,2.047,-2.861,1.377),
  rectangle(smith,-1.694,1.725,-2.197,.481),
]

// The paired hoist house to the east of the barracks was still private.
export const rawert=wing([-13.199,207.214],[38.331,208.386],[38.65,194.521],[-13.003,193.483],3.667)
export const messWing=wing([-12.977,193.443],[-4.214,193.621],[-3.903,175.133],[-12.739,174.77])
export const officers=wing([38.356,208.394],[42.876,208.462],[43.198,196.665],[38.688,196.541])
export const store=wing([43.051,208.472],[76.374,209.679],[77.035,201.467],[43.341,200.58],3.342,.531)
export const warehouse=wing([30.289,151.439],[-7.049,150.805],[-7.134,162.672],[30.069,163.268])
export const gate=wing([46.474,151.721],[30.316,151.454],[30.183,160.731],[46.261,160.991],3.924)
export const borre=wing([82.574,152.425],[46.491,151.749],[46.295,163.523],[81.331,164.102],3.976,.751)
export const sundries=wing([83.899,209.976],[89.051,152.598],[82.598,152.441],[76.408,209.692],3.241,.456)

export const hoarding=spot(261.421,161.957,.079)
export const shears=spot(331.498,157.017,3.22)
export const sacks=spot(307.601,97.525,1.808)
export const biscuit=spot(312.79,-13.379,.01)
export const loftSteps=spot(375.67,-12.941,1.476)
export const sunning=spot(468.34,8.981,.136)
export const watch=spot(355.474,-18.48,1.537)
export const posts=(f:ReturnType<typeof spot>,long:number,wide:number,total:number)=>
  Array.from({length:total},(_,i)=>[-1,1].map(s=>{
    const x=(i/(total-1)-.5)*long,n=wide*.5*s
    return rectangle(f,x-.132,x+.132,n-.142,n+.142)
  })).flat()

export function through({p,gate}:Wing,extra=2.196){
  if(!gate)throw new Error('Missing opening')
  const f=along(p[0],p[1]),r=along(p[3],p[2])
  return [f.point(gate[0],extra),f.point(gate[0],0),r.point(gate[1],0),r.point(gate[1],-extra)]
}

export const passages=[
  [pt(38.1,291.633),...through(guard),pt(55.954,254.196),...through(armoury).reverse(),pt(87,249.972)],
  [pt(45.69,231.807),...through(stables),pt(55.824,250.181)],
  [pt(108.517,294.527),...through(house),pt(110.831,252.816),...through(ironGate).reverse(),
    ...through(works),pt(113.616,192.026),pt(112.583,178.571),...through(waterGate).reverse(),pt(112.543,146.936)],
  [pt(87.258,248.131),...through(returnRange),pt(112.742,250.488),...through(canalside).reverse(),pt(139.157,256.324)],
  [pt(112.522,177.585),...through(eastWall).reverse(),pt(123.031,177.593)],
  [pt(141.722,291.843),pt(140.471,275.322),pt(131.113,220.381),pt(122.114,165.563),pt(119.218,146.314)],
  [pt(11.342,213.771),...through(rawert),pt(13.316,175.834),pt(38.293,172.568),...through(gate).reverse(),pt(38.429,144.419)],
  [...through(store),pt(60.291,189.68),pt(57.902,172.619),...through(borre).reverse()],
  [pt(70.271,184.684),...through(sundries).reverse(),pt(91.36,180.359)],
  path([93.138,142.815],[90.536,176.859],[86.642,216.034],[82.247,256.877],[82.533,290.426]),
  path([2.531,212.541],[44.388,212.861],[91.206,215.736],[127.553,216.664]),
  path([143.925,295.442],[112.484,292.124],[85.988,290.382],[53.286,290.827],[1.339,289.216]),
  path([-9.485,142.74],[38.141,142.41],[86.297,142.989],[112.543,146.936]),
  path([104.144,108.292],[150.05,107.623],[191.527,107.286],[235.186,108.416],[262.459,107.122],
    [270.013,82.344],[285.315,20.87],[295.512,-20.622],[302.313,-32.194],[323.714,-33.484]),
  path([151.126,145.88],[195.457,149.11],[223.563,153.197],[256.428,157.515],[297.691,156.712],
    [310.171,156.13],[341.963,160.387],[392.117,167.314],[443.081,171.57],[487.786,174.185],[565.244,181.043]),
  path([298.31,263.1],[300.447,214.776],[300.645,190.51],[298.652,166.617],[298.412,157.416]),
  path([324.114,45.149],[313.362,72.712],[309.858,94.413],[307.391,103.049],[304.018,109.027],[292.98,110.381]),
  path([323.714,-33.484],[337.468,-32.017],[348.688,-25.938],[354.23,-4.581],[357.374,15.368],[352.089,28.648],
    [353.697,37.348],[367.492,37.172],[381.238,37.238]),
  path([400.189,46.116],[404.113,88.138],[398.341,97.296],[390.241,121.438],[433.298,124.038],[439.428,83.739],
    [438.67,46.23],[462.274,45.211],[513.538,44.565]),
  path([385.222,29.571],[386.215,4.741],[395.631,-17.155],[395.631,-34.288],[423.811,-31.237],[454.701,-25.818],
    [510.791,-15.776],[525.861,6.472],[581.64,18.678],[592.388,60.484],[586.517,101.647],[573.435,128.657],[521.65,126.778]),
  path([111.122,175.821],[106.994,177.023],[104.372,176.619],[101.78,176.824],[102.411,174.813],[105.426,174.438],[111.478,174.757])
]
export const strandgadeTracks=passages.filter((_,i)=>![1,3,7,8,11].includes(i))
export const strandgadeTrees:Grove[]=[
  [36.927,251.37,.747],[61.07,261.423,.731],[116.517,256.716,.592],
  [28.722,186.523,.81],[32.291,189.464,.66],[70.118,194.583,.717],
  [206.881,103.238,.86],[236.228,103.599,.772],[268.653,96.393,.726],
  [277.401,44.776,.639],[293.442,-9.819,.773],[333.436,-10.217,.739],
  [344.232,17.844,.63],[409.742,44.432,.846],[432.637,104.67,.647],[479.453,30.746,.666],
  [504.478,32.33,.829],[563.381,86.647,.724],[586.796,24.483,.737]
].map(([x,n,scale])=>({at:pt(x,n),height:1.034,scale}))
export const strandgadeFires=flues.map(({x,n,height},i)=>{
  const [u,v]=pt(x,n)
  return {start:[u,height,v] as V,size:i===1?.353:.242,power:1.04,phase:2.217*i,length:19.113,height:9.127,heading:-.29}
})
