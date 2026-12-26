import {random} from '../geometry'

// Five uneven downstrokes. A brief clap of the primaries falls away
// into the softer sound of air through the spread tail on each beat.
export function flutter(context:BaseAudioContext){
  const sr=context.sampleRate,rand=random(35891)
  const buffer=context.createBuffer(1,Math.ceil(sr*.783),sr)
  const samples=buffer.getChannelData(0)
  for(let n=0;n<5;n++){
    const start=Math.floor(sr*(n*.143+rand()*.019))
    const speed=.87+rand()*.247
    let low=0,mid=0,high=0
    for(let i=0;i<sr*.178&&i+start<samples.length;i++){
      const t=i/sr*speed
      const x=rand()*2-1
      high+=.47*(x-high)
      mid+=.137*(high-mid)
      low+=.032*(mid-low)
      const clap=(high-mid)*Math.exp(-t*138)
      const air=(mid-low)*Math.sin(Math.PI*Math.min(1,t/.101))**2
      const flick=(high-mid)*Math.exp(-Math.abs(t-.084)*72)
      samples[i+start]+=(clap*.8+air*1.83+flick*.172)*Math.min(t*1927,1)*(1-n*.125)
    }
  }
  return buffer
}
