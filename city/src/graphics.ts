const profiles=['Auto','Full','Performance'] as const
const setting='kbh1840.graphics'

// Measure submitted frames, including the browser callbacks skipped while
// the GPU was busy. Isolated stalls or opening the map should not lower
// detail. Settle once per window size to avoid pulsing or reallocating
// the colour and depth buffers as the player turns.
export function graphics(button:HTMLElement,notice:HTMLElement,resize:(ratio:number)=>void){
  let profile:typeof profiles[number]='Auto'
  try{
    const choice=localStorage.getItem(setting)
    profile=profiles.find(p=>p===choice)??'Auto'
  }catch{ /* Local HTML files may not have a persistent origin. */ }
  let minimum=1,initial=1,scale=1,skip=0
  let sampling=false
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
    sampling=profile==='Auto'&&minimum<.99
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
    if(!sampling||ms<1||ms>147)return
    if(skip>0){skip--;return}
    samples.push(ms)
    if(samples.length<51)return
    sampling=false
    samples.sort((a,b)=>a-b)
    const duration=samples.slice(9,42).reduce((a,b)=>a+b)/33
    const ratio=duration<21?1:Math.max(.612, Math.min(1,scale*Math.sqrt(27/duration)))
    if(Math.abs(scale-Math.max(minimum,ratio))>.055)set(ratio)
  }
  button.onclick=choose
  return {fit,measure,choose}
}
