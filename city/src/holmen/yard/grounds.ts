import {along,type Frame} from '../../geometry'
import {house} from './plan'

// Sterm locates the workshops. Degenkolv's plate II numbers them and his
// account gives dimensions in Danish feet. The quays use the parcel survey.
const foot=.31385
function row(f:Frame,left:number,right:number,near:number,far:number){
  return house(f.point(left,near),f.point(right,near),Math.abs(near-far))
}

export const pavilion=house([482.68,-62.91],[485.32,-76.94],70*foot)
export const stores=house([419.82,30.77],[487.65,-69.15],15.23)
const line=along([490.02,-67.62],[462.55,-176.68])
export const modern=row(line,0,171*foot,0,-15.23)
export const ancient=row(line,171*foot,112.47,0,-15.23)
export const admiralty=house([472.52,51.57],[464.59,10.58],11.76)
export const outfitter=house([509.22,45.21],[498.74,47.27],28*foot)
export const cooper=house([525.76,-61.04],[556.91,-66.51],7.28)

// Sail loft over the weigh house, small smithy, twelve hearths of the
// heavy forge, then the much deeper anchor smithy with the steam hammer.
export const smiths=along([398.96,80.34],[552.96,50.32])
export const loft=row(smiths,0,232*foot,0,-35*foot)
export const forge=row(smiths,232*foot,426*foot,0,-35*foot)
export const anchors=row(smiths,426*foot,500*foot,0,-88*foot)
export const captain=row(smiths,70,70-120*foot,-79*foot,-59*foot)
export const quarters=[0,1].map(i=>{
  const q=70-120*foot+i*100*foot
  return row(smiths,q,q+20*foot,-35*foot,-59*foot)
})
export const wash=house([386.32,145.21],[388.24,131.53],24*foot)
export const stables=house([426.94,116.79],[456.32,117.46],11.48)
export const salvage=house([418.79,138.58],[397.48,138.07],6.78)
export const sailLoft=house([612.57,87.71],[555.49,124.19],45*foot)
export const sailmakers=house([604.79,73.75],[587.05,45.989],40*foot)
export const pitch=house([566.53,-10.51],[570.53,8.66],11.72)
export const oldArchive=house([570.53,8.66],[574.72,28.74],11.72)
export const limeHouse=house([577.12,-6.64],[581.35,2.38],5.04)

export const rope=house([528.32,-276.29],[674.92,52.21],12.647)
export const hemp=row(rope.f,rope.w-23.19,rope.w,8.68,0)
export const tarShed=house([522.02,-253.65],[532.95,-229.45],7.34)
export const yarn=house(rope.f.point(0,-41.16),rope.f.point(0,-12.647),9.92)
export const boatyard=house([653.88,-60.93],[592.21,-203.13],11.16)
export const surgeon=house([680.24,-64.54],[691.91,-66.93],6.32)
export const launches=house([703.47,-74.67],[750.95,-41.56],14.55)
export const cauldron=house([766.78,-21.55],[778.42,-13.02],11.71)
export const spars=house([860.79,-184.05],[895.21,-168.7],23.11)
export const secondary=house([797.41,-213.81],[828.92,-199.73],9.29)
export const foreman=house([767.53,-208.92],[778.73,-203.88],6.52)
export const frost=house([900.76,-181.84],[910.18,-177.57],6.12)
