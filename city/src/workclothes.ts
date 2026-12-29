import * as T from 'three'

const {smoothstep}=T.MathUtils

// The carter keeps his own head, hands, high boots and loose trousers.
// Borrow the peaked cap, waistcoat and rolled sleeves from the tradesman.
// Both patterns use the same rest pose and material tags at every distance.
export function marketSuit(driver:T.BufferGeometry,tradesman:T.BufferGeometry,detail:string){
  const index:number[]=[]
  let count=0
  const cuts=[driver,tradesman].map(source=>{
    const {position,uv1}=source.attributes
    const map=new Int32Array(position.count).fill(-1)
    for(let i=0;i<map.length;i++){
      const part=Math.floor(uv1.getX(i)*32),code=Math.floor(uv1.getY(i)*128)
      const hat=part===1&&(code===5||code===20||code===120)
      // The apron string is shirt linen too. Its cut ends at the waist.
      const top=part===0&&code!==3&&!(code===10&&position.getY(i)<1.2)
      if(part===3&&code===50)continue
      if((hat||top||part===3)===(source===tradesman))map[i]=count++
    }
    const triangles=source.index!.array
    for(let i=0;i<triangles.length;i+=3){
      const a=map[triangles[i]],b=map[triangles[i+1]],c=map[triangles[i+2]]
      if(a>=0&&b>=0&&c>=0)index.push(a,b,c)
    }
    return {source,map}
  })

  // The tradesman's sleeve normally hides the wrist. Keep its oval
  // section in all four cuts so a turn of the reins never opens a gap.
  // Height, depth, width and depth radii, shading under the rolled cuff.
  const sides=detail==='_far'?5:detail==='_mid'?10:detail==='_close'?16:24
  const arm=[
    [.855,.047,.015,.019,.748],
    [.873,.048,.019,.024,.809],
    [.891,.05,.024,.029,.853],
    [.927,.031,.029,.032,.981],
    [.966,.018,.036,.038,1],
    [.996,.007,.041,.04,.918],
    [1.052,-.009,.044,.044,.586],
  ]
  const rings=sides===5?[[.855,.047,.009,.012,.76],[.891,.05,.031,.038,.86],arm[6]]:arm
  const start=count
  count+=2*rings.length*sides
  const position=new T.BufferAttribute(new Float32Array(count*3),3)
  const normal=new T.BufferAttribute(new Int8Array(count*3),3,true)
  const uv=new T.BufferAttribute(new Float32Array(count*2),2)
  const tags=new T.BufferAttribute(new Float32Array(count*2),2)
  const color=new T.BufferAttribute(new Uint8Array(count*4),4,true)
  for(const {source,map} of cuts){
    const {position:p,normal:n,uv:st,uv1,color:c}=source.attributes
    for(let i=0;i<map.length;i++){
      const j=map[i]
      if(j<0)continue
      const part=Math.floor(uv1.getX(i)*32),code=Math.floor(uv1.getY(i)*128)
      let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
      uv.setXY(j,st.getX(i),st.getY(i))
      tags.setXY(j,uv1.getX(i),uv1.getY(i))
      color.setXYZW(j,c.getX(i),c.getY(i),c.getZ(i),1)
      if(part===1&&code===5){
        // Draw the cloth back over the head, clear of the leather peak.
        const crown=smoothstep(y,1.664,1.716)
        x*=1-.119*crown
        z-=(.024+.113*z)*crown
        y+=.016*crown
      }else if(part===3){
        // Gather the rolled sleeves a little higher towards the elbows.
        const rise=.046*(1-smoothstep(y,1.03,1.164))
        y+=rise
        z-=rise*.277
      }else if(part===9){
        // A smaller, slightly off-centre knot tucked into the shirt.
        x=.824*x+.009
        y+=.005-.118*x
        z-=.005
      }else if(part===0&&code===2){
        // Tuck the loose placket and centre back seam into the waistcoat.
        if(z<-.1&&y<.979)y=.979
        if(z>.1&&y<1.3&&x<0&&st.getX(i)<.017)z-=.004
        // Run the paired stripes across the front, rising over the hips.
        uv.setXY(j,2.63*(y-.363*x*x+.048*z),st.getX(i))
      }
      position.setXYZ(j,x,y,z)
      normal.setXYZ(j,n.getX(i),n.getY(i),n.getZ(i))
    }
  }
  // Skin the forearm to the existing wrist and elbow weights (part 4).
  let cursor=start
  const vector=new T.Vector3()
  for(const s of [-1,1])for(let row=0;row<rings.length;row++){
    const [y,z,w,d,value]=rings[row],p=rings[Math.max(0,row-1)],q=rings[Math.min(rings.length-1,row+1)]
    for(let i=0;i<sides;i++){
      const a=i*2*Math.PI/sides,sn=Math.sin(a),cs=Math.cos(a),j=cursor++
      position.setXYZ(j,s*(.253-.028*(y-.894))+w*sn,y,z+d*cs)
      const dx=sn*(q[2]-p[2])-.028*s*(q[0]-p[0]),dz=q[1]-p[1]+cs*(q[3]-p[3])
      vector.set(sn/w,-(dx*sn/w+dz*cs/d)/(q[0]-p[0]),cs/d).normalize()
      normal.setXYZ(j,vector.x,vector.y,vector.z)
      color.setXYZW(j,.464*value,.316*value,.238*value,1)
      tags.setXY(j,4.5/32,50.5/128)
      uv.setXY(j,i/sides*.19,y)
      if(!row)continue
      const next=i+1===sides?j+1-sides:j+1
      index.push(j-sides,next-sides,j,next-sides,next,j)
    }
  }
  return new T.BufferGeometry().setIndex(index).setAttribute('position',position).setAttribute('normal',normal)
    .setAttribute('uv',uv).setAttribute('uv1',tags).setAttribute('color',color)
}
