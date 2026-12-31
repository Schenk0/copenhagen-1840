// Above the shoemaker on Løvstræde and the brick front at the fish market.
// Keep the opening test independent of the house and glazing builders.
export const lane={seed:691,bay:1},market={seed:388,bay:3}

// Shallow domestic recesses on Ulfeldts Plads. Cut the same holes in
// the masonry, street glass and close joinery as for the two residents.
export function squareOpening(seed:number,bay:number,floor:number){
  if(floor===0)return seed===582&&bay===2 // 104
  if(floor===2){
    if(seed===773||seed===426||seed===lane.seed)return bay===2 // 103, 110, 120
    if(seed===770||seed===577)return bay===1 // 112, 118
    return seed===576&&bay===3 // 119
  }
  if(floor===3)return seed===421&&bay===0 // 105
  if(floor!==1)return false
  switch(seed){
    case 1627: return bay===1 // 102
    case 421: return bay===2 // 105
    case 578: return bay===1||bay===2 // 106
    case 422: return bay===0 // 107
    case 425: return bay===1 // 109
    case 427: return bay===1 // 111
    case 770: return bay===5 // 112
    case 859: return bay===6 // 113
    case 1617: return bay===1||bay===2 // 114
    case 577: return bay===4 // 118
    case 576: return bay===0 // 119
    default: return false
  }
}

export function isUpstairs(seed:number,bay:number,floor:number){
  return floor===1&&(seed===lane.seed&&bay===lane.bay||seed===market.seed&&bay===market.bay)||
    squareOpening(seed,bay,floor)
}
