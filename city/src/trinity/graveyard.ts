import * as T from 'three'
import {along,Batch,dist,frame,type Frame,type P,random} from '../geometry'
import {type Work,sides,shifted,wall} from '../mason'
import {rod,raised} from '../moulding'
import {texture} from '../surfaces'
import turf from '../../assets/trees/leafy_grass_diff_1k.jpg'
import soil from '../../assets/stone/soil.webp'
import {axis,boundaries,choir,east,gates,graves,half,hip,local,memorials,point,tau,yard} from './site'
import {granite,gunmetal,lead,ledge,lightStone,mould,pointed,sandstone,sphere,turnings} from './carving'

function fence(b:Work,mid:Work,f:Frame,length:number){
  const count=Math.ceil(length/.184)
  for(const y of [.417,1.76])b.wood.box(0x563e28,f,length*.5,y,0,length,.117,.087)
  for(let j=0;j<count;j++){
    const u=(j+.5)*length/count
    const c=j%3===0?0x805a37:0x735132
    b.wood.box(c,f,u,1.034,.067,.117,1.944,.074)
    mid.wood.post(c,f.point(u,.067),2.000,2.184,.069,.004,4)
  }
  const ends=Math.ceil(length/2.351)
  for(let j=0;j<=ends;j++){
    const u=length*j/ends
    b.wood.box(0x4e3a23,f,u,1.138,0,.171,2.311,.204)
    b.wood.box(0x715235,f,u,2.27,0,.216,.124,.239)
    mid.wood.post(0x795638,f.point(u,0),2.327,2.476,.151,.049,4)
    b.stone.box(granite,f,u,.198,0,.268,.49,.307)
  }
}

function enclosure(b:Work,mid:Work){
  for(const {a,d,i} of boundaries.map(({a,b,i})=>({a,d:b,i}))){
    const f=along(a,d),len=dist(a,d)
    if(i===0){fence(b,mid,f,len);continue}
    const h=2.124
    b.get('straw').box(0xb7a586,f,len/2,1.023,0,len+.051,2.209,.361)
    b.stone.box(0x85745f,f,len/2,.132,0,len+.101,.307,.426)
    b.stone.box(0x9a8b73,f,len/2,h-.072,0,len+.143,.147,.471)
    b.roof.quad(0x995435,f.pos(-.08,h,-.296),f.pos(-.08,h+.131,.293),f.pos(len+.08,h+.131,.293),f.pos(len+.08,h,-.296),len/2,.336)
    const n=Math.ceil(len/3.192)
    for(let j=0;j<=n;j++){
      const u=j*len/n
      b.get('straw').box(0xb59e7c,f,u,1.061,.086,.371,2.126,.495)
      b.stone.box(ledge,f,u,2.085,.106,.461,.138,.552)
    }
  }
  for(const gate of gates){
    const fg=along(yard[gate.i],yard[gate.i+1])
    for(const s of sides){
      const u=(s>0?gate.b:gate.a)+s*.117
      b.get('straw').box(0xcab08c,fg,u,1.287,0,.526,2.693,.607)
      b.stone.box(ledge,fg,u,2.587,0,.674,.169,.721)
      mid.stone.box(sandstone,fg,u,2.731,0,.709,.101,.766)
      b.stone.box(granite,fg,u,.199,0,.639,.466,.691)
      sphere(mid.stone,0xb7a084,fg,u,2.967,0,.182)
    }
  }
}

