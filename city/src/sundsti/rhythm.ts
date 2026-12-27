// Count a stroke when the dasher bottoms out. A slight quickening,
// then a rest after eight strokes, without advancing during the pause.
export function churnTurns(time:number){
  const cycle=.924*8+1.611
  const whole=Math.floor(time/cycle)
  const t=Math.min(8,(time-whole*cycle)/.924)
  return whole*8+t+.096*(1-Math.cos(t*Math.PI/4))
}

export const toss=2.617,flight=1.109

// An even release comes from the player on the left of the local axis.
// Age is seconds since launch. The other player catches at age = flight.
export function hoop(time:number){
  const turn=Math.floor(time/toss)
  return {turn,age:time-turn*toss,side:turn%2?1:-1}
}
