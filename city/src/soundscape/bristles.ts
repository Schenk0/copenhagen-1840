import {random} from '../geometry'

// A fine-toothed comb pulls through the length of the lock. The draw
// quickens and the resistance falls as the ends slip free.
export function bristles(ctx:BaseAudioContext){
  const sr=ctx.sampleRate,rng=random(12436)
  const sound=ctx.createBuffer(1,Math.round(sr*.908),sr)
  const wave=sound.getChannelData(0)
  const filter=(hz:number)=>1-Math.exp(-2*Math.PI*hz/sr)
  const low=filter(1400),high=filter(5760)
  let rattle=0,body=0,edge=0
  for(let i=0;i<wave.length;i++){
    const t=i/wave.length
    const force=Math.sin(t*Math.PI)*(1-.41*t)
    const catchHair=rng()<(69+144*t)/sr
    rattle=catchHair?rng():rattle*.995
    edge+=high*(rng()-.5-edge)
    body+=low*(edge-body)
    wave[i]=(edge-body)*force*(.431+rattle)
  }
  return sound
}
