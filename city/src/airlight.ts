// Project the cloud cover into sun space, so the same pool of light crosses
// the rooftops, the cart and the stones below at the same time.
export const overcast=`
  uniform float weatherTime;
  float cloudShadow(vec3 p){
    vec2 q=(p.xz-p.y*vec2(85.,34.)/81.)-vec2(1.,-.281)*weatherTime*1.83;
    float wave=sin(dot(q,vec2(.042,.027))+.737)*.57+
               sin(dot(q,vec2(-.024,.071))-.38)*.33+
               cos(dot(q,vec2(.086,.042))+.881)*.18+
               cos(dot(q,vec2(.031,-.117))-.793)*.11;
    return 1.-.429*smoothstep(-.075,.842,wave);
  }
`

// Integrate a low, warmer layer of dust and cooking smoke independently
// of the clear air above the skyline. A shaft can only pass through a
// place with a view of the sun. The light cache is fixed in world space.
export const atmosphere=overcast+`
  uniform float exposure;
  vec4 air(vec3 p,float seed){
    vec3 dir=mat3(worldFromView)*p;
    float distance=length(dir);
    dir/=distance;
    float length0=min(104.,distance);
    vec3 eye=worldFromView[3].xyz;
    vec3 delta=dir*length0;
    vec3 start=(sunSpace*worldFromView[3]).xyz*.5+.5;
    vec3 stepRay=mat3(sunSpace)*delta*.5;
    float mu=dot(dir,normalize(vec3(85.,81.,34.)));
    float forward=max(.0,mu);
    float lit=0.,amount=0.;
    const int count=12;
    float f=1./float(count);
    float variation=.764+.236*sin(dot(eye.xz+delta.xz*.52,vec2(.149,.238))-weatherTime*.151);
    for(int i=0;i<count;i++){
      float t=(float(i)+seed)*f;
      float y=eye.y+delta.y*t;
      float height=exp2(-.148*max(0.,y-1.6));
      float extinction=.281+height*(.73+.653*variation);
      vec3 s=start+stepRay*t;
      float direct=texture(sunlight,s);
      lit+=direct*extinction;
      amount+=extinction;
    }
    lit*=cloudShadow(eye+delta*.62);
    float column=amount*f*length0*(1.-.874*smoothstep(1.,1.4,exposure));
    float sigma=1.-exp2(-column*.00284);
    float sun=lit/amount;
    vec3 ambient=vec3(.136,.194,.284);
    float mie=.375+.182*mu+2.35*pow(forward,5.)+5.8*pow(forward,37.);
    vec3 scatter=ambient+vec3(1.,.823,.543)*mie*sun;
    return vec4(scatter*sigma,1.-sigma);
  }
`
