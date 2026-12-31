// The last sunlit surface fades to the same light as the dome. Keep the
// expression independent of the HDR sampler on texture-heavy materials.
export const horizonLight='mix(vec3(.734,.891,1.118),vec3(1.586,1.077,.793),smoothstep(.133,.823,forwardScatter))'

// Water and the dome share the same HDR capture, sun and cloud motion.
// The sky uses screen derivatives. A reflected ray samples the broader
// footprint of the ripples it represents, even in a distant view.
export const daySky=`
  uniform sampler2D daySky;
  uniform float azimuth,skyTime;
  vec3 radiance(vec3 d,float level){
    // Move the high clouds slowly across the light, with the
    // astronomical sun held fixed over the roofs to the south-east.
    vec3 beam=normalize(vec3(85.,81.,34.));
    float forwardScatter=max(0.,dot(d,beam));
    vec2 wind=vec2(1.,-.281)*(.136*sin(skyTime*.011)+.041*sin(skyTime*.032));
    vec3 dir=normalize(d-vec3(wind.x,0.,wind.y)*d.y*(1.-smoothstep(.835,.99,forwardScatter)));
    float h=asin(clamp(dir.y,0.,1.));
    // Bring the banks of small clouds down behind the roofs. Reserve
    // the lowest strip of the capture for air over the distant fields.
    h+=.092*(1.-smoothstep(.0,.388,h));
    // The capture peaks at 48.06 degrees. Bend its elevation
    // to meet the morning sun, without moving the zenith.
    vec2 uv=vec2(.5953+(atan(dir.z,dir.x)-azimuth)/6.283185, (h+.11532*sin(2.*h))*.6366198);
    vec3 sampleSky;
    if(level<0.){
      // Shortest longitude across the seam of the panorama.
      vec2 dx=dFdx(uv),dy=dFdy(uv);
      dx.x-=floor(dx.x+.5);
      dy.x-=floor(dy.x+.5);
      sampleSky=textureGrad(daySky,uv,dx,dy).rgb;
    }else{
      sampleSky=textureLod(daySky,uv,level).rgb;
    }
    vec3 cloud=(exp(sampleSky*5.6664267)-1.)/12.;
    // Keep the shape of the sun and clouds distinct in the bright
    // part of the HDR capture. All rays use the same local sun.
    float scatter=length(d-beam);
    float disc=1.-smoothstep(.0041,.00525,scatter);
    float y=dot(cloud,vec3(.21,.72,.07));
    float grey=1.-smoothstep(.066,.581,(cloud.b-cloud.r)/(cloud.b+.015));
    vec3 tone=mix(vec3(.862,1.051,.91),vec3(1.11,1.044,.969),smoothstep(.22,.795,y));
    vec3 col=max(vec3(.019),mix(vec3(y),cloud,.983))*tone*2.087;
    // Warm cloud tops above cooler undersides in shade. Keep the
    // opening through the clouds a clear grey-blue.
    float rim=1.-smoothstep(.0,.52,d.y);
    vec3 cotton=mix(vec3(.832,.896,1.087),vec3(1.264,1.031,.862),smoothstep(.17,.648,y+.13*rim));
    col*=mix(vec3(.966,1.006,1.01),cotton,smoothstep(.15,.83,grey));
    col*=mix(.744,1.038,smoothstep(.206,.678,y))*(1.-.4*grey*(1.-smoothstep(.284,.81,y)));
    float knee=.394+.562*exp(-2.87*scatter);
    col/=1.+knee*max(0.,y-.916);
    vec3 sun=vec3(1.,.945,.799);
    col+=sun*(16.*disc+.42*exp(-24.4*scatter));
    vec3 horizon=${horizonLight};
    col=mix(horizon,col,smoothstep(-.012,.094,d.y)*(1.-.176*rim));
    return min(col,vec3(18.));
  }
`
