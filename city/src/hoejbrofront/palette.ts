// Højbro Plads 15, 17 and 19. Adjust the regular street façades after
// siting their doors so the steps and fittings stay on the original plots.
const houses:Partial<Record<string,[floors:number,h:number,color:number,tile:number]>>={
  'Øster:44':[3,11.538,0xe6d6b8,0x514b45],
  'Øster:45':[4,14.897,0xd7bf83,0x975032],
  'Øster:46':[4,14.183,0xd89a77,0x504843]
}

export function squareRow(key:string,w:number,base:number){
  const house=houses[key]
  if(!house)return
  const [floors,h,color,tile]=house
  return {floors,h,color,tile,bays:5,bw:w/5,y:(h-base-.2)/floors,
    sash:0xf1eddd,edge:0xe8d6ac,portico:false,shutter:false,kind:3}
}
