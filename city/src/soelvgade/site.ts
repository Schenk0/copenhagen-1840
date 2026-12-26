import {along,dist,frame,type P} from '../geometry'
import type {Wing} from '../courts'
import {house,rectangle} from '../holmen/yard/plan'

// In metres from Sølvgade. u runs down to Rigensgade. v runs along the
// regiment's street front, increasing towards Stokhusgade.
export const axis=frame([-45,-1110],Math.cos(.3926),Math.sin(.3926))
export const pt=axis.point
export const route=(...p:P[])=>p.map(a=>pt(...a))
export const line=(u:number,v:number,x:number,n:number)=>along(pt(u,v),pt(x,n))
export const signs=[-1,1]
export function strip(u:number,v:number,x:number,n:number,d:number,entry?:number,at?:number){
  const h=house(pt(u,v),pt(x,n),d)
  const c=at??h.w/2
  const gate:Wing['gate']=entry?[c,c,entry]:undefined
  return {...h,gate}
}
export type Range=ReturnType<typeof strip>

// The long wings and short inward returns spell a pair of angular Fs.
// The gate is on their shared diagonal rather than on either street.
export const silver=strip(103.286,-11.541,16.321,-11.541,13.738)
export const west=strip(1.946,12.262,35.371,90.422,13.804)
export function spur(h:Range,c:number,w:number,d:number){
  const q=h.f.point
  return house(q(c+w*.5,-h.depth),q(c+w*.5,-h.depth-d),w)
}
export const silverReturn=spur(silver,6.869,13.738,47.072)
export const wallReturn=spur(west,west.w-6.871,13.742,48.738)
export const shortArm=spur(silver,42.736,14.562,5.044)
export const secondArm=spur(west,42.176,14.318,5.021)
export const portal=strip(6.676,-5.474,.096,2.748,2.767,4.417)
export const corners=[
  strip(16.321,-11.541,6.676,-11.541,6.067),
  strip(-1.036,5.271,1.946,12.262,5.846)
]
export const school=strip(109.012,22.559,112.847,79.48,5.702)
export const drillHall=strip(51.447,127.635,64.574,157.972,11.326)
export const smiths=[
  strip(43.524,89.961,46.699,97.344,5.571),
  strip(47.171,98.512,50.219,105.731,5.559),
  strip(50.712,106.891,53.843,114.013,5.577),
  strip(54.371,115.184,57.379,122.244,5.619),
  strip(87.712,92.788,91.317,101.26,9.472),
  strip(90.414,106.301,94.345,115.877,6.359),
  strip(78.483,95.783,83.781,93.565,7.89)
]

export const prison=strip(81.036,190.322,103.784,243.668,7.691,3.226,27.18)
export const gaol=strip(112.573,242.29,142.578,242.29,10.994)
export const chapel=strip(139.402,193.903,94.321,193.903,7.874,2.888,12.418)
export const gateWard=strip(140.735,201.896,131.411,201.896,6.407)
export const prisoners=strip(147.581,224.231,141.448,207.942,4.052)

export const infirmary=strip(212.628,155.649,212.213,25.806,14.96,4.044,36.98)
export const surgeons=strip(173.666,125.72,173.666,87.039,11.279)
export const officers=strip(173.667,148.963,173.667,127.943,6.346,2.812)
export const laundry=strip(119.018,68.583,163.416,68.583,8.314,3.116)
export const baths=[
  strip(162.908,77.046,162.908,83.197,8.775),
  strip(126.842,77.037,126.842,82.773,6.848),
  strip(118.921,59.937,146.329,59.937,11.417),
  strip(144.83,39.17,142.644,-.081,13.402),
  strip(184.348,11.331,154.719,11.331,10.928)
]
export const depot=strip(212.837,224.618,212.837,161.412,12.783)
export const sheds=[
  strip(184.017,187.935,184.017,163.537,10.028),
  strip(167.431,242.924,197.41,242.924,11.387),
  strip(163.394,242.858,166.626,242.858,6.137),
  strip(169.665,230.947,167.102,215.915,8.881),
  strip(193.329,148.784,176.719,148.784,4.117)
]
export const sailcloth=[
  strip(213.782,268.077,213.782,258.113,16.288),
  strip(213.652,309.488,213.652,293.411,13.399),
  strip(213.382,322.967,213.382,315.213,13.993),
  strip(159.914,257.135,150.038,256.935,8.647),
  strip(170.286,313.641,153.333,313.641,9.149)
]

// Thin wall segments preserve the passage between the officers' yard
// and Rigensgade as well as both gates of the sailcloth works.
function partition(u:number,v:number,x:number,n:number,high:number,boards=false){
  const f=line(u,v,x,n),l=dist(pt(u,v),pt(x,n))
  return {f,l,high,boards,p:rectangle(f,0,l,-.156,.156)}
}
export const prisonWalls=[
  partition(103.732,243.657,162.928,243.647,3.882),
  partition(162.928,243.647,142.299,197.327,3.387),
  partition(142.299,197.327,139.411,194.167,3.387),
  partition(139.389,193.947,129.354,190.112,2.586),
  partition(124.676,189.313,89.036,190.322,2.586),
  partition(108.52,214.243,114.781,229.727,2.11,true),
  partition(117.636,230.185,143.131,230.185,2.11,true)
]
export const partitions=[
  partition(35.371,90.422,51.477,127.69,2.001,true),
  partition(64.53,157.913,72.605,176.668,2.329,true),
  partition(75.516,177.937,81.077,190.322,2.329,true),
  partition(103.052,-11.521,109.723,-11.535,2.237),
  partition(111.682,-1.13,112.974,17.292,1.981,true),
  partition(115.889,21.387,116.935,45.916,1.929,true),
  partition(119.352,82.341,123.067,121.732,1.961,true),
  partition(124.482,128.353,134.25,189.958,1.864,true),
  partition(174.047,155.438,197.636,155.685,2.538),
  partition(177.243,157.795,178.452,163.216,2.291),
  partition(185.341,192.132,194.563,231.53,2.291),
  partition(212.893,224.543,212.993,230.666,2.339),
  partition(213.16,235.053,213.16,243.625,2.339),
  partition(212.83,243.625,162.971,243.625,2.339),
  partition(213.853,268.117,213.691,274.115,2.152),
  partition(213.652,279.161,213.656,293.409,2.152),
  partition(213.701,309.484,213.46,315.311,2.152),
  partition(197.573,257.801,175.636,257.287,2.753,true),
  partition(170.353,257.221,159.942,257.135,2.753,true),
  partition(149.973,256.932,132.164,256.481,2.753,true)
]
export const soelvgadeTrees:P[]=[
  ...[178.631,186.371,193.593].flatMap((u,i)=>[85.572,96.19,106.356,130.159,140.674]
    .map(v=>pt(u,v+.127*i))),
  ...route([124.144,28.28],[122.923,43.424],[157,47.267],[170,48.778],[178,41.456],[189,32.85],
    [138.411,90.751],[143.074,102.749],[140.182,138.325],[151.844,147.081],[157.288,155.643],
    [151.773,171.536],[161.092,187.843],[153.348,200.632],[178.239,206.357],[188.227,222.442],
    [36.24,23.784],[44.844,27.412],[58.177,46.333],[68.593,50.732],
    [84.713,87.611],[112.472,106.102],[108.231,164.041],[114.271,179.213],
    [163.125,276.363],[188.243,306.449],[173.661,286.889],[167.127,298.354])
]
