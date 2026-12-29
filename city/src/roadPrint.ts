import type {RoadPlan} from './traffic'

export const span=96, resolution=1024
type Ink=OffscreenCanvasRenderingContext2D|CanvasRenderingContext2D

// Build the expensive paths once per painter. The immutable survey travels
// to the worker as numbers because Path2D cannot be cloned between threads.
export function printRoad(ctx:Ink,{yards,paths:tracks,edges,runnels,groundContacts}:RoadPlan){
  const paths=tracks.map(track=>({
    ...track,
    wheels:track.wheels.map(points=>{
      const path=new Path2D()
      for(let i=0;i<points.length;i+=2)path.lineTo(points[i],points[i+1])
      return path
    })
  }))
  const cells=new Map<number,Path2D[]>()
  for(const [key,layers] of yards.cells){
    cells.set(key,layers.map(stamps=>{
      const path=new Path2D()
      for(let i=0;i<stamps.length;i+=5){
        const x=stamps[i],z=stamps[i+1],a=stamps[i+2],b=stamps[i+3],angle=stamps[i+4]
        path.moveTo(x+a*Math.cos(angle),z+a*Math.sin(angle))
        path.ellipse(x,z,a,b,angle,0,Math.PI*2)
        path.closePath()
      }
      return path
    }))
  }
  return (cx:number,cz:number)=>{
    const scale=resolution/span
    ctx.setTransform(scale,0,0,scale,scale*(span/2-cx),scale*(span/2-cz))
    ctx.globalCompositeOperation='source-over'
    ctx.fillStyle='#000'
    ctx.fillRect(cx-span/2,cz-span/2,span,span)
    ctx.globalCompositeOperation='lighten'
    ctx.lineCap='round'
    const middle=Math.floor(cx/yards.span)+Math.floor(cz/yards.span)*128
    for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
      const set=cells.get(middle+i+j*128)
      if(!set)continue
      for(const [k,path] of set.entries()){
        ctx.fillStyle=yards.ink[k]
        ctx.fill(path)
      }
    }
    for(const {wheels,left,right,top,bottom} of paths){
      if(cx<left||cx>right||cz<top||cz>bottom)continue
      for(const path of wheels){
        const sizes=[1.6,.79,.43,.27,.15,.07]
        sizes.forEach((s,i)=>{
          ctx.lineWidth=s
          ctx.strokeStyle='rgb('+(28+37*i)+',0,0)'
          ctx.stroke(path)
        })
      }
    }
    for(const {a,b,gutter} of edges){
      if(Math.abs(a[0]-cx)>span || Math.abs(a[1]-cz)>span)continue
      const length=Math.hypot(b[0]-a[0],b[1]-a[1])
      const dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length
      function ridge(offset:number,width:number,colour:string){
        ctx.strokeStyle=colour
        ctx.lineWidth=width
        ctx.beginPath()
        ctx.moveTo(a[0]+dz*offset,a[1]-dx*offset)
        ctx.lineTo(b[0]+dz*offset,b[1]-dx*offset)
        ctx.stroke()
      }
      ridge(0,2.52,'#005600')
      ridge(0,1.35,'#00a000')
      ridge(0,.52,'#00ff00')
      if(!gutter)continue
      ridge(gutter,1.35,'#00004c')
      ridge(gutter,.94,'#000083')
      ridge(gutter,.59,'#0000ff')
    }
    for(const points of runnels) {
      if(Math.abs(points[0][0]-cx)>span||Math.abs(points[0][1]-cz)>span)continue
      // The blue channel already holds the wetness in the gutters.
      for(let j=1;j<points.length;j++){
        const [x,z]=points[j-1]
        const [u,v]=points[j]
        for(let i=0;i<4;i++){
          ctx.beginPath()
          ctx.moveTo(x,z)
          ctx.lineTo(u,v)
          ctx.strokeStyle='rgb(0,0,'+(53+i*63)+')'
          ctx.lineWidth=(2.65-i*.618)/j**.67
          ctx.stroke()
        }
      }
    }
    // Keep wear, drips and wheel tracks in RGB. Attenuate alpha for the
    // softer part of the contact shadows that falls outside the silhouette.
    ctx.globalCompositeOperation='destination-out'
    for(const {x,z,angle,a,b,strength} of groundContacts){
      if(Math.abs(x-cx)>span/2+3||Math.abs(z-cz)>span/2+3)continue
      ctx.save()
      ctx.translate(x,z)
      ctx.rotate(angle)
      ctx.scale(a,b)
      const ink=ctx.createRadialGradient(0,0,0,0,0,1)
      ink.addColorStop(0,'rgba(0,0,0,'+strength+')')
      ink.addColorStop(.37,'rgba(0,0,0,'+strength*.87+')')
      ink.addColorStop(.68,'rgba(0,0,0,'+strength*.18+')')
      ink.addColorStop(1,'#0000')
      ctx.fillStyle=ink
      ctx.fillRect(-1,-1,2,2)
      ctx.restore()
    }
    return ctx.getImageData(0,0,resolution,resolution).data.buffer
  }
}
