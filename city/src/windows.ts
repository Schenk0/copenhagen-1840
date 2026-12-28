import {span} from './skylight'
import * as T from 'three'
import type { Batch, V } from './geometry'
import { texture } from './surfaces'
import rooms from '../assets/workshop/rooms.webp'
import marks from '../assets/details/concrete_wall_003-h.jpg'

export function opened(seed:number,bay:number,floor:number){
  const k=(seed*749+bay*83+floor*719)%43
  if(floor===0 || k>6)return 0
  return k<3?-1:1
}

/** One 180-degree Cycles render per room, looking in from the window. */
export const warehouse=9
// Tall ceremonial windows, a low mezzanine and unbarred arch glass.
export const stateRoom=10, mezzanine=11, fanlight=12
export function glass(batch:Batch,colour:number,id:number,a:V,b:V,c:V,d:V,room=-1,smallPanes=false,open=0) {
  // Fractional coordinates locate the point within the reveal.
  const u=(id%673)+.001
  const v=(room+1)+(smallPanes?16:0)+(open>0?32:open<0?64:0)+.001
  batch.tri(colour,a,b,c,[u,v],[u,v+.998],[u+.998,v+.998])
  batch.tri(colour,a,c,d,[u,v],[u+.998,v+.998],[u+.998,v])
}

