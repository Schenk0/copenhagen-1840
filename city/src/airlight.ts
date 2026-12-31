// Project the cloud cover into sun space, so the same pool of light crosses
// the rooftops, the cart and the stones below at the same time.
export const overcast=`
  uniform float weatherTime;
  float cloudShadow(vec3 p){
    vec2 q=(p.xz-p.y*vec2(85.,34.)/81.)-vec2(1.,-.281)*weatherTime*1.83;
    // Larger patches laid across the city, with smaller, uneven edges.
    vec2 weather=vec2(dot(q,vec2(.0162,-.0048)),dot(q,vec2(.0071,.0182)));
    float bank=.401*sin(weather.x-.14)+.315*cos(weather.y-.942);
    float edge=.355*sin(dot(q,vec2(.042,.027))+.737+bank*1.6)+
               .198*sin(dot(q,vec2(-.024,.071))-.38-bank*1.238)+
               .124*cos(dot(q,vec2(.086,.042))+.881);
    return 1.-.719*smoothstep(.074,.92,bank+edge);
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
    float length0=min(91.,distance);
    vec3 eye=worldFromView[3].xyz;
    vec3 delta=dir*length0;
    vec3 start=(sunSpace*worldFromView[3]).xyz*.5+.5;
    vec3 stepRay=mat3(sunSpace)*delta*.5;
    float mu=dot(dir,normalize(vec3(85.,81.,34.)));
    float forward=max(.0,mu);
    float lit=0.,amount=0.;
    const int count=12;
    float f=1./float(count);
    // A broken bank of morning air drifts through the square. Weight
    // the lower strata more heavily along a backlit street.
    vec2 street=eye.xz+delta.xz*.47;
    float variation=.72+.18*sin(dot(street,vec2(.098,.135))-weatherTime*.095)
      +.10*cos(dot(street,vec2(.219,-.311))-weatherTime*.145);
    for(int i=0;i<count;i++){
      float t=(float(i)+seed)*f;
      float y=eye.y+delta.y*t;
      float height=exp2(-.207*max(0.,y-1.47));
      float extinction=.164+height*(.55+1.25*variation+.32*forward);
      vec3 s=start+stepRay*t;
      float direct=texture(sunlight,s);
      lit+=direct*extinction;
      amount+=extinction;
    }
    lit*=cloudShadow(eye+delta*.62);
    // For the first few streets, damp air is brightest in the shafts of
    // sun. The blue skylight persists where a building masks that sun.
    float lengthFactor=length0*f*(1.-.874*smoothstep(1.,1.4,exposure));
    float sigma=1.-exp2(-amount*lengthFactor*(.00159+.00096*smoothstep(6.,44.,distance)));
    float sun=lit/amount;
    vec3 skylight=vec3(.061,.098,.161);
    float forward2=forward*forward;
    float forward4=forward2*forward2;
    float mie=.138+.085*mu+.941*forward4+7.328*pow(forward,55.);
    vec3 scatter=skylight+vec3(1.047,.787,.526)*mie*sun;
    return vec4(scatter*sigma,1.-sigma);
  }
`
