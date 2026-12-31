import * as T from 'three'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'

// Align successive volumes on the same half-metre lattice. The sun and
// streets are fixed, so most samples survive a change of neighbourhood.
export const span=160
const resolution=span*2

const vertex=`
  varying vec2 uv0;
  void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }`

// A probe integrates three bands as seen along each ray through the height
// field. The sky is above the horizon, then a wall, then the paving below.
// The light-space colour buffer supplies the sunlit part of the wall.
const gather=`
  uniform sampler2D roof, sunColour;
  uniform sampler2DShadow sunlight;
  uniform mat4 sunSpace;
  uniform vec2 neighbourhood;
  varying vec2 uv0;
  layout(location=1) out vec4 bounce;
  layout(location=2) out vec4 direction;
  const float span=${span}.;
  const vec2 scale=vec2(1.,-1.)/span;
  const vec3 sun=vec3(9.17,7.25,5.186);
  const vec3 rock=vec3(.143,.118,.089);
  const vec3 luma=vec3(.222,.707,.071);

  float heightAt(vec2 st){
    return 70.-texture2D(roof,st).x*72.;
  }
  vec3 fromWall(vec3 p,float cosine){
    vec3 loc=(sunSpace*vec4(p,1.)).xyz*.5+.5;
    float lit=texture(sunlight,vec3(loc.xy,loc.z-.00119));
    vec4 colour=texture2D(sunColour,loc.xy);
    // The top-down view sees awnings and roof overhangs. Reject the
    // bright, nearly horizontal faces they hide at ground level.
    vec3 paint=clamp(colour.rgb,vec3(.04),vec3(.78));
    float exposure=lit*min(colour.a,cosine+.173)*smoothstep(-.075,.18,cosine);
    return vec3(.132,.126,.118)+sun*paint*exposure*.813;
  }
  float groundSun(vec2 p){
    vec3 loc=(sunSpace*vec4(p.x,0.,p.y,1.)).xyz*.5+.5;
    return texture(sunlight,vec3(loc.xy,loc.z-.000118));
  }

  void main(){
    vec2 grid=uv0*vec2(4.,2.);
    float layer=dot(floor(grid),vec2(1.,4.));
    float h=exp2(layer*.625)-.909;
    vec2 st=fract(grid);
    vec2 here=(st-.5)*vec2(span,-span)+neighbourhood;
    float opening=0.,vertical=0.;
    vec2 outward=vec2(0.);
    vec3 energy=vec3(0.),moment=vec3(0.);
    vec2 ray=vec2(.97785,.2093);
    float clear=0.;
    for(int i=0;i<16;i++){
      float slope=0.,reach=0.;
      float r=.391;
      for(int j=0;j<9;j++){
        float top=heightAt(st+ray*r*scale);
        float grade=(top-h-.088)/r;
        if(grade>slope){
          reach=r;
          slope=grade;
        }
        r*=1.804;
      }
      float high=slope*inversesqrt(1.+slope*slope);
      float fraction=1.-high;
      opening+=fraction;
      vertical+=fraction*(1.+high);
      outward+=ray*fraction*sqrt(1.-high*.73);

      // Refine the first intercept at the middle of the visible storey.
      float back=reach;
      if(reach>0.){
        float front=0.;
        for(int j=0;j<4;j++){
          float r=.5*(front+back);
          float top=heightAt(st+scale*ray*r);
          if(top>h+r*high*.459)back=r;
          else front=r;
        }
      }
      float low=reach>0.?h*inversesqrt(h*h+back*back):0.;
      float wallAngle=(high-low)*.5;
      float wallCos=sqrt(max(.0,1.-wallAngle*wallAngle));
      float tall=h+back*wallAngle/max(.01,wallCos);
      vec2 wall=here+ray*max(.0,back-.126);
      vec3 paint=fromWall(vec3(wall.x,tall,wall.y),dot(-ray,vec2(.695,.279)));
      float unblocked=smoothstep(.021,.53,back);
      vec3 reflected=paint*(high+low)*unblocked;
      clear+=reach==0.?1.:unblocked;
      energy+=reflected;
      moment+=vec3(ray.x*wallCos,wallAngle,ray.y*wallCos)*dot(luma,reflected);

      // Sample the lower hemisphere separately. Light returned by a
      // sunlit patch of road reaches the underside of a sill or brim.
      float down=.5+.5*low;
      float groundCos=sqrt(1.-down*down);
      vec2 foot=here+ray*(h*groundCos/down);
      float lit=groundSun(foot);
      vec3 road=rock*(.344+sun*(.67*lit))*(1.-low);
      energy+=road;
      moment+=vec3(ray.x*groundCos,-down,ray.y*groundCos)*dot(luma,road);
      ray=mat2(.9238795,.3826834,-.3826834,.9238795)*ray;
    }
    energy/=32.;
    moment/=32.;
    // First moments of incoming light, split by source so that the
    // ground remains warm even when the light from the sky is blue.
    gl_FragColor=vec4(opening/16.,vertical/16.,.5+outward/16.);
    bounce=vec4(sqrt(energy*.79),clear/16.);
    direction=vec4(.5+moment*.839,1.);
  }`

// Pack the three fields in one sampler, smoothing the quadrature noise
// on the way. Do not mix the inside of a solid building into the pavement.
const filter=`
  varying vec2 uv0;
  uniform sampler2D sky, energy, moment;
  uniform float fraction;
  const vec2 spacing=vec2(.25,.5)/${resolution}.;
  void main(){
    vec2 st=uv0*vec2(1.,3.);
    float field=floor(st.y);
    st.y=fract(st.y);
    vec4 sum=vec4(0.);
    float weight=0.;
    for(int x=-1;x<=1;x++){
      for(int y=-1;y<=1;y++){
        vec2 d=vec2(float(x),float(y));
        vec2 at=st*fraction+spacing*d;
        vec4 e=texture2D(energy,at);
        vec4 v=field<1.?texture2D(sky,at):field<2.?e:texture2D(moment,at);
        float w=(x==0?1.:.549)*(y==0?1.:.549)*(.021+e.a*e.a);
        sum+=v*w;
        weight+=w;
      }
    }
    gl_FragColor=sum/weight;
  }`

