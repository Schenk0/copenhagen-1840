import {read,type Bytes} from '../delivery'
import {random} from '../geometry'

type Cut=readonly [number,number]
export type Sample={buffer:AudioBuffer,cut:Cut}

// Decoding detaches the input. Preserve the embedded copy for a retry.
export async function decode(ctx:AudioContext,file:string|Bytes,priority:RequestPriority='auto'){
  return ctx.decodeAudioData(typeof file==='string'?(await read(file,priority)).buffer:file.slice().buffer)
}

// A cue draws from a shuffled bag. The other listeners and sources can
// have their own order, so a passer-by never resets the walker's stride.
export function takes<K extends string>(file:Promise<AudioBuffer>,cuts:Record<K,readonly Cut[]>,seed:number){
  const rand=random(seed)
  const cues=new Map<K,{bag:Sample[],last?:Sample}>()
  let buffer:AudioBuffer|undefined
  // The main city recording contains fallback actions for a missing bank.
  void file.then(b=>{buffer=b},()=>{})
  return (key:K)=>{
    if(!buffer)return
    let cue=cues.get(key)
    if(!cue){
      cue={bag:[]}
      cues.set(key,cue)
    }
    const bag=cue.bag
    if(!bag.length)for(const cut of cuts[key])bag.push({buffer,cut})
    let i=Math.floor(rand()*bag.length)
    if(bag[i].cut===cue.last?.cut)i=(i+1)%bag.length
    const sample=bag[i]
    bag[i]=bag[bag.length-1]
    bag.pop()
    cue.last=sample
    return sample
  }
}