const roomShader=`
  uniform sampler2D furnishings, stains, roofPlan;

  // A ray leaving an upstairs pane can see over an opposing eave even
  // when the eye-level reflection probe sees only a wall. Locate the
  // surface on the height map before projecting it into the street view.
  bool inBuilding(vec3 point){
    vec2 uv=.5+(point.xz-neighbourhood)*vec2(1.,-1.)/${span}.;
    if(any(greaterThan(abs(uv-.5),vec2(.497))))return false;
    return point.y<70.-72.*textureLod(roofPlan,uv,0.).x;
  }
  vec3 reflection(vec3 point,vec3 ray,float f,float rough){
    if(photographing||fadeEnv<0.)return vec3(.14,.155,.171);
    float a=.613/max(.044,f),b=a+.669;
    bool found=false;
    for(int i=0;i<13;i++){
      if(inBuilding(point+ray*b)){
        found=true;
        break;
      }
      a=b;
      b=b*1.286+.624;
      if(b>89.)break;
    }
    if(found){
      for(int i=0;i<5;i++){
        float t=(a+b)*.5;
        if(inBuilding(point+ray*t))b=t;
        else a=t;
      }
    }
    vec3 surface=point+ray*(b+.181);
    vec3 look=surface-probeOrigin;
    vec3 previous=surface-lastOrigin;
    float lod=.059+7.*rough;
    vec3 exterior=textureLod(streetEnv,look,lod).rgb;
    if(fadeEnv<1.)exterior=mix(textureLod(lastEnv,previous,lod).rgb,exterior,fadeEnv);
    if(!found){
      vec3 sky=vec3(.988,1.392,1.82);
      vec3 east=normalize(vec3(85.,81.,34.));
      float angle=max(.0,dot(east,ray));
      sky=mix(sky,vec3(3.43,3.015,2.184),pow(angle,11.));
      exterior=mix(exterior,sky,smoothstep(.011,.29,ray.y));
    }
    return min(exterior,vec3(4.));
  }
  float randPane(float i){
    vec3 q=fract(vec3(i,i+.734,i+.117)*vec3(.1031,.103,.09731));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  vec3 insideRoom(float room,vec2 p,vec2 ray,float mirror){
    // A ray entering the flat glass meets a metric room box. Look that
    // intersection up on the hemisphere photographed at the window centre.
    vec3 eye=vec3((p-vec2(.5,.501))*vec2(1.34,1.96),0.);
    vec3 dir=vec3(-ray,1.);
    vec3 bound=vec3(dir.x>0.?2.19:-2.19,dir.y>0.?1.54:-1.67,4.27);
    vec3 distance=abs((bound-eye)/(sign(dir)*max(abs(dir),.0001)+.000001));
    vec3 hit=normalize(eye+dir*min(distance.x,min(distance.y,distance.z)));
    vec2 polar=vec2(atan(hit.x*mirror,hit.z),asin(hit.y))/3.14159265+.5;
    vec2 cell=vec2(mod(room,3.),2.-floor(room/3.));
    vec2 uv=(cell+clamp(polar,.007,.993))/3.;
    return texture2D(furnishings,uv).rgb;
  }
  float paneBar(float d,float w,float aa){
    return 1.-smoothstep(w-aa,w+aa,d);
  }
`
const windowShader=`
  float id=floor(windowUV.x);
  float opening=floor(windowUV.y/32.);
  float info=mod(floor(windowUV.y),32.);
  float room=mod(info,16.)-1.;
  bool storehouse=room==${warehouse}.;
  bool high=room==${stateRoom}.;
  bool shortPane=room==${mezzanine}.;
  bool plain=room==${fanlight}.;
  bool display=room>3.5 && room!=6.;
  float seed=randPane(id);
  float privacy=randPane(id+23.);
  vec2 p=fract(windowUV);
  vec2 margin=min(p,1.-p);
  vec2 ray=eyeLocal.xy/max(.025,abs(eyeLocal.z));
  vec2 aa=clamp(fwidth(windowUV)*.44,vec2(.0006),vec2(.072));
  float edge=min(margin.x,margin.y*1.45);
  float vertical=abs(p.x-.5);
  float transom=abs(p.y-.659);
  float divider=abs(p.y-.342);
  if(info>=16.)divider=min(min(abs(p.y-.226),abs(p.y-.441)),abs(p.y-.82));
  float w=display?.013:.024;
  float rail=display?.014:.022;
  if(storehouse){
    transom=abs(p.y-.5);
    divider=abs(transom-.25);
    w=.015;
    rail=.012;
  }
  float stile=paneBar(vertical,w,aa.x);
  float horizontal=max(paneBar(transom,rail,aa.y),paneBar(divider,display?.0045:.0075,aa.y));
  bool open=opening>0.&&p.y<.63&&step(.5,p.x)==opening-1.;
  if(open)horizontal=0.;
  float frame=max(paneBar(edge,.051,aa.x),max(stile,horizontal));
  float line=min(edge-.051,min(vertical-w,min((transom-rail)*1.45,(divider-.007)*1.45)));
  if(high||shortPane){
    vec2 count=vec2(4.,shortPane?2.:6.);
    vec2 bar=abs(fract(p*count+.5)-.5)/count;
    vec2 lightWidth=vec2(.006,shortPane?.012:.0035);
    float muntins=max(paneBar(bar.x,lightWidth.x,aa.x),paneBar(bar.y,lightWidth.y,aa.y));
    float ledge=abs(p.y-(shortPane?.5:.6667));
    frame=max(paneBar(edge,.035,aa.x),max(paneBar(ledge,shortPane?.016:.011,aa.y),
      max(paneBar(vertical,.027,aa.x),muntins)));
    line=min(min(bar.x-lightWidth.x,bar.y-lightWidth.y),edge-.034);
  }
  if(plain){frame=0.;line=.18;}
  float bevel=.76+.31*smoothstep(-.012,-.004,line)+.05*sign(.5-p.x);
  // A receding row can still resolve the horizontal rails long after
  // the vertical bars thin to a pixel. Avoid washing out the whole street.
  float lod=smoothstep(.028,.071,max(aa.y,.69*aa.x));
  if(room<0.){
    room=floor(4.97*seed);
    if(room>3.5)room=6.;
  }
  vec3 inside=storehouse||plain?vec3(.039,.032,.026)*(.26+.97*seed):insideRoom(high||shortPane?float(int(seed*3.)):room,p,ray,privacy>.5?1.:-1.);
  inside*=vec3(1.,.947,.862)*(high||shortPane||plain?.075:(display?.45:mix(.025,.183,randPane(id+4.))));
  if(!display && privacy<.161)inside*=.12;
  // A separate plane of folded muslin, drawn back near the middle.
  vec2 cloth=p-ray*vec2(.144,.098);
  float side=min(cloth.x,1.-cloth.x);
  float pct=smoothstep(.27,1.,privacy);
  float parted=(.072+.304*pct)*(.7+.43*cos((cloth.y-.031)*5.62));
  float folds=side-side*.335*sin(cloth.y*3.1)+cloth.y*.031;
  float weave=.64+.24*sin(folds*96.)+.1*cos(folds*151.+.22)+.04*sin(folds*493.);
  float curtain=(1.-smoothstep(parted-.009,parted+.009,side))*step(.39,privacy);
  // A low privacy curtain and a drawn linen blind sit on opposite
  // ends of the sash. Each room has its own rail height and fabric.
  float hanging=step(.912,privacy);
  float blindHeight=.29+.35*randPane(id+55.);
  float clothLevel=mix(cloth.y,1.-cloth.y,hanging);
  float blind=step(.803,privacy)*(1.-smoothstep(blindHeight-aa.y,blindHeight+aa.y,clothLevel));
  float clothHem=paneBar(abs(clothLevel-blindHeight+.022),.005,aa.y);
  float eyelet=.84+.16*step(.45,fract(cloth.x*154.));
  vec3 fabric=mix(vec3(.052,.085,.081),vec3(.293,.256,.19),step(.21,seed));
  fabric=mix(fabric,vec3(.151,.057,.032),step(.866,seed));
  fabric*=weave*(.72+.43*seed)*mix(1.,eyelet,1.-smoothstep(.006,.026,aa.x));
  fabric=mix(fabric,vec3(.36,.312,.238)*(.61+.45*weave+.32*clothHem),blind);
  curtain*=1.-step(.803,privacy);
  if(!display)inside=mix(inside,fabric,max(curtain,blind)*.92);
  inside*=.39+.61*smoothstep(.02,.173,edge);

  vec2 pane=floor(vec2(p.x*2.,p.y*(info>=16.?4.5:3.)));
  if(high||shortPane)pane=floor(p*vec2(4.,shortPane?2.:6.));
  float salt=id*8.+pane.x*4.+pane.y;
  vec3 wEye=normalize(vViewPosition*mat3(viewMatrix));
  vec3 tangent=vec3(-glassNormal.z,0.,glassNormal.x);
  float scratch=texture2D(stains,p*.413+seed).r;
  vec2 wobble=(vec2(randPane(salt),randPane(salt+12.64))-.5)*.061
      +vec2(sin(29.*p.x+scratch*2.),cos(p.y*18.-p.x*5.))*.0047;
  vec3 n=normalize(glassNormal+tangent*wobble.x+vec3(0.,wobble.y,0.));
  vec3 reflected=reflect(-wEye,n);
  float facing=clamp(dot(wEye,n),0.,1.);
  float fresnel=(.071+.811*pow(1.-facing,4.33))*(.56+.86*randPane(salt+2.));
  vec3 point=cameraPosition-vViewPosition*mat3(viewMatrix);
  vec3 outside=vec3(.165,.202,.258);
  float glassDistance=length(vViewPosition);
  if(glassDistance<87.){
    vec3 local=reflection(point+glassNormal*.16,reflected,facing,.052+.062*privacy);
    outside=mix(local,outside,smoothstep(53.,87.,glassDistance));
  }
  if(high||shortPane||plain){
    // Wide, high sashes catch sky from across the canal and courts.
    float lit=smoothstep(.082,.459,reflected.y);
    vec3 sky=mix(vec3(.091,.114,.151),vec3(.886,1.14,1.453),lit);
    outside=mix(outside,sky,smoothstep(62.,118.,glassDistance));
    lod=plain?0.:smoothstep(.067,.27,max(aa.x,aa.y)*2.3);
  }
  if(open)outside=vec3(0.);
  float dust=clamp(.65-scratch+.22*(1.-smoothstep(.038,.145,line)),0.,1.);
  vec3 glass=inside*(1.-fresnel)+outside*fresnel*vec3(.922,1.,1.045);
  glass+=dust*vec3(.017,.018,.016);
  // Shade the bevel and the upper reveal. At a grazing angle the
  // glass still picks up the opposing eaves outside that shadow.
  float upper=1.-smoothstep(.03,.213,1.-p.y);
  float shade=(.39+.61*smoothstep(.0,.032,line))*(1.-.42*upper);
  glass*=mix(shade,1.,fresnel);
  if(open)glass=inside;
  float grain=texture2D(stains,vec2(4.*p.x,.94*p.y)+seed).r;
  float fillet=paneBar(abs(line+.012),.005,aa.x);
  vec3 paint=vColor.rgb*bevel*(.739+.43*grain+.21*fillet);
  diffuseColor.rgb=mix(paint*frame,vec3(.074,.085,.092)+.122*vColor.rgb,lod);
  totalEmissiveRadiance+=glass*(1.-frame)*(1.-lod);
`

export const glazing=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
glazing.onBeforeCompile=(shader)=>{
  const shared='varying vec3 eyeLocal,glassNormal; varying vec2 windowUV;\n'
  shader.uniforms.furnishings={value:texture(rooms,true)}
  shader.uniforms.stains={value:texture(marks)}
  shader.vertexShader=shared+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    windowUV=uv;
    vec3 d=cameraPosition-position;
    glassNormal=normal;
    eyeLocal=vec3(dot(d.xz,vec2(-normal.z,normal.x)),d.y,dot(d,normal));
  `)
  shader.fragmentShader=shared+roomShader+shader.fragmentShader.replace('#include <color_fragment>',windowShader)
}
