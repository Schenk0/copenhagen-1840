export const course={u:6.443,n:-131,step:.693,count:124,files:8,interval:1.415,space:1.978}
export const inspection={u:-26.603,n:-144.732,ranks:2,files:7,interval:1.391}

// A soft, scuffed ribbon of dry soil where boots keep passing over
// the same ground. Darker pockets mark the stops and the slower turns.
export function wear(g:CanvasRenderingContext2D,ground:[number,number][]){
  g.save()
  g.beginPath()
  for(const p of ground)g.lineTo(...p)
  g.closePath()
  g.fillStyle='#920000'
  g.fill()
  g.clip()
  const track=(path:string,width:number,colour:string)=>{
    g.strokeStyle=colour
    g.lineWidth=width
    g.stroke(new Path2D(path))
  }
  track('M-65 -146 Q-49 -143 -36 -145 L-12 -144 Q32 -144 60 -180',6.3,'#c500164a')
  track('M-62 -99 Q-37 -95 -31 -70 L-26 -45',5.17,'#e9001752')
  track('M-45 -134 Q-49 -158 -54 -185 L-52 -205',3.31,'#cb00305c')
  track('M-49 -119 Q-13 -121 31 -158 L57 -183',4.191,'#da001257')
  track('M-64 -188 Q-31 -178 -3 -181 T53 -165',4.741,'#ea00143b')
  const half=course.count*course.step/2
  for(const sign of [-1,1]){
    const n=course.n+sign*half
    g.beginPath()
    g.ellipse(course.u-1,n,9.941,4.87,-.06,0,Math.PI*2)
    g.fillStyle='#bd003348'
    g.fill()
  }
  for(let i=0;i<course.files;i++){
    const u=course.u+(i-(course.files-1)/2)*course.interval
    const path='M'+u+' '+(course.n-half)+' q.42 '+half+' 0 '+(2*half)
    track(path,3.8,'#ce000440')
    track(path,.89,'#ff002541')
  }
  const {u,n,interval,files}=inspection
  for(let j=0;j<files;j++){
    const y=n+(j-(files-1)*.5)*interval
    track('M'+(u-4)+' '+y+' h6',4.93,'#c600112c')
    track('M'+u+' '+y+' h2',.78,'#ee004347')
  }
  g.restore()
}
