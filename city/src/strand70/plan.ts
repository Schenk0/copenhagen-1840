import type {Plan} from '../courts'
import type {District} from '../district'
import {along,dist} from '../geometry'

// The four corners of Strand 70 in the 1806 cadastre. The two generated
// footprints divide this lot, leaving a gap against the house at No. 69.
export const plot:Plan=[[499.47,252.10],[511.58,256.55],[500.96,286.11],[485.51,279.66]]
const [a,b,c,d]=plot
export const street=along(a,b),harbour=along(b,c),canal=along(c,d)
export const width=dist(a,b),length=dist(b,c),end=dist(c,d)
export const centre=harbour.point(length*.5,-7.17)
export const toe=.221,step=.489,door=width*.5
export const boards=4.186
export const openBays=[1,3]

// A projecting stone foot on the two wet sides and a stack of timber
// behind the corner. The public walk round this house opened in 1843.
const footprint=[a,street.point(width+toe,0),harbour.point(length+toe,toe),canal.point(end,toe),d]
const steps=[street.point(door-1.11,0),street.point(door-1.11,step),
  street.point(door+1.11,step),street.point(door+1.11,0)]
const stack=[canal.point(boards-2.31,toe),canal.point(boards-2.31,.893),
  canal.point(boards+2.31,.893),canal.point(boards+2.31,toe)]

// The open sashes swing out to shoulder height on either side of the
// counter. Keep shoulders clear of the glass as people pass.
const sills=openBays.map(i=>{
  const x=(i+.5)*width/5
  return [street.point(x-.773,0),street.point(x-.669,.577),street.point(x+.669,.577),street.point(x+.773,0)]
})

export const strand70:District={
  sites:[{name:'Nybørs 70',x:centre[0],z:centre[1],omit:['Strand:70'],footprints:[footprint,steps,stack,...sills]}],
  visits:[],passages:[]
}