export const sampleSkylight=`
  uniform vec2 neighbourhood;
  uniform sampler2D probeAtlas;
  uniform vec2 skyOrigin;
  vec4 lightProbe(vec2 q,float layer,float field){
    vec2 origin=vec2(mod(layer,4.),floor(layer*.25)+2.*field);
    return texture2D(probeAtlas,(origin+q)/vec2(4.,6.));
  }
  vec4 interpolateLight(vec2 q,float f,float field){
    float l=floor(f);
    return mix(lightProbe(q,l,field),lightProbe(q,l+1.,field),fract(f));
  }
  vec3 skyAt(vec3 p,vec3 n){
    vec3 at=p+n*.43;
    vec2 delta=(at.xz-skyOrigin)*vec2(1.,-1.)/${span}.;
    float coverage=(1.-smoothstep(.325,.467,max(abs(delta.x),abs(delta.y))))*(1.-smoothstep(15.,23.,at.y));
    vec3 zenith=vec3(1.13,1.534,2.14);
    vec3 farLight=mix(vec3(.69,.519,.378),zenith,.5+.5*n.y);
    // Beyond the local light probes, lower floors along a street see
    // less of the sky than roofs and gables above the opposite eaves.
    float street=mix(.68,1.,smoothstep(.18,13.7,at.y));
    float exposure=mix(.782,1.,smoothstep(.02,.84,n.y));
    farLight*=mix(1.,exposure*street,smoothstep(34.,124.,distance(cameraPosition,p)));
    if(coverage<=0.)return farLight;
    vec2 q=delta+.5;
    float f=clamp(log2(.909+max(.0,at.y))*1.6,.0,6.999);
    vec4 field=interpolateLight(q,f,0.);
    vec3 energy=interpolateLight(q,f,1.).rgb;
    energy=energy*energy/.79;
    vec3 dir=(interpolateLight(q,f,2.).rgb-.5)/.839;
    float horizontal=.5*field.r+dot(field.ba-.5,n.xz)*.878;
    // Both moments are already cosine-weighted in the gather. In an
    // open square a tilted surface sees (1 + n.y) / 2 of the sky.
    float sky=max(0.,horizontal*(1.-abs(n.y))+field.g*max(0.,n.y));
    float power=dot(energy,vec3(.222,.707,.071));
    vec3 reflection=energy*clamp(1.+1.78*dot(n,dir)/max(.029,power),.093,2.52);
    // Warm second bounce from plaster and paving under cool skylight.
    vec3 ambient=vec3(.092,.106,.127)+zenith*sky+vec3(1.28,1.25,1.23)*reflection;
    return mix(farLight,ambient,coverage);
  }
`

type Lighting={
  neighbourhood:{value:T.Vector2}
  sunlight:{value:T.DepthTexture}
  sunSpace:{value:T.Matrix4}
}

export function skylight(roof:T.DepthTexture,sunColour:T.Texture,lighting:Lighting){
  const w=4*resolution,h=2*resolution
  const sample=new T.WebGLRenderTarget(w,h,{depthBuffer:false,count:3})
  const atlas=new T.WebGLRenderTarget(w,3*h,{depthBuffer:false})
  const pass=(fragmentShader:string,uniforms:Record<string,T.IUniform>)=>new FullScreenQuad(
    new T.ShaderMaterial({vertexShader:vertex,fragmentShader,uniforms,depthTest:false,depthWrite:false})
  )
  const integrate=pass(gather,{...lighting,roof:{value:roof},sunColour:{value:sunColour}})
  const [sky,energy,moment]=sample.textures
  const fraction={value:1}
  const pack=pass(filter,{fraction,sky:{value:sky},energy:{value:energy},moment:{value:moment}})
  // The gather traces 16 rays for each of 819,200 probes. Keep sampling
  // the last complete atlas while we fill strips of the next one. Only
  // publish the new origin when the filtered atlas is ready with it.
  const origin=new T.Vector2(Infinity,Infinity)
  const stripHeight=h/16
  let row=h
  function step(renderer:T.WebGLRenderer,all=false){
    if(row===h)return
    const before=renderer.getRenderTarget()
    // On a cut the previous sky may be kilometres away. Gather a complete
    // half-resolution estimate into the same target, then refine as we walk.
    const preview=all&&Number.isFinite(origin.x)
    const width=preview?w/2:w,height=preview?h/2:h
    const lines=all?height:stripHeight
    sample.viewport.set(0,0,width,height)
    sample.scissorTest=true
    sample.scissor.set(0,row,width,lines)
    renderer.setRenderTarget(sample)
    integrate.render(renderer)
    row+=lines
    if(row===height){
      fraction.value=preview ? .5 : 1
      renderer.setRenderTarget(atlas)
      pack.render(renderer)
      origin.copy(lighting.neighbourhood.value)
      if(preview)row=0
    }
    renderer.setRenderTarget(before)
  }
  return {
    texture:atlas.texture,origin,step,
    refresh(renderer:T.WebGLRenderer,p:T.Vector2){
      row=0
      // An arrival from the map, or the first frame, has no usable sky.
      if(origin.distanceToSquared(p)>42*42)step(renderer,true)
    }
  }
}
