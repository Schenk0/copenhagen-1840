// Above the shoemaker on Løvstræde and the brick front at the fish market.
// Keep the opening test independent of the house and glazing builders.
export const lane={seed:691,bay:1},market={seed:388,bay:3}

export function isUpstairs(seed:number,bay:number,floor:number){
  return floor===1&&(seed===lane.seed&&bay===lane.bay||seed===market.seed&&bay===market.bay)
}
