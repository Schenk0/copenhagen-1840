import * as T from 'three'
import {type V, type Batch,type P} from './geometry'
import { texture } from './surfaces'
import aging from '../assets/details/concrete_wall_003.webp'

// Beyond this distance the skyline replaces the shadow-casting houses.
export const shellRange=688

// Carry the primary colours, storey pitch and plinth
// through the block boundary. Unmarked walls and roof gables use UV zero.
export function distantWall(wall:Batch,c:number,at:(u:number,v:number)=>V,length:number,count:number,
  floors:number,base:number,high:number,door?:number,ground=c){
  const a=at(0,-.08),b=at(0,high),d=at(length,high),e=at(length,-.08)
  if(length<1.8){
    wall.quad(c,a,b,d,e,0,0)
    return
  }
  const low=(-.08-base)*floors/(high-base)
  const left=door!==undefined? -Math.floor(door*count/length):1
  const level=floors*16
  const x:P=[left,level+low],y:P=[left,level+floors],u:P=[left+count,level+floors],v:P=[left+count,level+low]
  if(ground!==c&&floors>1){
    const sill=base+(high-base-.2)/floors
    const l=at(0,sill),r=at(length,sill)
    const belt=level+(sill-base)*floors/(high-base)
    const m:P=[left,belt],n:P=[left+count,belt]
    wall.tri(ground,a,l,r,x,m,n)
    wall.tri(ground,a,r,e,x,n,v)
    wall.tri(c,l,b,d,m,y,u)
    wall.tri(c,l,d,r,m,u,n)
    return
  }
  wall.tri(c,a,b,d,x,y,u)
  wall.tri(c,a,d,e,x,u,v)
}

export const distant=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
const sash= `
  varying vec2 bays;
  varying vec3 worldPos;
  uniform sampler2D plaster;
  float rect(float width,float x,float aa){
    return clamp((width+aa-abs(x))/(2.*aa),0.,1.)-clamp((aa-width-abs(x))/(2.*aa),0.,1.);
  }
  vec3 frontage(){
    vec2 pos=worldPos.xz+worldPos.y*vec2(.33,-.57);
    float dust=texture2D(plaster,pos*.142).r;
    float high=floor((bays.y+1.)/16.);
    vec2 bay=vec2(bays.x,bays.y-16.*high);
    vec2 aa=clamp(.596*fwidth(bays),vec2(.0002),vec2(.414));
    vec3 lime=vColor.rgb*(.76+.438*dust);
    if(high==0.)return lime;
    vec2 p=fract(bay);
    vec2 diff=p-vec2(.5,.549);
    float bayID=dot(floor(bay),vec2(.787,.173))+vColor.r*93.;
    float r=fract(bayID*17.314);
    float y=bay.y;
    float visible=step(0.,y);
    float scale=1.-smoothstep(.049,.278,aa.y);
    // Masonry and the shadows cast by the projecting courses.
    float stain=texture2D(plaster,pos*.057).g;
    float damp=1.-smoothstep(.23,1.3,worldPos.y);
    float top=high-y;
    float chalk=rect(.038,top-.041,aa.y)+rect(.024,1.022-y,aa.y);
    float sun=1.-.33*rect(.047,top-.128,aa.y)-.23*rect(.041,.969-y,aa.y);
    float width=rect(.268,diff.x,aa.x);
    float overhang=rect(.05,p.y-.168,aa.y)*width;
    vec3 colour=mix(lime,vec3(.69,.628,.512),.54*chalk)*sun;
    colour*=.87+.28*stain;
    colour*=.62+.38*visible;
    colour*=1.-damp*.306-.22*overhang;
    // The top pane catches the sky. Thin glazing bars are integrated
    // over the pixel footprint so the row still reads while walking.
    float frame=max(rect(.013,diff.x,aa.x),rect(.011,p.y-.646,aa.y));
    frame=max(frame,rect(.005,p.y-.449,aa.y));
    float rect0=width*rect(.304,diff.y,aa.y);
    float light=rect(.238,diff.x,aa.x)*rect(.276,diff.y,aa.y);
    float window=light*(1.-frame);
    float ledge=rect(.299,diff.x,aa.x)*rect(.019,p.y-.221,aa.y);
    vec3 curtain=mix(vec3(.045,.037,.034),vec3(.157,.173,.18),r);
    float glint=smoothstep(.57,.98,p.y)*(.24+.4*r);
    vec3 glass=curtain+vec3(.13,.21,.23)*glint;
    vec3 putty=mix(vec3(.539,.524,.456),vec3(.817,.783,.664),stain);
    colour=mix(colour,putty,visible*clamp(rect0+ledge,0.,1.));
    colour=mix(colour,glass,visible*window);
    float portal=rect(.31,bay.x-.5,aa.x)*rect(.471,y-.374,aa.y);
    colour=mix(colour,vec3(.092,.061,.043),portal*scale);
    return colour;
  }
`
distant.onBeforeCompile=shader=>{
  shader.uniforms.plaster={value:texture(aging,true)}
  shader.vertexShader='varying vec2 bays; varying vec3 worldPos;\n'+shader.vertexShader.replace(
    '#include <begin_vertex>', `
      #include <begin_vertex>
      bays=uv;
      worldPos=position;
    `)
  shader.fragmentShader=shader.fragmentShader
    .replace('void main() {',sash+'\nvoid main() {')
    .replace('#include <color_fragment>','diffuseColor.rgb=frontage();')
}

// A small sash still reads as a dark opening across the harbour. The
// distant walls retain their bay spacing and the roofs keep their patina.
export function roofHaze(focus:{value:T.Vector2},reach:number,fittings=false){
  const clay=new T.MeshLambertMaterial({color:fittings?0xdbdbdb:0xffffff,vertexColors:true,side:T.DoubleSide,userData:{outdoors:true}})
  clay.customProgramCacheKey=()=>fittings?'distant-lofts':'distant-houses'
  clay.onBeforeCompile=shader=>{
    shader.uniforms.streetFocus=focus
    shader.uniforms.streetRange={value:reach}
    shader.vertexShader=`
      uniform vec2 streetFocus;
      uniform float streetRange;
      ${fittings?'':'attribute vec2 district; varying vec2 bays; varying vec3 worldPos; varying float firing;'}
    `+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      ${fittings?'':'bays=abs(normal.y)>.05?vec2(0.):uv; worldPos=position; firing=abs(normal.y)>.05?.587:.74;'}
      if(distance(streetFocus,${fittings?'uv':'district'})<streetRange)gl_Position=vec4(0.,0.,-2.,1.);`)
    if(fittings)return
    shader.uniforms.plaster={value:texture(aging,true)}
    shader.fragmentShader='varying float firing;\n'+shader.fragmentShader
      .replace('void main() {',sash+'\nvoid main() {')
      .replace('#include <color_fragment>',`
        diffuseColor.rgb=frontage()*firing;
      `)
  }
  return clay
}