const grass=new T.MeshStandardMaterial({map:texture(turf,true),side:T.DoubleSide,roughness:.896})
grass.onBeforeCompile=shader=>{
  shader.uniforms.soil={value:texture(soil)}
  shader.fragmentShader='uniform sampler2D soil;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`
      vec2 loc=vMapUv;
      vec3 meadow=texture2D(map,loc*.196).rgb;
      vec3 weave=texture2D(map,loc*.049).rgb;
      vec4 grain=texture2D(soil,loc*.576);
      float dirt=grain.a;
      float cut=texture2D(soil,loc*.125).a;
      float wear=texture2D(map,loc*.076).g;
      float displacement=1.44*(dirt-.5)+1.85*(cut-.5);
      float path=abs(loc.y+18.73);
      vec2 a=vec2(71.2,-18.73),d=vec2(85.3,-4.96);
      vec2 h=d-a;
      path=min(path,length(loc-(a+h*clamp(dot(loc-a,h)/dot(h,h),0.,1.))));
      if(loc.y>-5.)path=min(path,abs(loc.x-85.3));
      vec2 u=vec2(108.4,-18.73),v=vec2(139.9,-47.15);
      vec2 along=v-u;
      path=min(path,length(loc-u-along*clamp(dot(loc-u,along)/dot(along,along),0.,1.)));
      float border=smoothstep(.86,2.18,path+displacement);
      float greening=clamp(.17+wear+1.63*(cut-.413)+.36*(dirt-.5),.03,.86);
      vec3 earth=vec3(.243,.168,.093)*(.34+.82*grain.z+.68*dirt);
      vec3 growth=(meadow*vec3(1.,.839,.51)+weave*vec3(.49,.421,.44))*(.51+.91*cut);
      diffuseColor.rgb=mix(earth,growth,border*greening);
    `)
    .replace('#include <normal_fragment_maps>',`
      normal=normalize(normal+vec3(grain.x-.5,grain.y-.5,0.)*.397);
    `)
}

function garden(b:Work){
  const earth=new Batch()
  const poly=[...yard,point(52,-10.07),point(5.35,-10.06)]
  earth.surface(0xffffff,poly,()=>.021,local)
  earth.mesh(b.group,grass,false)
}

function gravePlots(b:Work,mid:Work){
  const rng=random(1827)
  const palette=[0xac9983,0x927c68,0x8e8071,0x9d8b7b,0xb9ac94]
  for(const {x,n,w,long,stone,tone} of graves){
    const f=shifted(axis,x,n)
    const c=palette[Math.floor(tone*palette.length)]
    b.stone.box(c,f,0,.058,0,long,.132,w)
    if(stone){
      const h=.61+tone*.732
      const u=-long*.5+.039
      b.stone.box(c,f,u,.203,0,.401,.397,w)
      b.stone.box(c,f,u,h*.5+.228,0,.21,h,w*.849)
      mid.stone.box(ledge,f,u,h+.211,0,.283,.114,w*.936)
      mid.stone.box(0xc2b7a3,f,u+.119,h*.5+.287,0,.053,h*.481,w*.537)
    }else{
      const px=long*.454,pn=w*.428
      for(const s of sides){
        mid.stone.box(0x796a55,f,0,.131,pn*s,px*2,.011,.014)
        mid.stone.box(0x796a55,f,px*s,.131,0,.017,.011,pn*2)
      }
      if(tone>.67){
        b.stone.box(0xc8b69b,f,-.433,.149,0,.491,.038,.068)
        b.stone.box(0xc8b69b,f,-.511,.149,0,.091,.041,.308)
      }
    }
  }
  for(const {x,n,t} of memorials){
    const f=shifted(axis,x,n)
    const c=t===0?0xa9a397:t===1?0x928473:0x967660
    b.stone.box(granite,f,0,.196,0,1.087,.349,1.233)
    b.stone.box(ledge,f,0,.457,0,.863,.216,1.067)
    b.stone.box(c,f,0,1.231,0,.553,1.338,.898)
    b.stone.box(c,f,0,1.939,0,.693,.128,1.013)
    const fac=along(f.point(-.288,-.432),f.point(-.288,.432))
    raised(b.stone,0xd1cabc,fac,.431,1.32,0,.68,.827,.056,.021)
    if(t===0){
      const at=(u:number,h:number)=>fac.pos(.431+u,h,.091)
      rod(mid.iron,gunmetal,at(0,.61),at(0,.985),.015,5)
      rod(mid.iron,gunmetal,at(-.205,.907),at(.205,.907),.014,5)
      for(const s of sides){
        for(const d of sides)rod(mid.iron,gunmetal,at(s*.169,.907),at(s*.169+d*.074,.746),.008,5)
        mid.iron.tri(gunmetal,at(s*.169-.075,.747),at(s*.169+.075,.747),at(s*.169,.696))
      }
    }else if(t===1){
      turnings(mid.stone,c,f,0,0,[[2,.112],[2.074,.167],[2.183,.118],[2.351,.249],[2.42,.177],[2.507,.08],[2.563,0]],12)
    }else b.stone.post(c,f.point(0,0),2.013,2.381,.487,.062,4)
  }
}

function hauschildt(b:Work,mid:Work){
  const f=along(point(choir,-hip),point(east,-half))
  const x=6.188
  b.stone.box(granite,f,x,.217,.316,1.927,.461,.781)
  b.stone.box(0xad9d80,f,x,1.244,.27,1.683,1.827,.447)
  for(const s of sides){
    b.stone.box(ledge,f,x+.827*s,1.479,.357,.172,2.152,.299)
    b.stone.post(0xbcae90,f.point(x+.827*s,.382),2.524,3.015,.145,.024,4)
  }
  const arch=pointed(f,x,1.697,.635,1.087)
  mould(mid.stone,lightStone,arch,[[0,.443],[0,.58],[.072,.641],[.117,.642],[.155,.548],[.16,.411]])
  for(let i=0;i<16;i++){
    const a=arch(i/8-1,0,.524),d=arch((i+1)/8-1,0,.524)
    b.stone.tri(0xc5bca9,f.pos(x,1.678,.529),a,d)
  }
  raised(mid.stone,0xcac1ab,f,x,1.173,.467,1.232,1.141,.089,.036)
}

export function graveyard(b:Work,mid:Work){
  garden(b)
  enclosure(b,mid)
  gravePlots(b,mid)
  hauschildt(b,mid)
}
