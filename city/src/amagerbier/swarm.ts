import {BufferGeometry,Float32BufferAttribute,type Group,Points,ShaderMaterial,Vector2} from 'three'
import {random} from '../geometry'
import {fork} from './catch'
import {jolts} from './rhythm'

const {PI,sin,cos,sqrt}=Math

// One batched flock. The resting bees follow the same hinge as the
// branch. Two groups break loose on successive shakes, then independent
// arrivals gradually refill the outside of the cluster.
export function swarm(parent:Group){
  const r=random(17591)
  const points:number[]=[],seeds:number[]=[]
  for(let i=0;i<3360;i++){
    const t=r(),a=2*PI*r()
    const flying=i>=2944,core=i<1136
    const density=core?.759*sqrt(r()):.568+.432*sqrt(r())
    const radius=(.079+.088*sin(PI*t))*density*(1-.287*t*t)
    const w=radius*(1+.064*sin(5*a+11*t))
    const part=flying?3:i<1642?0:i%2?1:2
    points.push(w*cos(a)+.031*sin(4*t),3.548-t*(part===0?.296:.371),.819*w*sin(a))
    seeds.push(part,r(),r(),core?.43*r():r())
  }
  const geo=new BufferGeometry()
  geo.setAttribute('position',new Float32BufferAttribute(points,3))
  geo.setAttribute('seed',new Float32BufferAttribute(seeds,4))
  const uniforms={
    seconds:{value:0},phase:{value:0},shock:{value:0},tilt:{value:0},halfHeight:{value:360}
  }
  const paint=new ShaderMaterial({
    uniforms,transparent:true,depthWrite:true,
    vertexShader:`
      attribute vec4 seed;
      uniform float seconds,phase,shock,tilt,halfHeight;
      varying vec4 bee;
      void main(){
        float a=seed.y*6.283185;
        float speed=seed.z*.83+1.62;
        float u=a+seconds*speed;
        float light=seed.w;
        vec3 p=position;
        float flight=0.;
        float activeBee=1.;
        if(seed.x<2.5){
          vec3 joint=vec3(${fork.join(',')});
          float c=cos(tilt),s=sin(tilt);
          p.xy=joint.xy+mat2(c,s,-s,c)*(p.xy-joint.xy);
          p+=.0052*vec3(sin(1.7*u),cos(u*.9),cos(u*2.7));
          if(seed.x>.5){
            float jolt=seed.x<1.5?${jolts[0]}:${jolts[1]};
            float age=phase-jolt-.317*seed.z*seed.z;
            float approach=phase-6.241-3.746*seed.w;
            if(approach>0.){
              float left=1.-smoothstep(.0,1.204,approach);
              flight=left;
              p+=left*vec3(1.71*cos(u),.69*sin(u+1.39)+.74,1.34*sin(u));
              activeBee=smoothstep(.0,.149,approach);
            }else if(age>0.){
              p.y-=4.905*age*age+.192*age;
              p.xz+=age*vec2(cos(a),sin(a))*.144;
              flight=.7;
              activeBee=smoothstep(2.937,3.019,p.y);
            }
          }
        }else{
          float width=.364+seed.w*seed.w*1.391+shock*.419;
          float v=seconds*(1.231+seed.y*1.5)+seed.z*48.1;
          float vertical=.513*sin(v)+.232*sin(u*1.376)+.122*shock*sin(u*10.);
          p=vec3(width*cos(u),3.184+vertical,.713*width*sin(u));
          p+=.121*vec3(sin(u*3.1),cos(3.43*v),sin(3.517*v));
          flight=1.;
        }
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        float diameter=halfHeight*projectionMatrix[1][1]*.031/max(.01,-mv.z);
        gl_PointSize=clamp(diameter*(.942+.214*seed.z),2.72,32.);
        bee=vec4(a+flight*1.572*sin(u)+.184*sin(3.*u),light,activeBee,flight);
      }
    `,
    fragmentShader:`
      varying vec4 bee;
      void main(){
        if(bee.z<.01)discard;
        float s=sin(bee.x),c=cos(bee.x);
        vec2 p=mat2(c,s,-s,c)*(gl_PointCoord-.5);
        vec2 q=vec2(p.x*3.8,p.y*8.6);
        float body=dot(q,q);
        vec2 w=vec2((p.x+.04+.278*abs(p.y))*11.,(abs(p.y)-.17)*5.82);
        if(body>1.){
          if(dot(w,w)>1.||bee.w<.23)discard;
          gl_FragColor=vec4(.49,.414,.237,.275*bee.z);
        }else{
          float band=(1.-smoothstep(-.048,.08,p.x))*smoothstep(-.36,.1,sin(83.*p.x));
          vec3 colour=mix(vec3(.021,.013,.008),vec3(.236,.114,.019),band);
          colour*=.643+.85*bee.y+.38*(1.-body);
          gl_FragColor=vec4(colour,bee.z);
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  })
  const bees=new Points(geo,paint)
  const pixel=new Vector2()
  bees.name='Bisværmen'
  bees.frustumCulled=false
  bees.onBeforeRender=renderer=>{uniforms.halfHeight.value=renderer.getDrawingBufferSize(pixel).y*.5}
  parent.add(bees)
  return (time:number,d:number,t:number,shock:number,angle:number)=>{
    bees.visible=d<38
    uniforms.seconds.value=time
    uniforms.phase.value=t
    uniforms.shock.value=shock
    uniforms.tilt.value=angle
  }
}
