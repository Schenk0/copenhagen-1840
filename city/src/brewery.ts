import * as T from 'three'
import { texture } from './surfaces'
import { waterTime } from './materials'
import flecks from '../assets/details/rough_plaster_brick_04-h.jpg'
import { along, Batch, dist, type Frame, random } from './geometry'
import { brewery,brew,yard } from './courts'
import { Work,legend } from './mason'
import { buildWing,type Exterior } from './wing'
import { boundary,obstacle } from './precinct'
import { course,rod } from './moulding'
import { notice } from './shop'
import { dress } from './models'
import { barrow } from './carts'
import { resident } from './crowd'
import { straw } from './gutter'

function malt(){
  const m=new T.MeshStandardMaterial({map:texture(flecks),side:T.DoubleSide,roughness:.22})
  m.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.fragmentShader='uniform float seconds;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 st=vMapUv;
        float radius=length(st);
        float phase=seconds*.37+radius*.67+.013*sin(23.*radius+seconds);
        vec2 swirl=st*mat2(cos(phase),sin(phase),-sin(phase),cos(phase));
        float colourBand=texture2D(map,swirl*.94).x;
        float grain=texture2D(map,swirl*4.83).x;
        float foam=smoothstep(.555,.72,.44*colourBand+.56*grain+.27*smoothstep(.78,.97,radius));
        vec3 ale=mix(vec3(.142,.069,.021),vec3(.476,.298,.117),colourBand);
        diffuseColor.rgb=mix(ale,vec3(.71,.551,.318),foam)*(.69+.49*grain)*(1.-.6*smoothstep(.77,1.,radius));
      `)
      .replace('#include <normal_fragment_maps>',`
        vec2 dr=normalize(st+.001)*sin(radius*43.-seconds*5.)*.037;
        vec2 ripple=vec2(sin(swirl.x*32.+seconds*2.7),cos(swirl.y*41.-seconds*1.72))*.036;
        normal=normalize(mat3(viewMatrix)*vec3(dr.x+ripple.x,1.,dr.y+ripple.y));
      `)
  }
  return m
}

function staves(b:Work,f:Frame,u:number,n:number){
  const at=f.point(u,n)
  const mash=new Batch()
  const colour=0x8c6441,r=.661
  b.wood.post(colour,at,0,.755,r,.731,28)
  const ring=(j:number,w:number,y:number)=>f.pos(u+w*Math.sin(j*Math.PI/14),y,n+w*Math.cos(j*Math.PI/14))
  for(let i=0;i<28;i++){
    const low=ring(i,r,.018),high=ring(i,.767,1.019)
    b.wood.quad(colour,ring(i,.726,.69),high,ring(i+1,.767,1.019),ring(i+1,.726,.69))
    rod(b.wood,0x563627,low,high,.0044,5)
    b.wood.quad(colour,high,ring(i,.714,1.019),ring(i+1,.714,1.019),ring(i+1,.767,1.019))
    b.wood.quad(0x543b28,ring(i,.714,1.018),ring(i,.673,.726),ring(i+1,.673,.726),ring(i+1,.714,1.019))
    const uv=(j:number):[number,number]=>[Math.sin(j*Math.PI/14),Math.cos(j*Math.PI/14)]
    mash.tri(0xffffff,ring(i,.69,.829),ring(i+1,.69,.829),f.pos(u,.829,n),uv(i),uv(i+1),[0,0])
  }
  mash.mesh(b.group,malt(),false)
  for(const h of [.121,.453,.921]){
    const radius=.677+h*.094
    for(let i=0;i<28;i++){
      b.iron.quad(0x5c4c39,ring(i,radius,h),ring(i,radius+.005,h+.049),ring(i+1,radius+.005,h+.049),ring(i+1,radius,h))
    }
  }

  obstacle(f,u,n,1.298,1.29)
}

function brewing(b:Work){
  const face=along(brewery.workshop.p[0],brewery.workshop.p[1])
  const put=dress(face)
  put('cask',.62,-.003,.536,1.14,[.95,1.118,.95])
  put('cask',1.415,-.004,.473,-.254,1.029)
  put('cask',2.219,-.004,.485,2.426,1.003)
  put('pail',1.59,-.001,1.084,2.4,.94)
  put('ladder',2.964,-.002,.511,1.465,.94)
  put('broom',3.24,.006,.334,.298,.99,.121,-.259)
  put('lantern',5.51,2.139,.162,.13)
  rod(b.iron,0x3f3930,face.pos(5.51,2.649,0),face.pos(5.51,2.649,.193),.026)
  put('sack',6.73,.004,.39,-.353,1.167)
  put('sack',6.791,.006,.933,.418)
  put('sack',7.408,.005,.532,1.284,1.386)
  put('sack',7.354,.004,1.019,-.313,.893)
  put('pail',9.021,0,.795,-1.717)
  put('tub',9.885,0,.717,.435,1.284)
  put('tub',9.837,.426,.718,.113,1.123,.0,.064)
  put('table',12.192,.001,.477,.044)
  put('flagon',11.892,.802,.482)
  put('pitcher',12.524,.802,.413,.369)
  put('bowl',12.211,.799,.507,.212)
  put('stool',13.015,.002,.388,.514)
  put('wheel',16.32,.004,.377,1.571,.988,.018,-.203)
  staves(b,face,8.489,1.602)
  obstacle(face,1.795,.617,2.892,.883)
  obstacle(face,6.998,.58,1.221,.954)
  obstacle(face,12.359,.529,1.679,.841)
  const r=random(91284)
  for(let i=0;i<39;i++)straw(b.get('chips'),face,16.9*r(),.587+r()*2.2,1.653,r)
  for(const x of [.28,3.519,7.94,9.8,11.06,15.945,16.294])put('sorrel',x,.006,.148+r()*.13,r(),.681+r()*.51)
  barrow(yard(11.98,22.654),Math.atan2(brew.dz,brew.dx)-Math.PI/2-.117,'cargo')
  const rear=dress(along(brewery.malting.p[0],brewery.malting.p[1]))
  for(const [x,n] of [[6.983,.681],[7.837,.578],[8.728,.59],[9.606,.641],[7.513,1.384],[8.465,1.43],[9.403,1.376]]){
    rear('cask',x,-.004,n,r()*6,1+r()*.177)
  }
  rear('case',6.678,.006,1.312,.289)
  rear('bundle',6.656,.358,1.382,-.214,1.234)
  rear('broom',3.987,.004,.484,-.217,1.025,.194,.166)
  rear('oil',6.374,2.528,.061,.089,.924)
  obstacle(along(brewery.malting.p[0],brewery.malting.p[1]),8.051,1,3.848,1.474)
  resident(face.point(8.489,2.583),Math.atan2(-face.dz,face.dx),1,'brew')
  resident(yard(11.15,26.898),-.936,3,'watch')
}

export function breweryYard(){
  const group=new T.Group()
  const body=new Work(),trim=new Work(),work={body,trim}
  const a=brewery.house.p
  const w=dist(a[0],a[1])
  const office:Exterior={family:'render',colour:0xd19c56,wood:0x455042,sash:0xdedbc9,
    bays:5,rows:[[1.489,3.691],[4.688,7.04],[8.087,9.978]],centres:[1.14,3.271,5.34,7.423,10.35],
    cellar:true,room:8}
  const malt:Exterior={family:'straw',colour:0xb79a79,bays:5,wood:0x5f4637,sash:0x59513d,
    rows:[[1.106,2.965],[4.29,6.287]]}
  const side:Exterior={...malt,family:'render',colour:0xc2b498,bays:6,door:[1,5],shutter:[3]}
  buildWing(work,brewery.house,{front:office,back:{...office,centres:undefined,colour:0xc1ac8d,
    door:[2],cellar:false},entry:{spring:2.732,rise:.914,colour:0x465147},
    roof:{high:10.857,rise:5.127,tile:0xa75236,hip:.011,dormers:[3.221,8.976],stacks:[.16,.858]}},895)
  const rim=0xe1cfad
  course(body.stone,rim,brew,0,w,4.212,[[-.081,-.033],[-.081,.061],[-.031,.066],[-.008,.141],[.072,.141],[.109,-.008]])
  trim.drain(brew,w,10.35,123)
  legend(trim,brew,5.366,4.039,.212,2.692,.463,['BRYGGERIE'],true)
  legend(trim,brew,10.351,4.245,.213,.866,.277,['Nº 123'])
  notice(trim.group,{face:brew,key:'Frimands:123',w,door:10.35},trim.wood,trim.iron,8.461)
  dress(brew)('oil',8.474,2.729,.065,0,.941)
  buildWing(work,brewery.workshop,{front:side,roof:{high:7.183,rise:2.261,tile:0x994b37,stacks:[.608]}},395)
  buildWing(work,brewery.malting,{front:{...malt,door:[2]},roof:{high:7.328,rise:4.472,tile:0x805337,
    stacks:[.245,.309],dormers:[6]}},647)
  boundary(body,brewery.wall.p,3.991)
  brewing(trim)
  body.finish(group,'Frimands 123',yard(7,15))
  trim.finish(group,'Malt house and brewery',yard(7,15),63)
  return group
}
