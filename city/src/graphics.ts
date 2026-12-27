const profiles=['Auto','Full','Performance'] as const
const setting='kbh1840.graphics'

// Measure submitted frames, including the browser callbacks skipped while
// the GPU was busy. Calibrate once and reserve a single further drop
// for sustained overload at the next deliberate change of view.
export function graphics(button:HTMLElement,notice:HTMLElement,resize:(ratio:number)=>void){
  let profile:typeof profiles[number]='Auto'
  try{
    const choice=localStorage.getItem(setting)
    profile=profiles.find(p=>p===choice)??'Auto'
  }catch{ /* Local HTML files may not have a persistent origin. */ }
  let minimum=1,initial=1,scale=1,skip=0
  let phase:'opening'|'watch'|'done'='done'
  let slow=false,pending=0
  const samples:number[]=[]
  let timer:number|undefined

  function set(ratio:number){
    scale=Math.max(ratio,minimum)
    button.textContent='Q   Graphics · '+profile
    button.title='Scene resolution at '+Math.round(100*scale)+'%. Select the next graphics setting.'
    resize(scale)
  }
  function fit(width:number,height:number){
    minimum=Math.min(1,Math.sqrt(960*540/(width*height)))
    // Avoid beginning the first turn with an untested full-size framebuffer.
    initial=Math.min(1,Math.sqrt(1440*810/(width*height)))
    calibrate()
  }
  function calibrate(){
    skip=11
    samples.length=0
    slow=false
    pending=0
    phase=profile==='Auto'&&minimum<.99?'opening':'done'
    set(profile==='Performance'?.6:profile==='Auto'?initial:1)
  }
  function choose(){
    profile=profiles[(profiles.indexOf(profile)+1)%profiles.length]
    try{localStorage.setItem(setting,profile)}catch{ /* Use the session setting. */ }
    calibrate()
    notice.textContent='Graphics · '+profile
    notice.hidden=false
    clearTimeout(timer)
    timer=window.setTimeout(()=>{notice.hidden=true},1860)
  }
  function measure(ms:number){
    if(phase==='done'||ms<1||ms>147)return
    if(skip>0){skip--;return}
    samples.push(ms)
    if(samples.length<51)return
    samples.sort((a,b)=>a-b)
    // Keep alternating one- and two-refresh intervals in the average.
    // Cap larger outliers so a one-off upload has little influence.
    const limit=2*samples[25]
    const duration=samples.reduce((total,t)=>total+Math.min(limit,t),0)/samples.length
    samples.length=0
    const floor=Math.max(minimum,Math.min(.612,initial))
    if(phase==='opening'){
      // Scale pixel count with the frame budget. A fast 1440-wide probe
      // does not imply the GPU can sustain twice as many pixels.
      const ratio=Math.max(floor,Math.min(1,initial*Math.sqrt(27/duration)))
      if(Math.abs(scale-ratio)>.055)set(ratio)
      phase=scale-floor>.055?'watch':'done'
      skip=11
      return
    }
    // Require two slow windows. Drop a queued change if play recovers
    // before the next cut. Keep isolated loading spikes out of the vote.
    if(duration>42&&slow)pending=Math.max(floor,scale*Math.sqrt(32/duration))
    if(duration<37)pending=0
    slow=duration>42
  }
  function transition(){
    if(!pending)return
    phase='done'
    set(pending)
    pending=0
  }
  button.onclick=choose
  return {fit,measure,choose,transition}
}
