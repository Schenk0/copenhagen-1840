import * as T from 'three'
import {along,Batch,dist,type Frame,random} from '../geometry'
import {type Work,sides,shifted} from '../mason'
import {rod,raised} from '../moulding'
import {texture} from '../surfaces'
import turf from '../../assets/trees/leafy_grass_diff_1k.jpg'
import soil from '../../assets/stone/soil.webp'
import {axis,boundaries,choir,churchLimes,east,gates,graves,half,hip,local,memorials,point,rails,tau,walk,yard} from './site'
import {gold,granite,gunmetal,ledge,mould,pointed,sandstone,sphere,turnings} from './carving'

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

function kirkegangen(b:Work,mid:Work){
  for(const [a,d] of rails){
    const len=dist(a,d),f=along(a,d)
    const posts=Math.ceil(len/2.238),pickets=Math.floor(len/.217)
    for(let i=0;i<=posts;i++){
      const u=i*len/posts
      b.wood.box(0x958476,f,u,.812,0,.151,1.612,.151)
      b.wood.box(0xc5ac87,f,u,1.587,0,.211,.091,.216)
      mid.wood.post(0xafa08c,f.point(u,0),1.628,1.735,.145,.024,4)
    }
    for(const h of [.274,1.184])b.wood.box(0x958877,f,len*.5,h,-.01,len,.099,.085)
    for(let j=0;j<pickets;j++){
      const u=(j+.5)*len/pickets
      const shade=j%3===0?0xa99984:0xb1a389
      b.wood.box(shade,f,u,.739,.073,.092,1.356,.061)
      mid.wood.post(shade,f.point(u,.073),1.414,1.514,.061,.014,4)
    }
  }
}

