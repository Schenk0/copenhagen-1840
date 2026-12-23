import {DoubleSide,MeshStandardMaterial} from 'three'
import {Batch,random,type P} from '../geometry'
import type {Work} from '../mason'
import {texture} from '../surfaces'
import gravel from '../../assets/details/gravelly_sand.webp'
import small from '../../assets/details/gravelly_sand-n.webp'
import sand from '../../assets/details/dense_sand.webp'
import dune from '../../assets/details/dense_sand-n.webp'
import turf from '../../assets/trees/leafy_grass_diff_1k.jpg'
import {court,cp} from './campusPlan'
import {tau} from './site'
import {shrubs} from './planting'

function earth(){
  const m=new MeshStandardMaterial({
    map:texture(gravel,true),normalMap:texture(small),side:DoubleSide,roughness:.921,
  })
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      meadow:{value:texture(turf,true)},dust:{value:texture(sand,true)},fineSand:{value:texture(dune)},
    })
    shader.fragmentShader='uniform sampler2D meadow,dust,fineSand;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 p=vMapUv;
        vec2 a=mat2(.214,.163,-.163,.214)*p;
        vec2 b=mat2(.344,-.366,.366,.344)*p;
        vec3 grit=texture2D(map,b).rgb;
        vec3 sand=texture2D(dust,a).rgb;
        vec3 cut=texture2D(map,p*.054).rgb;
        vec3 gravel=texture2D(map,a*.643).rgb;
        float age=texture2D(dust,p*.031).r;
        float grain=.31*cut.r+.32*age+.21*gravel.r+.16*grit.b;
        float roughnessBed=smoothstep(.13,.43,grain);
        float path=0.;
        float grasses=0.;
        float swale=0.;
        // The contemporary drawing shows a pale square without Bindesbøll's later paving.
        if(p.y<1.){
          float rim=min(min(p.x+51.6,49.12-p.x),min(-p.y+.71,p.y+26.39));
          float edge=2.*(grain-.197)+.34*sin(p.x*1.387+p.y*.327)+.243*gravel.r;
          if(rim<.461+edge)discard;
          float step=abs(p.y+14.76+.06*p.x+.314*cos(p.x*.481)+edge*.30);
          float spur=abs(p.x+.108*p.y+.161*cos(p.y*.657)+edge*.413);
          path=min(step,spur);
          swale=1.-smoothstep(.01,.27,abs(step-.831)+.091*cut.r);
        }else{
          float width=abs(p.x-26.37);
          float inner=abs(p.x+25.09);
          float walk=abs(p.y-27.31);
          float cross=abs(p.y-55.921);
          float gate=min(abs(p.x+37.72),abs(p.x-37.459));
          float verge=min(min(p.x+42.108,52.651-p.x),min(p.y-6.849,83.8-p.y));
          if(verge+.118<3.13*(grain-.213))discard;
          path=min(min(width,min(gate,walk)),min(inner,cross));
          float yard=smoothstep(42.,54.,p.y)+smoothstep(8.,23.,p.x);
          float clearing=length(p-vec2(-24.928,28.015));
          if(clearing<4.2)path=3.;
          float lawn=smoothstep(1.43,5.21,path+4.*(grain-.197));
          grasses=clamp(lawn*yard*.883+1.-smoothstep(1.314,3.291,clearing+.217*sin(4.*p.x)+1.2*grain),0.,1.);
        }
        float wear=(1.-smoothstep(.81,3.341,path))*(.62+age*.74);
        float bed=clamp(.268+roughnessBed-.194*wear,.161,.794);
        vec3 shade=mix(sand*vec3(1.151,1.176,1.362),
            mix(gravel,grit,.651)*vec3(.977,1.247,1.854),bed);
        shade*=.628+.54*sand.b+.852*grain+.212*cut.r-.13*swale+.061*wear;
        vec3 green=texture2D(meadow,a*.729).rgb*vec3(.571,.779,.614);
        green*=.539+.812*age+1.183*grain;
        diffuseColor.rgb*=mix(shade,green,smoothstep(.091,.927,grasses));
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 chips=texture2D(normalMap,b).xy-.5;
        vec2 fineBeds=texture2D(fineSand,a).xy-.5;
        normal=normalize(normal+vec3((chips*bed+fineBeds*(1.-bed))*(.82-.36*wear),0.));
      `)
  }
  return m
}

export function grounds(w:Work){
  const b=new Batch()
  const at=([x,z]:P):P=>[(x-court.x)*court.dx+(z-court.z)*court.dz,(x-court.x)*court.dz-(z-court.z)*court.dx]
  b.surface(0xffffff,[cp(-52,-26.812),cp(49.8,-26.812),cp(49.8,.423),cp(-52,.423)],()=>.018,at)
  b.surface(0xffffff,[cp(-42.107,6.912),cp(50.124,6.912),cp(52.178,55.268),cp(45.214,83.113),cp(-41.225,83.113)],()=>.021,at)
  const mesh=b.mesh(w.group,earth(),false)
  if(mesh)mesh.name='Frue Plads · grus'
  const rnd=random(1840)
  const patch=(u:number,v:number,r:number)=>{
    for(let i=0;i<34;i++){
      const radius=r*Math.sqrt(rnd()),a=tau*rnd()
      const x=u+radius*Math.cos(a),n=v+radius*Math.sin(a)
      for(let j=0;j<7;j++){
        const d=rnd()*tau
        const dx=.031*Math.cos(d),dz=.031*Math.sin(d)
        const c=[0x80873e,0x939445,0x686b3c,0x52613b][j%4]
        w.get('chips').tri(c,court.pos(x-dx,.016,n-dz),court.pos(x+dx,.016,n+dz),
          court.pos(x-dz*2,.073+rnd()*.162,n+dx*2))
      }
    }
  }
  patch(-24.928,28.015,2.218)
  patch(43.071,12,3.17)
  patch(44.741,44.498,3.981)
  patch(12.633,73.121,4.27)
}

// A walk between the service court and the private plot on Fiolstræde.
// The garden disappears beneath the later library and museum.
export function gardens(w:Work){
  const {row,plant,finish}=shrubs(w,court,245)
  const rnd=random(246)
  const bed=(x:number,n:number,width:number,length:number)=>{
    const edge=w.get('red')
    for(const s of [-1,1]){
      edge.box(0x926649,court,x+s*width*.5,.087,n,.176,.173,length+.169)
      edge.box(0x98674d,court,x,.086,n+s*length*.5,width,.171,.179)
    }
    w.stone.box(0x635240,court,x,.038,n,width,.108,length)
    const cut=Math.ceil(width/.761)
    for(let j=0;j<cut;j++){
      const u=x+((j+.5)/cut-.5)*width
      row(u,n-length*.5,u,n+length*.5,.312+.348*rnd(),.83)
    }
  }
  for(const x of [30.481,34.589,38.697])for(const n of [39.867,45.584])bed(x,n,2.389,4.087)
  for(const x of [-21.641,-15.733])for(const n of [67.495,75.868])bed(x,n,3.911,6.196)
  for(const n of [38.536,45.196])row(42.233,n,48.69,n-.418,.829,1.392)
  row(49.617,30.037,50.571,51.989,1.281,1.623)
  row(29.89,57.926,33.371,74.883,1.038,1.488)
  row(11.294,65.285,14.328,76.149,.836,1.537)
  row(-33.57,66.933,-28.715,68.514,1.17,1.477)
  row(-32.417,72.833,-31.37,80.222,.684,1.812)
  row(48.479,2.068,49.683,19.616,.951,1.68)
  row(42.828,7.618,44.538,17.488,.714,1.499)
  for(let i=0;i<13;i++)plant(11.102+.382*rnd(),23.557+i*1.429,.68+.728*rnd(),1.523)
  finish()
}
