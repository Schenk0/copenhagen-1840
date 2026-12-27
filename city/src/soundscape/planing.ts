import {random} from '../geometry'

// A short bed of fibre tearing against a blade. The plane's actual
// forward speed controls the loudness and pitch in the workshop.
export function planing(ctx:BaseAudioContext){
  const sr=ctx.sampleRate,rng=random(186)
  const sound=ctx.createBuffer(1,Math.ceil(sr*.783),sr)
  const wave=sound.getChannelData(0)
  const cut=(hz:number)=>1-Math.exp(-2*Math.PI*hz/sr)
  const edge=cut(5260),body=cut(832),grain=cut(278)
  let a=0,b=0,c=0,snag=0
  const decay=Math.exp(-461/sr)
  for(let i=0;i<wave.length;i++){
    const force=rng()-.5
    a+=edge*(force-a)
    b+=body*(a-b)
    c+=grain*(b-c)
    snag=rng()<113/sr?.41+.59*rng():snag*decay
    wave[i]=((a-b)*.515+(b-c)*1.422)*(.57+.659*snag)
  }
  return sound
}
