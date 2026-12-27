import {random} from '../geometry'

// Waxed thread runs over the cut edge and tightens. Irregular slips under
// tension excite the same short, damped resonance in the leather each time.
export function leather(ctx:BaseAudioContext){
  const sr=ctx.sampleRate,rng=random(145)
  const sound=ctx.createBuffer(1,Math.round(sr*.327),sr)
  const wave=sound.getChannelData(0)
  const fall=Math.exp(-328/sr),spring=2*fall*Math.cos(2*Math.PI*682/sr)
  const slope=1-Math.exp(-2*Math.PI*3680/sr)
  let a=0,b=0,rough=0,slip=0
  for(let i=0;i<wave.length;i++){
    const t=i/wave.length
    const force=Math.sin(t*Math.PI)*(1.32-.54*t)
    rough+=slope*(rng()-.5-rough)
    slip-=(66+185*force)/sr
    let pulse=0
    if(slip<=0){
      pulse=.41+.59*rng()
      slip+=.77+.52*rng()
    }
    const tone=spring*a-fall*fall*b+pulse
    b=a
    a=tone
    wave[i]=(.021*tone+.473*rough)*force
  }
  return sound
}
