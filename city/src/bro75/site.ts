// The fixed deck from Strand runs out at the western hinge. Put the
// two stone cribs either side of the channel seen in the parcel strip.
export const leafHalf=5.35
export const centre=(length:number)=>length*(49.5/94.147)

// The leaves meet on the crown. The grade is an interpretation of the
// side elevation in Petersen's view and the later photograph from Brogade.
// The deck planking, approaches, actors and camera share this profile.
export function knipDeck(x:number,length:number){
  const m=centre(length),u=Math.abs(x-m)
  const fixed=(x<m?m:length-m)-leafHalf
  return .109+(u<leafHalf?1.187+.124*(1-u/leafHalf):1.187*(1-(u-leafHalf)/fixed))
}
