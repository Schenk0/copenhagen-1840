import rooms from '../../assets/sound/rooms/rooms.wav'
import cuts from '../../assets/sound/rooms/rooms.json'
import {type P,clamp} from '../geometry'
import {wallDistance} from '../world'
import type {chamber} from './space'
import {decode} from './recordings'

export function acoustics(ctx:AudioContext,dry:AudioNode,output:AudioNode){
  // The first bounce follows the two walls on either side of the listener.
  const echoes=[-1,1].map(s=>{
    const delay=ctx.createDelay(.18),volume=ctx.createGain(),pan=ctx.createStereoPanner()
    const cut=ctx.createBiquadFilter()
    cut.frequency.value=3700
    pan.pan.value=s*.61
    volume.gain.value=0
    dry.connect(delay).connect(cut).connect(volume).connect(pan).connect(output)
    return {s,volume,delay}
  })
  const damp=ctx.createBiquadFilter()
  damp.frequency.value=2490
  dry.connect(damp)
  // Fade the send so a church can finish ringing behind us on the steps.
  const sends={shop:ctx.createGain(),arch:ctx.createGain(),church:ctx.createGain()}
  const spaces=Object.keys(sends) as (keyof typeof sends)[]
  for(const name of spaces)sends[name].gain.value=0
  void decode(ctx,rooms).then(async source=>{
    for(const name of spaces){
      const [start,duration]=cuts[name],rate=source.sampleRate
      const impulse=ctx.createBuffer(2,Math.round(duration*rate),rate)
      for(let c=0;c<2;c++)source.copyFromChannel(impulse.getChannelData(c),c,Math.round(start*rate))
      const convolver=ctx.createConvolver()
      convolver.buffer=impulse
      damp.connect(sends[name]).connect(convolver).connect(output)
      await new Promise(requestAnimationFrame)
    }
  },()=>{}) // The wall reflections still work offline if this request fails.
  return (p:P,dx:number,dz:number,room:ReturnType<typeof chamber>,high:number)=>{
    const t=ctx.currentTime
    let street=0
    for(const {s,delay,volume} of echoes){
      const d=wallDistance(p,dx*s,dz*s,24)
      delay.delayTime.setTargetAtTime(clamp(d*2/343,.007,.137),t,.399)
      volume.gain.setTargetAtTime(.287/(1+d*.3)*(1-high),t,.18)
      street+=clamp(1-d/19,0,1)*.5*(1-high)
    }
    const kind=room?.church?'church':!room||room.passage||room.tail>.6?'arch':'shop'
    const level=room?room.tail*(kind==='church'?.34:kind==='arch'?.49:.92):.045+.20*street
    for(const name of spaces)sends[name].gain.setTargetAtTime(name===kind?level:0,t,.157)
    damp.frequency.setTargetAtTime(room?3750:2490,t,.216)
    return street
  }
}
