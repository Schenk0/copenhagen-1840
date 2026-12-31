import {Vector4} from 'three'

// Position and heading, followed by boat speed and the age of the last
// blade release. The mirror ray and the sun both follow the disturbed water.
export const pramWake=5
const centres=Array.from({length:pramWake+1},()=>new Vector4(-4096,-4096,0,0))
const marks=centres.map(()=>new Vector4())
export const wakeUniforms={skiffs:{value:centres},strokes:{value:marks}}

export function wake(i:number,x:number,z:number,dx:number,dz:number,speed:number,age:number,period:number){
  centres[i].set(x,z,dx,dz)
  marks[i].set(speed,age,period,speed*.698)
}

export const wakeShader=`
  uniform vec4 skiffs[${centres.length}], strokes[${centres.length}];
  vec2 trailingRipples(vec2 river){
    vec2 tilt=vec2(0.);
    for(int i=0;i<${centres.length};i++){
      vec2 delta=river-skiffs[i].xy;
      if(dot(delta,delta)>729.)continue;
      vec2 f=skiffs[i].zw, right=vec2(-f.y,f.x);
      float x=dot(delta,f),z=dot(delta,right),track=abs(z);
      if(x>3.74||track>9.)continue;
      vec4 cycle=strokes[i];
      float behind=3.12-x;
      float lengthFade=smoothstep(.12,1.47,behind)*(1.-smoothstep(3.,25.,behind));
      float ridge=track-.328*behind-.133;
      float spread=.401+.076*behind;
      float wedge=sin(10.43*ridge)*exp(-abs(ridge)/spread);
      float stern=track-.312*(-x-2.67)-.158;
      wedge+=.58*sin(13.71*stern)*exp(-1.51*abs(stern))*smoothstep(3.,8.,behind);
      float curl=.057*sin(5.2*behind)*exp(-1.1*track)*smoothstep(6.,7.,behind);
      vec2 waves=(vec2(.056,.171)*wedge+vec2(curl,0.))*lengthFade*cycle.w;
      // Each pair of eddies stays where the blades left the surface.
      for(int k=0;k<2;k++){
        float age=cycle.y+float(k)*cycle.z;
        vec2 release=i==${pramWake}?vec2(1.204,6.288):vec2(1.481,2.673);
        vec2 d=vec2((x+release.x+cycle.x*age)*.77,track-release.y);
        float r=length(d),a=r-.62*age;
        float fade=smoothstep(.0,.118,age)*(1.-smoothstep(.19,3.8,age));
        waves+=.145*cycle.w*d/max(.097,r)*sin(a*23.)*exp(-abs(a)*5.3)*fade;
      }
      tilt+=waves.x*f+waves.y*right*sign(z);
    }
    return tilt;
  }
`
