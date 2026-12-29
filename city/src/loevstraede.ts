import type { House } from './ulfeldt'

type Trim = {
  gate?: 'wide' | 'central'
  returnBays?: number
  sign?: string
  sash?: number
  join?: number
  ashlar?: boolean
  shutter?: boolean
  blind?: boolean
  bay?: [number,number,...number[]]
  lamp?: boolean
  canopy?: boolean
}

// On the outer end of an iron stay, clear of the baker's canvas.
export const kringleOutset=1.145

// The 1806 plot numbers survived through 1840. The elevations of lost
// houses are estimates. Shop trades come from the 1840 directory. Numbers
// 120 and 121 still had separate houses and 122 had yet to be rebuilt.
const street: Record<number, [House, Trim]> = {
  120: [[4,3,10.36,.97,0xd3a44d,0x964326,0,'gable',4.70],
        {sign:'SKOMAGER',sash:0x47483d,shutter:true}],
  121: [[3,3,9.98,.76,0x99533c,0x724033,2,'gable',4.53],
        {sign:'VÆRTSHUUS',join:0x314d46,canopy:true}],
  122: [[8,2,8.29,1.12,0xe3c584,0x9c4022,6,'gable',5.04],
        {gate:'wide',sash:0x5b483b,join:0x4c4941,blind:true,lamp:true}],
  124: [[4,3,10.83,1.07,0xd8af6a,0x733e29,0,'gable',4.52],
        {sign:'BRØDBAGER',sash:0xe9ddb7,join:0x414834,bay:[1,2],canopy:true}],
  125: [[4,3,11.67,.90,0xad6d4b,0x924428,3,'dormers',4.8],
        {sign:'DESTILLATION',sash:0x464d47,join:0x513f2c,shutter:true}],
  126: [[5,3,11.93,1.14,0xd4c4a4,0x763e2a,1,'hip',4.26],
        {sign:'BOGTRYKKERIE',ashlar:true,join:0x4d4237}],
  127: [[4,3,11.04,.98,0xb7b19c,0x8e4c2b,0,'gable',4.65],
        {sash:0xe8dbc4,join:0x38493a,shutter:true}],
  128: [[6,4,13.47,.96,0xab553e,0x8e4027,5,'dormers',4.08],
        {sign:'TRAADHANDEL',sash:0xe2d6b8,bay:[2,3],canopy:true}],
  129: [[7,3,10.57,.92,0xceaa81,0x8c3d27,0,'hip',4.72],
        {ashlar:true,returnBays:8,lamp:true}],
}

// Two adjoining houses stood at the corner of Købmagergade before the
// 1847 raising. The return and the other house together had nine bays.
const northFront: [House,Trim]=[
  [8,2,8.95,1.125,0xe1c38f,0x773b2e,1,'hip',5.19],
  {returnBays:4,sign:'G. MUNCK   ·   VIINHANDEL',sash:0x474b43,join:0x51412e,bay:[2,3,5],canopy:true}
]
const northWing: [House,Trim]=[
  [5,2,8.63,.98,0xe2bf78,0x873f25,4,'gable',5.28],
  {sash:0x584633,join:0x41342a,bay:[1,2],lamp:true}
]
// The two gables on the south side survive in a 1917 photograph at
// Nationalmuseet (DMR-56985). The shop windows are conjectural.
const southFront:[House,Trim]=[
  [7,3,11.39,.815,0xd8c6a9,0x634532,3,'gable',5.17],
  {returnBays:5,sign:'G. A. HAASE   ·   SILKE OG KLÆDE',sash:0x554937,join:0x504531,bay:[2,4],lamp:true}
]
// Stage cloth on the Købmagergade side of the gate. The wing's
// household windows at the other end look out over the sawn wood.
const southWing:[House,Trim]=[
  [9,2,8.81,.947,0xce9062,0x924326,3,'dormers',4.75],
  {gate:'wide',sash:0xeee1be,join:0x314d47,bay:[5,6],lamp:true}
]
const neighbour:[House,Trim]=[
  [5,3,11.83,.98,0xd7b481,0x753629,2,'gable',4.78],
  {ashlar:true,sash:0x544235,join:0x41493c,lamp:true}
]

// Royal Danish Library, object309332. Count from the centre arch to
// Klareboderne. The opposite half of the elevation is inferred by symmetry.
const mansion:[House,Trim]=[
  [11,2,9.61,1.455,0xe4c38e,0x673f2e,5,'gable',5.692],
  {gate:'central',returnBays:5,sash:0xe6dabc,join:0x43544b}
]
const side:[House,Trim]=[
  [8,2,9.61,1.455,0xe4c38e,0x673f2e,-1,'plain',5.381],
  {sash:0xe6dabc}
]

export function laneHouse(key:string,x:number) {
  let row:[House,Trim]|undefined
  const lot=Number(key.split(':')[1])
  if(key.startsWith('Frimands:')){
    if(lot===52)row=x < -110?northFront:northWing
    else if(lot===53)row=x < -99?southWing:southFront
    else if(lot===54)row=neighbour
    else row=street[lot]
  }else if(key==='Rosenborg:7')row=x < -60?mansion:side
  if(!row)return
  const [[bays,floors,h,base,color,tile,door,roof,rise],trim]=row
  return {lot,bays,floors,h,base,color,tile,door,roof,rise,...trim}
}
