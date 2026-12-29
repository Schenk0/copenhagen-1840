import {DoubleSide,MeshStandardMaterial,Vector2} from 'three'
import {Batch,random,type P} from '../geometry'
import {shifted,type Work} from '../mason'
import {texture} from '../surfaces'
import gravel from '../../assets/details/gravelly_sand.webp'
import small from '../../assets/details/gravelly_sand-n.webp'
import sand from '../../assets/details/dense_sand.webp'
import dune from '../../assets/details/dense_sand-n.webp'
import dirt from '../../assets/stone/stony_dirt_path.webp'
import ridges from '../../assets/stone/stony_dirt_path-n.webp'
import setts from '../../assets/stone/piksten.webp'
import chips from '../../assets/stone/piksten-n.webp'
import turf from '../../assets/trees/leafy_grass_diff_1k.jpg'
import {turnings} from '../trinity/carving'
import {building,court,cp,guards,schoolFrame,schoolLength} from './campusPlan'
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
      earth:{value:texture(dirt,true)},coarse:{value:texture(ridges)},street:{value:texture(setts,true)},
      broken:{value:texture(chips)},line:{value:new Vector2(court.dx,court.dz)},
    })
    shader.fragmentShader='uniform sampler2D meadow,dust,fineSand,earth,coarse,street,broken; uniform vec2 line;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 p=vMapUv;
        mat2 turn=mat2(.704,.71,-.71,.704);
        vec2 a=turn*p*.406,b=turn*p*.188;
        vec3 grit=texture2D(map,a).rgb;
        vec3 sand=texture2D(dust,p*.337).rgb;
        vec3 rock=texture2D(earth,b).rgb;
        vec2 chipUV=turn*turn*p*.317;
        vec3 chip=texture2D(street,chipUV).rgb*vec3(.397,.335,.283);
        float age=textureLod(earth,p*.026,4.7).r;
        float roughnessBed=textureLod(earth,a*.217,3.8).r;
        float grain=smoothstep(.045,.109,.564*age+.436*roughnessBed+1.12*(sand.g-.217));
        float scatter=clamp(rock.r*2.634+grit.r*.367-.216,-.4,.74);
        float path=0.;
        float grasses=0.;
        float swale=0.;
        float rim=0.;
        float verge=0.;
        float carriage=0.;
        float eddy=3.63*(age-.077)+2.748*(roughnessBed-.077);
        float edge=eddy+.639*(grain-.462)+.307*scatter;
        if(p.y<1.){
          // A border of dark paving around the beaten centre. Wagon
          // tracks bend across it towards Store Kannikestræde.
          rim=min(min(p.x+51.541,48.267-p.x),min(-p.y+.174,p.y+26.611));
          if(rim<1.39+.747*edge||(-p.y<1.803+.221*edge&&abs(p.x)<34.248))discard;
          verge=min(min(p.x+51.198,47.42-p.x),min(-p.y,p.y+26.453));
          float lane=p.y+13.743-.038*p.x+.696*cos(.089*p.x);
          float spur=abs(p.x+.151*p.y+edge*.638);
          float west=abs(p.x+37.72+.272*p.y);
          float east=abs(p.x-37.459-.241*p.y);
          float arc=length(p-vec2(-1.233,1.396));
          float gate=min(west,east)+max(0.,-13.-p.y);
          float walk=abs(p.y+5.253+.147*sin(p.x*.51));
          path=min(abs(lane),min(walk,min(spur,gate)));
          carriage=abs(abs(lane+.107*eddy+.062*sin(p.x*.78))-.716);
          float curve=abs(arc-6.427)+max(0.,abs(p.x)-6.);
          swale=(1.-smoothstep(.028,.164+fwidth(p.y)*.71,carriage+.063*scatter))*(.25+.733*grain);
          path=min(path,curve);
        }else{
          float width=abs(p.x-24.65);
          float inner=abs(p.x+25.09);
          float walk=abs(p.y-27.31);
          float cross=abs(p.y-55.921);
          float gate=min(abs(p.x+37.72),abs(p.x-37.459));
          verge=min(min(p.x+42.108,52.651-p.x),min(p.y-6.849,83.8-p.y));
          if(verge+.118<edge)discard;
          path=min(min(width,min(gate,walk)),min(inner,cross));
          float yard=smoothstep(42.,54.,p.y)+smoothstep(8.,23.,p.x);
          float clearing=length(p-vec2(-24.928,28.015));
          if(clearing<4.2)path=3.;
          float lawn=smoothstep(1.43,5.21,path+1.257*edge);
          grasses=clamp(lawn*yard*.883+1.-smoothstep(1.314,3.291,clearing+.217*sin(4.*p.x)+edge*.609),0.,1.);
        }
        float wear=(1.-smoothstep(.304,2.978,path+edge*.649))*(.814+age*1.813);
        float bed=clamp(.373+grain*.572-.369*wear,.161,.932);
        float contact=1.-smoothstep(1.643,3.514,verge-.943*edge);
        float outcrop=smoothstep(2.24,3.826,path+.383*edge);
        float gravel=clamp(.281+.571*grain-.279*wear+.154*scatter+.191*outcrop,.064,.874);
        float buried=clamp(contact*.953+.187*gravel+.293*outcrop-.187*wear+.106*scatter,0.,1.);
        float shoal=clamp(buried+smoothstep(.064,.133,chip.b)*.407*gravel,0.,1.);
        vec3 base=mix(sand*vec3(.817,.879,1.096),
                    grit*vec3(.825,1.194,1.88),bed);
        vec3 loam=mix(rock*vec3(1.487,1.757,2.041),vec3(.128,.102,.083),.172);
        vec3 shade=mix(base,loam,gravel);
        shade=mix(shade,chip*vec3(1.406,1.461,1.749),shoal);
        shade*=1.108-.188*wear-.426*swale+.369*scatter+.248*(grain-.531);
        vec3 green=texture2D(meadow,a*.729).rgb*vec3(.491,.706,.569);
        green*=.74+1.174*age+.368*grain;
        diffuseColor.rgb*=mix(shade,green,smoothstep(.091,.927,grasses));
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 gritFace=transpose(turn)*(texture2D(normalMap,a).xy-.5);
        vec2 fineBeds=texture2D(fineSand,p*.337).xy-.5;
        vec2 earthFace=transpose(turn)*(texture2D(coarse,b).xy-.5);
        vec2 rockFace=transpose(turn*turn)*(texture2D(broken,chipUV).xy-.5);
        vec2 slope=mix(mix(fineBeds,gritFace,bed),earthFace,gravel);
        slope=mix(slope,rockFace,shoal)*2.46*(1.-.33*wear);
        vec2 xz=mat2(line.x,line.y,line.y,-line.x)*slope;
        normal=normalize(mat3(viewMatrix)*vec3(xz.x,1.,xz.y));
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

export function plazaEdges(w:Work){
  w.drain(building(-8.171,0,-1,0),25.926,-1,244)
  w.drain(building(34.104,0,-1,0),25.931,-1,245)
  w.drain(schoolFrame,schoolLength*.5,2.067,198)
  w.drain(shifted(schoolFrame,schoolLength*.5,0),schoolLength*.5,schoolLength*.5-2.067,201)
  for(const [x,n] of guards){
    turnings(w.stone,0x897a68,court,x,n,[[-.072,.199],[.156,.183],[.205,.143],[.646,.114],[.697,.147],[.736,.147],[.822,.095],[.85,0]],8)
  }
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
