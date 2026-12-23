import {axis,centre,tau} from './site'

const offset=`vec2 rel=streetPoint.xz-vec2(${centre[0]},${centre[1]});`

// Diffuse daylight from the apertures, on top of the renderer's sun and
// contact shadows. In plan the windows lie on eight radial axes. The head
// of one turn becomes the ceiling over the turn immediately beneath it.
const apertures=`
  vec2 centreLine=vec2(${axis.dx},${axis.dz});
  vec2 toNorth=vec2(centreLine.y,-centreLine.x);
  float phase=atan(dot(rel,toNorth),-dot(rel,centreLine))/${tau};
  float radial=length(rel);
  vec3 bounce=vec3(.0);
  float h=streetPoint.y;
  for(int j=-1;j<2;j++){
    float q=floor(phase*8.+.5)+float(j);
    float dir=q*(${tau}/8.);
    vec2 ray=sin(dir)*toNorth-cos(dir)*centreLine;
    vec2 delta=ray*6.67-rel;
    float eye=1.38+3.74*(q/8.-.046);
    float lightY=eye+3.74*floor((h-eye)/3.74+.5);
    float openSide=1.-step(.96,dot(ray,centreLine));
    float westSide=step(.96,-dot(ray,centreLine));
    openSide*=1.-westSide*float(h>21.3||h>2.91&&h<6.56);
    float atEntry=westSide*(1.-smoothstep(1.7,3.41,h));
    openSide*=max(atEntry,smoothstep(.51,1.87,lightY));
    vec3 incoming=vec3(delta.x,lightY-h,delta.y);
    float facing=clamp(.47+.79*dot(normalize(incoming),streetNormal),.057,1.);
    float sunSide=max(0.,dot(ray,vec2(.881,.471)));
    float side=.76+.721*sunSide;
    float power=openSide*(1.+atEntry*1.09)*facing*side;
    bounce+=mix(vec3(.71,.81,.938),vec3(.925,.819,.673),sunSide*.79)*power/(1.85+dot(incoming,incoming));
  }
  float contact=smoothstep(.025,.69,min(radial-1.947,6.11-radial));
  float opening=smoothstep(5.48,7.06,radial);
  vec3 skylit=vec3(.056,.05,.043)*(.76+.24*contact)+bounce*(2.18+.41*contact+1.179*opening)+vec3(.129,.143,.162)*opening;
`

export const shaftLight=`{
  ${offset}
  ${apertures}
  totalEmissiveRadiance+=diffuseColor.rgb*skylit;
}`

// Called in the shared light shader for a walking figure. Reject the
// street and the terrace before evaluating the shaft's window light.
export const trinityLight=`{
  ${offset}
  if(dot(rel,rel)<58.9824 && streetPoint.y<34.81){
    ${apertures}
    float insideShaft=(1.-smoothstep(6.08,7.672,radial))*(1.-smoothstep(33.52,34.81,h));
    vec3 fill=skylit*insideShaft*3.48;
    indirect+=fill;
    bounced+=fill;
  }
}`