function enclosure(b:Work,mid:Work){
  for(const {a,b:d,i} of boundaries){
    const f=along(a,d),len=dist(a,d)
    if(i===0){fence(b,mid,f,len);continue}
    const h=2.124
    b.get('whitewash').box(0xc5b79e,f,len/2,1.023,0,len+.051,2.209,.361)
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
      float path=999.;
      ${walk.slice(1).map((b,i)=>{
        const str=(p:[number,number])=>'vec2('+local(p).map(k=>k.toFixed(5)).join(',')+')'
        return '{ vec2 u='+str(walk[i])+', d='+str(b)+'-u; path=min(path,length(loc-u-d*clamp(dot(loc-u,d)/dot(d,d),0.,1.))); }'
      }).join('\n')}
      vec2 a=vec2(71.2,-18.73),d=vec2(85.3,-4.96);
      vec2 h=d-a;
      path=min(path,length(loc-(a+h*clamp(dot(loc-a,h)/dot(h,h),0.,1.))));
      if(loc.y>-5.)path=min(path,abs(loc.x-85.3));
      path=min(path,max(0.,max(abs(loc.y+11.41)-.76,loc.x-53.)));
      float border=smoothstep(.61,2.04,path+displacement*.627);
      float greening=clamp(.791+.81*wear+1.82*(cut-.553)+.84*(dirt-.5),.021,1.);
      vec3 earth=vec3(.204,.141,.082)*(.319+.72*grain.z+.851*dirt);
      vec3 growth=(meadow*vec3(.347,.615,.39)+weave*vec3(.098,.226,.183))*(.45+.73*cut);
      float dry=smoothstep(.13,.41,weave.r+wear*.19-.12*grain.z);
      growth*=mix(vec3(.735,.93,.87),vec3(1.37,1.08,.94),dry);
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

function grassAtStones(b:Work){
  const rng=random(1827)
  const grass=[0x69763a,0x89904c,0x656840,0x768340,0x516235,0x969856]
  const blades=b.get('chips')
  function clump(x:number,n:number,size:number){
    const c=grass[Math.floor(rng()*grass.length)]
    for(let i=0;i<5;i++){
      const a=tau*rng()
      const m=x+(rng()-.5)*size*.854,z=n+(rng()-.5)*size*.715
      const r=size*(.246+.34*rng()),w=.013+rng()*.011
      const dx=Math.cos(a),dz=Math.sin(a)
      blades.tri(c,axis.pos(m-w*dz,.017,z+w*dx),axis.pos(m+r*dx,size*(.52+rng()*.55),z+r*dz),axis.pos(m+w*dz,.017,z-w*dx))
    }
  }
  for(const {x,n,long,w,stone} of graves){
    const count=stone?24:11
    for(let j=0;j<count;j++){
      const s=j%2===0?1:-1
      const u=j<6?(long*.5+.062)*s:(rng()-.5)*long
      const v=j<6?(rng()-.5)*w:(w*.5+.063)*s
      clump(x+u,n+v,.07+rng()*(stone?.241:.126))
    }
  }
  for(const p of churchLimes){
    const [x,n]=local(p)
    for(let j=0;j<68;j++){
      const a=tau*rng(),r=.227+rng()*1.04
      clump(x+r*Math.sin(a),n+r*Math.cos(a),.141+rng()*.254)
    }
  }
  for(const {a,b:d,i} of boundaries){
    if(i===0)continue
    const f=along(a,d),len=dist(a,d)
    for(let j=0;j<len;j+=.146+rng()*.32){
      const [x,n]=local(f.point(j,-.257-rng()*.167))
      clump(x,n,.081+rng()*.263)
    }
  }
}

function gravePlots(b:Work,mid:Work){
  const palette=[0xac9983,0x927c68,0x8e8071,0x9d8b7b,0xb9ac94]
  for(const {x,n,w,long,stone,tone} of graves){
    const f=shifted(axis,x,n)
    const c=palette[Math.floor(tone*palette.length)]
    if(!stone&&tone<.225){
      for(const s of sides){
        b.stone.box(c,f,0,.067,w*.473*s,long,.138,.079)
        b.stone.box(c,f,long*.482*s,.067,0,.079,.138,w)
      }
    }else b.stone.box(c,f,0,.058,0,long,.132,w)
    if(stone){
      const h=.61+tone*.732
      const u=-long*.5+.039
      b.stone.box(c,f,u,.203,0,.401,.397,w)
      b.stone.box(c,f,u,h*.5+.228,0,.21,h,w*.849)
      mid.stone.box(ledge,f,u,h+.211,0,.283,.114,w*.936)
      mid.stone.box(0xc2b7a3,f,u+.119,h*.5+.287,0,.053,h*.481,w*.537)
    }else if(tone>=.225){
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
  const x=6.188,uk=0x443d36,marble=0xede6d7
  b.stone.box(granite,f,x,.131,.283,2.016,.299,.643)
  b.stone.box(uk,f,x,.402,.29,1.944,.293,.578)
  b.stone.box(uk,f,x,.593,.269,1.798,.105,.664)
  raised(b.stone,marble,f,x,1.309,.047,1.593,1.349,.377,.032)
  for(const s of sides){
    const u=x+s*.819
    turnings(b.iron,uk,f,u,.454,[[.611,.084],[.713,.093],[.733,.054],[1.942,.054],[1.965,.083],[2.033,.099]],9)
    for(const y of [.658,.738,1.918,1.974])turnings(mid.iron,gold,f,u,.454,[[y,.083],[y+.033,.09]],10)
    const cap=pointed(f,x+s*.409,1.952,.409,.628)
    mould(mid.iron,uk,cap,[[0,.121],[0,.512],[.089,.521],[.095,.055]])
    mould(mid.iron,gold,cap,[[0,.513],[.017,.54],[.028,.523]],14)
    mould(mid.iron,gold,cap,[[.077,.511],[.089,.537],[.095,.513]],14)
    for(let i=0;i<16;i++){
      const a=i/8-1,d=(i+1)/8-1
      b.stone.tri(marble,f.pos(x+s*.409,1.938,.412),cap(a,0,.411),cap(d,0,.411))
      const [x0,h0,z0]=cap(a,-.048,.458)
      mid.iron.post(uk,[x0,z0],h0-.074,h0+.082,.011,.036,4)
    }
  }
  const pos=(u:number,h:number,n=.522)=>f.pos(x+u,h,n)
  rod(mid.iron,uk,pos(0,2.036),pos(0,2.905),.036)
  rod(mid.iron,uk,pos(-.181,2.757),pos(.181,2.757),.036)
  rod(mid.iron,gold,pos(0,2.146,.552),pos(0,2.898,.552),.013)
  rod(mid.iron,gold,pos(-.173,2.757,.552),pos(.173,2.757,.552),.013)
  sphere(mid.iron,gold,f,x,1.887,.499,.077,7,.116)
  // Low relief within the double arch. The folds are cut in a shallow
  // plane to catch sidelight in the same way as the pale stone surround.
  const stone=mid.stone
  for(const [u,h,d] of [[.217,1.713,1],[-.257,1.244,-1]]){
    sphere(stone,marble,f,x+u,h,.437,.086,8,.112)
    sphere(stone,0xe5ddd1,f,x+u+d*.064,h+.037,.431,.071,7,.093)
    const a=pos(u,h-.093,.472),k=pos(u+d*.126,h-.386,.484)
    rod(stone,marble,a,k,.111)
    for(let j=0;j<7;j++){
      const v=(j-3)*.035
      const upper=pos(u+v,h-.103,.505)
      const lower=pos(u+d*.234+v*1.531,h-.543,.489)
      const hem=pos(u+d*.283+v*1.977,h-.694+Math.sin(j*.77)*.043,.472)
      stone.tri(marble,upper,lower,k)
      stone.tri(0xe4ddca,k,lower,hem)
      rod(stone,marble,upper,lower,.019)
      rod(stone,marble,lower,hem,.017)
    }
    const elbow=pos(u-.119*d,h-.257,.544)
    rod(stone,marble,a,elbow,.046)
    rod(stone,marble,elbow,pos(u-.196*d,h-.136,.537),.037)
  }
  for(const s of sides){
    for(let k=0;k<6;k++){
      const y=1.469+k*.037
      rod(stone,marble,pos(.247,y,.443),pos(.316+s*(.222+k*.027),y-.104+.084*k,.426),.035)
    }
  }
}

export function graveyard(b:Work,mid:Work){
  garden(b)
  enclosure(b,mid)
  kirkegangen(b,mid)
  gravePlots(b,mid)
  grassAtStones(mid)
  hauschildt(b,mid)
}
