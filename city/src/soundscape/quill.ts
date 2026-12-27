import {random} from '../geometry'

// A short scratch follows the changing speed of one pen stroke. Split
// filtered noise into the dry grain of paper and the flex of the nib.
export function quill(ctx:BaseAudioContext){
  const sr=ctx.sampleRate,rand=random(10813)
  const buffer=ctx.createBuffer(1,Math.ceil(sr*.142),sr)
  const samples=buffer.getChannelData(0)
  const coefficient=(hz:number)=>1-Math.exp(-Math.PI*2*hz/sr)
  const body=coefficient(1510),treble=coefficient(4890)
  let paper=0,reed=0
  for(let i=0;i<samples.length;i++){
    const t=i/sr
    const down=Math.sin(Math.PI*Math.min(1,t/.085))
    const up=Math.sin(Math.PI*Math.max(0,(t-.086)/.056))
    const pressure=.74*down*down+.42*up*up
    paper+=treble*(rand()-.5-paper)
    reed+=body*(paper-reed)
    samples[i]=(paper-reed)*pressure*(1+.29*Math.sin(t*319)+.21*Math.sin(t*860))
  }
  return buffer
}
