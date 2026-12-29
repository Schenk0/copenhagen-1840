import {DoubleSide,MeshLambertMaterial} from 'three'
import {Batch,type Frame,type P,random} from '../geometry'
import {shifted,sides} from '../mason'
import {texture} from '../surfaces'
import {waterTime} from '../materials'
import {shrubs} from '../latin/planting'
import spray from '../../assets/trees/spray.webp'
import {type Works} from './building'
import {annagade,canal,chapel,depth,house,prison,south,square,width} from './site'

function leafage(){
  const m=new MeshLambertMaterial({side:DoubleSide,alphaTest:.39,vertexColors:true,map:texture(spray,true)})
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.vertexShader='uniform float seconds;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float wind=sin(dot(position.xz,vec2(.72,.463))-1.91*seconds);
      float gust=sin(dot(position,vec3(3.43,4.51,2.1))+3.74*seconds);
      float tip=fract((1.-uv.y)*2.);
      transformed+=vec3(.021,.007,.014)*(wind+.625*gust)*tip;
    `)
  }
  return m
}

// Small plants take root in the rubble on sills and parapets.
// The leaf atlas has four sprays, each occupying half a UV square.
function weeds(w:Works){
  const b=new Batch(),r=random(3156),tones=[0xd9d49e,0xb7bf9c,0xdee194,0xe3c881,0xb5c687]
  function plant(g:Frame,x:number,y:number,n:number,size:number){
    const c=tones[Math.floor(tones.length*r())],count=6+Math.round(r()*7)
    for(let i=0;i<count;i++){
      const a=i*2.399
      const dx=Math.cos(a)*size,dn=Math.sin(a)*size
      const width=.31+r()*.376,rise=.612+r()*.714,lean=.23+r()*.479
      const u=Math.floor(r()*2)*.5,v=1-Math.floor(r()*2)*.5
      const p=(s:number,t:number)=>g.pos(x+dx*(.077+t*lean)-s*dn*width,y+size*(t*rise-.081),n+dn*(.071+t*lean)+s*dx*width)
      const l:P=[u,v],k:P=[u+.5,v],h:P=[u+.5,v-.499],z:P=[u,v-.499]
      b.tri(c,p(-1,0),p(-1,1),p(1,1),l,z,h)
      b.tri(c,p(-1,0),p(1,1),p(1,0),l,h,k)
    }
  }
  for(const [g,length] of [[square,depth],[canal,house.west[0]],[south,house.front]] as const){
    const f=g===south?shifted(g,width-length,0):g
    for(let i=0;i<length/2;i++){
      const x=.432+(length-.931)*r()
      if(g===square&&Math.abs(x-chapel)<7.814)continue
      const size=.109+r()*.241
      plant(f,x,.019,.13,size)
      for(let j=0;j<4;j++)plant(f,x+r()-.5,.012,.143+r()*.214,size*(.137+r()*.654))
    }
  }
  const a=shifted(square,chapel,1.082)
  for(const s of sides){
    for(let j=0;j<5;j++)plant(a,s*(5.414+r()),.03,.347+r()*.14,.16+.49*r())
    plant(a,4.333*s,1.301,-.174,.312)
    plant(a,2.915*s,.017,.441,.241)
  }
  for(const [x,y,size] of [[1.87,1.389,.41],[5.98,4.881,.367],[8.614,4.881,.214],[10.67,1.389,.24],
    [12.42,8.276,.311],[14.58,4.881,.372],[21.615,1.389,.251],[37.431,8.276,.31],
    [44.165,4.881,.373],[45.988,4.881,.256],[49.04,3.994,.471],[53.037,4.268,.372],[55.309,4.211,.162]]){
    plant(square,x,y-.016,-.168,size)
    plant(square,x-.178,y-.018,-.146,size*.526)
  }
  for(const [x,y] of [[8.211,4.881],[1.551,1.389],[14.841,8.276],[18.401,1.389]])
    plant(canal,x,y,-.217,.294+r()*.169)
  const mesh=b.mesh(w.joinery.group,leafage())
  if(mesh)mesh.name='Tugthuset · urter i murværket'
}

function stockade(w:Works,x:number,n:number,u:number,v:number,h:number){
  const f=shifted(prison,x,n)
  const long=u===x
  const length=Math.abs(long?v-n:u-x),count=Math.ceil(length/.25)
  const rng=random(Math.trunc(x*39+n*17)),b=w.main.wood
  const size=length/count
  for(let i=0;i<count;i++){
    const a=length*(i+.5)/count,y=h+.07*rng()
    b.box(i%3===0?0x986c49:0x836044,f,long?0:a,y*.5,long?a:0,long?.071:size-.004,y,long?size-.004:.071)
  }
  for(let j=0;j<=2;j++)b.box(0x714e31,f,long?.092:length*.5,.259+j*(h-.51)*.5,
    long?length*.5:.092,long?.138:length,.142,long?length:.138)
}

export function courtyard(w:Works){
  const {plant,row,finish}=shrubs(w.main,prison,1885)
  row(1.476,4.151,1.526,19.135,.865,1.438)
  row(1.498,32.219,1.32,54.526,.791,1.367)
  row(4.543,54.689,9.754,50.474,1.363,2.579)
  row(1.275,42.698,7.131,41.749,2.776,2.468)
  plant(5.415,9.311,2.718,3.275)
  plant(4.829,17.861,1.921,3.869)
  plant(4.914,35.682,1.637,2.682)
  plant(3.19,40.431,2.14,2.841)
  row(70.91,22.17,96.052,22.17,.944,1.53)
  finish()
  // Keep the infirmary garden separate from the rest of the rear yard.
  stockade(w,69.453,10.691,69.453,23.186,2.299)
  stockade(w,69.453,23.186,98.654,23.186,2.299)
  stockade(w,98.654,10.691,98.654,23.186,2.299)
  stockade(w,58.098,40.274,58.098,depth,2.244)
  stockade(w,58.098,40.274,104.912,40.274,2.244)
  weeds(w)
  w.trim.drain(square,22.465,-1,167)
  w.trim.drain(shifted(square,36.681,0),depth-36.681,-1,143)
  w.trim.drain(canal,width,24.285,228)
  w.trim.drain(annagade,depth,22.91,81)
  w.trim.drain(south,width,53.637,237)
}
