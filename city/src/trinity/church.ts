import * as T from 'three'
import {along,Batch,dist,frame,random,type Frame,type P,type V} from '../geometry'
import {arch,archFace,bead,cornice,sash,shifted,sides,type Work,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {dormer,pitched} from '../pitched'
import {texture} from '../surfaces'
import stains from '../../assets/details/concrete_wall_003-h.jpg'
import {axis,bay,choir,east,eave,half,hip,point,rect,ridge,sacristy,span,tau,west} from './site'
import {archTop,fold,gold,granite,gunmetal,lead,ledge,lightStone,mould,pointed,sandstone,sphere,turnings,verdigris} from './carving'
import {diamond} from './portal'

const wallTone=0xc3ac93, rib=0xcdb297, cap=0xd4c19e
const glazed=0x424243
const feet=2.21
const naveSill=2.733,lightH=11.257,lightW=1.029,archRise=1.387
const bookSill=16.321,bookHeight=1.774,bookWidth=1.774

// Old crown glass has slightly different colours and reflections in each
// diamond. The iron armature in front of this plane casts the large shadows.
const leaded=new T.MeshStandardMaterial({map:texture(stains),roughness:.27,side:T.DoubleSide})
leaded.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 grid=mat2(1.,1.,-1.,1.)*(vMapUv*vec2(4.23,3.54));
    vec2 pane=floor(grid);
    vec2 stone=fract(grid);
    vec2 edge=min(stone,1.-stone);
    vec2 softness=clamp(fwidth(grid)*.47,.001,.417);
    vec2 bar=(1.-smoothstep(.021-softness,.021+softness,edge))*(1.-smoothstep(.13,.5,softness));
    float bars=max(bar.x,bar.y);
    float bubble=texture2D(map,vMapUv*vec2(.919,.582)).r;
    float haze=texture2D(map,vMapUv*.357).r;
    float pitch=fract(dot(pane,vec2(.391,.717)));
    diffuseColor.rgb=vec3(.039,.032,.02);
  `).replace('#include <opaque_fragment>',`
    vec2 curve=sin(stone*5.421+2.63*pitch)*.009+.027*(pitch-.5);
    vec3 n=normalize(streetNormal+vec3(-streetNormal.z,0.,streetNormal.x)*curve.x+vec3(0.,curve.y,0.));
    vec3 eye=normalize(cameraPosition-streetPoint);
    vec3 reflection=reflectedStreet(streetPoint+n*.307,reflect(-eye,n),.089+.204*haze);
    float intensity=.09+.396*pow(1.-abs(dot(eye,n)),3.);
    vec3 air=reflection*intensity*vec3(.757,.946,.868);
    vec3 smoke=vec3(.017,.024,.021)*(.62+.52*haze+.29*pitch+.17*bubble);
    outgoingLight=mix(air+smoke,.67*outgoingLight,bars);
    #include <opaque_fragment>
  `)
}

function naveLight(main:Work,middle:Work,fine:Work,pane:Batch,f:Frame,x:number,low:number){
  const pos=f.pos,cut=-.397
  const head=pointed(f,x,lightH,lightW,archRise)
  const stone=main.get('straw')
  archTop(stone,wallTone,head,0,lightH+archRise+.007)
  const trace:P[]=[[0,cut],[.012,-.308],[.093,-.239],[.122,-.239],[.122,-.134],[.184,-.098],[.184,-.06],[.218,.019],[.287,.014]]
  const archProfile=pointed(f,x,lightH,lightW-.216,archRise-.198)
  mould(stone,rib,archProfile,trace)
  // The soldiers over the opening follow the arch instead of the level beds.
  const fired=[0x9c6e4f,0xb4805e,0x966448,0xb49171,0xbc8a63,0xad755a]
  for(let i=0;i<64;i++){
    const a=i/32-.998,d=a+.027
    const c=fired[(i*5+Math.floor(i/7))%fired.length]
    middle.stone.quad(c,head(a,.033,.026),head(a,.216,.018),head(d,.216,.018),head(d,.033,.026))
  }
  mould(middle.stone,0x8e6951,head,[[.207,.011],[.222,.054],[.279,.055],[.309,-.016]],22)
  const w=lightW-.216
  const h=lightH-low
  for(const s of sides){
    fold(stone,rib,f,x+s*w,low,lightH,trace.map(([a,n])=>[a*s,n]))
    middle.stone.box(0xbdaa8c,f,x+s*(w+.125),low+h*.5,-.172,.046,h,.091)
    middle.iron.box(gunmetal,f,x+w*s,low+h*.5,cut+.028,.056,h,.068)
  }
  mould(middle.stone,0xbda78a,archProfile,[[.114,-.216],[.117,-.102],[.162,-.081]])
  main.stone.box(0xcbb696,f,x,low-.087,-.149,lightW*2+.166,.191,.649)
  const bottom=pos(x-w,low,cut),top=pos(x-w,lightH,cut)
  const high=pos(x+w,lightH,cut),end=pos(x+w,low,cut)
  pane.quad(0xffffff,bottom,top,high,end,w*2,h)
  for(let i=0;i<16;i++){
    const a=archProfile(i/8-1,0,cut),d=archProfile((i+1)/8-1,0,cut)
    const uv=([u,y,v]:V):P=>[w+f.dx*(u-f.x)+f.dz*(v-f.z)-x,y-low]
    pane.tri(0xffffff,pos(x,lightH,cut),a,d,[w,h],uv(a),uv(d))
  }
  const count=Math.ceil(h/.909)
  for(let i=0;i<=count;i++){
    const y=low+h*i/count
    middle.iron.box(gunmetal,f,x,y,cut+.052,w*2+.051,.039,.043)
    for(const s of sides)fine.iron.box(0x443d32,f,x+s*.568,y,cut+.069,.059,.084,.027)
  }
  for(const u of [-.526,0,.526]){
    const height=archRise-(u===0?.178:.539)
    middle.iron.box(gunmetal,f,x+u,low+(h+height)*.5,cut+.023,.032,h+height,.039)
    if(u!==0)rod(fine.iron,gunmetal,pos(x+u,lightH+.661,cut+.056),pos(x,lightH+1.052,cut+.056),.018,5)
  }
}

// Five courses of dressed fieldstone to the south. The higher pavement
// on Landemærket exposed only four, represented here on the common grade.
function foundation(main:Work,middle:Work,f:Frame,x:number,projection:number,rows:number){
  const rnd=random(Math.round(f.x*237+f.z*781+x*371))
  const stone=[0xa49484,0x998e81,0xa48c7c,0x958c82,0xafa394,0x897d6b]
  const level=2.065/rows
  main.stone.box(0x75695c,f,x,.996,projection*.486,1.249,2.117,projection*1.058)
  const run=(g:Frame,w:number,parity:number)=>{
    for(let i=0;i<rows;i++){
      const joint=w*(.289+.278*rnd()+.137*((i+parity)%2))
      for(const [a,d] of [[0,joint],[joint,w]]){
        const colour=stone[Math.floor(rnd()*stone.length)]
        raised(middle.stone,colour,g,(a+d)*.5,(i+.5)*level,-.039,d-a-.012,level-.012,.067+.017*rnd(),.014+.009*rnd())
      }
    }
  }
  run(shifted(f,x-.668,projection+.018),1.336,0)
  for(const s of sides){
    const u=x+s*.625
    run(along(f.point(u,s<0?0:projection),f.point(u,s<0?projection:0)),projection,1)
  }
}

function buttress(main:Work,middle:Work,f:Frame,x:number,side:number,projection=1.237){
  const w=1.192
  const at=f.pos
  main.get('straw').box(rib,f,x,9.236,projection*.47,w,15.677,projection*1.058)
  foundation(main,middle,f,x,projection,side>0?4:5)
  const base:P[]=[[2.013,.018],[2.081,.111],[2.166,.126],[2.244,.031],[2.292,-.073]]
  course(middle.stone,0xb89c7e,shifted(f,x,projection),-.698,.698,0,base)
  const foot=17.062,top=18.559
  const thin=main.get('straw')
  for(const s of sides){
    const u=x+s*.596
    thin.tri(rib,at(u,foot,.0),at(u,top,.0),at(u,foot,projection+.004))
    const flank=along(f.point(u,s<0?0:projection),f.point(u,s<0?projection:0))
    course(middle.stone,0xb89c7e,flank,0,projection+.088,0,base)
  }
  const apron=(u:number,z:number,y:number)=>at(x+u*.704,y,z)
  main.stone.quad(0xb19e86,apron(-1,projection+.125,foot),apron(-1,-.068,top+.128),apron(1,-.068,top+.128),apron(1,projection+.125,foot))
  main.stone.box(ledge,f,x,foot-.047,projection-.065,1.409,.141,.373)
  for(const s of sides)rod(middle.stone,ledge,apron(s,projection+.128,foot),apron(s,0,top+.086),.071)
}

function leaf(main:Work,fine:Work,f:Frame,x:number,w:number,h:number,n:number){
  main.wood.box(0x382a22,f,x,h*.5,n,w,h,.162)
  for(const s of sides){
    const u=x+s*w*.25
    raised(main.wood,0x64503a,f,u,(h+.134)*.5,n+.052,w*.477,h-.214,.104,.047)
    for(let i=0;i<3;i++){
      const y=.352+(h-.48)*i/3
      raised(fine.wood,0x503c2f,f,u,y+(h-.53)/6,n+.147,w*.394,(h-.51)/3-.039,.049,.024)
      raised(fine.wood,0x6a523b,f,u,y+(h-.53)/6,n+.194,w*.332,(h-.51)/3-.137,.036,.027)
      rod(fine.wood,0x907451,f.pos(u+s*w*.146,y+.092,n+.236),f.pos(u-s*w*.146,y+(h-.53)/3-.106,n+.236),.024)
      fine.iron.box(gunmetal,f,u+s*w*.117,y+.09,n+.258,w*.211,.059,.044)
    }
    const u0=x+s*.163
    fine.iron.box(gunmetal,f,u0,1.29,n+.247,.158,.281,.036)
    rod(fine.iron,gold,f.pos(u0,1.32,n+.221),f.pos(u0,1.32,n+.309),.041)
    for(let j=0;j<10;j++){
      const a=(i:number)=>f.pos(u0+.066*Math.cos(tau*i/10),1.26+.076*Math.sin(tau*i/10),n+.314)
      rod(fine.iron,0xae8a47,a(j),a(j+1),.012,5)
    }
  }
}

function northDoor(main:Work,middle:Work,fine:Work,f:Frame,x:number){
  // Malling's two new north porches, among Copenhagen's early Gothic revivals.
  const at=shifted(f,x,.853)
  const rx=1.079, h=2.933, rise=1.554, width=2.107, high=5.553
  const cut=pointed(at,0,h,rx,rise)
  const field=main.get('straw')
  for(const s of sides)field.box(0xc3ac88,at,(width+rx)*s/2,high/2,-.478,width-rx,high,.957)
  archTop(field,0xc3ac88,cut,0,high)
  const profile:P[]=[[0,-.624],[0,-.412],[.105,-.392],[.105,-.27],[.224,-.24],[.224,-.117],[.351,-.084],[.396,.061],[.486,.061],[.518,.004]]
  mould(main.stone,sandstone,cut,profile,22)
  for(const s of sides){
    fold(main.stone,sandstone,at,rx*s,.218,h,profile.map(([u,z])=>[s*u,z]))
    main.stone.box(ledge,at,1.607*s,.289,-.405,1.143,.604,1.051)
    middle.stone.box(ledge,at,1.403*s,h,-.259,.741,.147,.647)
  }
  leaf(main,fine,at,0,2.179,h,-.661)
  const sp=at.pos
  for(let j=0;j<16;j++){
    const a=j/8-1,d=(j+1)/8-1
    main.get('chips').tri(0x353b38,sp(0,h,-.496),cut(a,0,-.496),cut(d,0,-.496))
    if(j%2===0)rod(fine.wood,0xbeaa86,sp(0,h+.514,-.431),cut(a,0,-.431),.033)
  }
  rod(fine.wood,0xbeaa86,sp(0,h+.514,-.431),cut(1,0,-.431),.033)
  for(let j=-1;j<=1;j++)rod(fine.wood,0xbeaa86,sp(0,h+.514,-.431),sp(j*.481,h,-.427),.025)
  for(let j=0;j<16;j++){
    const star=(k:number,r=k%2?.184:.407)=>sp(r*Math.cos(k*Math.PI/8),h+.514+r*Math.sin(k*Math.PI/8),-.388)
    rod(fine.wood,lightStone,star(j),star(j+1),.023)
  }
  main.stone.box(0x917d63,at,0,h,-.438,2.237,.142,.209)
  main.stone.box(lightStone,at,0,5.558,-.344,4.412,.133,1.166)
  middle.stone.box(ledge,at,0,5.421,-.378,4.37,.139,1.059)
  for(let j=0;j<9;j++){
    const u=(j-4)*.442
    const arch=pointed(at,u,4.96,.204,.279)
    mould(middle.stone,lightStone,arch,[[0,.003],[0,.089],[.075,.089]],8)
    fine.stone.box(ledge,at,u-.212,4.906,.035,.077,.137,.134)
  }
  for(let j=0;j<2;j++)main.stone.box(granite,at,0,.069+j*.128,.304-j*.291,2.994-j*.209,.147+j*.069,.589)
}

function southDoor(main:Work,middle:Work,fine:Work,f:Frame,x:number,wide:boolean){
  const g=shifted(f,x,.523)
  const w=wide?1.135:.908,h=wide?2.968:2.796
  const curve=archFace(g,0,h,w,w*.844)
  const stone=main.stone
  leaf(main,fine,g,0,w*2,h,-.397)
  for(const s of sides){
    const u=s*(w+.28)
    stone.box(ledge,g,u,h*.5,-.218,.589,h,.884)
    stone.box(granite,g,u,.394,-.106,.833,.758,.948)
    if(wide){
      for(const row of sides){
        const centre=u+row*.152
        const p=(s:number,top:boolean,n:number)=>g.pos(centre+s*(top?.143:.109),top?h-.324:.829,n)
        middle.stone.quad(lightStone,p(-1,false,.306),p(-1,true,.306),p(1,true,.306),p(1,false,.306))
        for(const s of sides)middle.stone.quad(sandstone,p(s,false,.157),p(s,true,.157),p(s,true,.306),p(s,false,.306))
        middle.stone.box(ledge,g,centre,.813,.284,.254,.123,.16)
      }
    }else{
      for(let j=0;j<6;j++){
        const y=.899+j*.249
        if(j%2)raised(middle.stone,sandstone,g,u,y,.197,.607,.236,.137,.031)
        else for(const offset of sides)raised(middle.stone,sandstone,g,u+offset*.155,y,.197,.293,.236,.137,.031)
      }
    }
    stone.box(lightStone,g,u,h-.204,-.079,.821,.166,.994)
    middle.stone.box(ledge,g,u,h-.306,-.095,.731,.076,.893)
  }
  const high=h+w*.844+.56
  const fill=pointed(g,0,h,w,w*.844)
  archTop(stone,sandstone,fill,.13,high)
  for(let j=0;j<20;j++){
    const a=j*Math.PI/20,d=(j+1)*Math.PI/20
    main.wood.tri(0x48392c,g.pos(0,h,-.232),curve(a,0,-.232),curve(d,0,-.232))
  }
  if(wide){
    mould(stone,sandstone,fill,[[0,-.254],[0,.186],[.057,.278],[.143,.278],[.174,.196],[.391,.186],[.417,.109]])
    bead(middle.stone,lightStone,curve,.097,.238,.082)
  }else{
    arch(stone,0xb7a182,curve,0,.436,-.279,.559,11)
    diamond(middle,g,0,h+w*.844+.192,.24,.307,.38)
  }
  const over=w+.747
  stone.box(ledge,g,0,high-.013,-.089,over*2,.23,1.007)
  middle.stone.box(lightStone,g,0,high+.111,-.037,over*2+.219,.104,1.143)
  const front=(s:number)=>g.pos(s*(over+.141),high+.181,.591)
  const back=(s:number)=>g.pos(s*(over-.107),high+.419,-.544)
  main.get('sheet').quad(lead,front(-1),back(-1),back(1),front(1))
  for(let j=-2;j<=2;j++)rod(middle.iron,lead,front(j/2),back(j/2),.023)
  rod(middle.iron,lead,front(-1),front(1),.036)
  stone.box(granite,g,0,.127,.234,w*2+.241,.267,.508)
}

function flank(main:Work,middle:Work,fine:Work,panes:Batch,a:P,d:P,side:number,id:number,door:boolean){
  const g=along(a,d),w=dist(a,d),x=w*.5
  const b=main.get('straw')
  const base=door?(side>0?5.938:id===1?5.257:4.744):naveSill
  const reveal=lightH+archRise
  wall(b,0xb39b7c,g,0,w,-.076,feet)
  wall(b,wallTone,g,0,w,feet,base)
  wall(b,wallTone,g,0,x-lightW,base,reveal)
  wall(b,wallTone,g,x+lightW,w,base,reveal)
  wall(b,wallTone,g,0,w,reveal,bookSill)
  wall(b,wallTone,g,0,x-bookWidth*.5,bookSill,bookSill+bookHeight)
  wall(b,wallTone,g,x+bookWidth*.5,w,bookSill,bookSill+bookHeight)
  wall(b,wallTone,g,0,w,bookSill+bookHeight,eave)
  sash(main,middle,g,{x,width:bookWidth,y:bookSill,h:bookHeight,id:104+id*3+side,frame:0x746e56,room:10})
  naveLight(main,middle,fine,panes,g,x,base)
  if(door){
    if(side>0)northDoor(main,middle,fine,g,x)
    else southDoor(main,middle,fine,g,x,id===1)
  }else if(id!==6){
    for(const s of sides){
      const u=x+s*1.611
      main.iron.box(0x332f29,g,u,.793,.029,.663,.676,.059)
      for(let j=-2;j<=2;j++)middle.iron.box(0x585048,g,u+j*.12,.795,.069,.032,.683,.032)
      middle.stone.box(0x9d8c76,g,u,1.159,.044,.771,.133,.154)
    }
  }
  cornice(main,g,w,eave-.024,cap)
  main.stone.box(granite,g,x,.148,.026,w,.339,.15)
  main.stone.box(ledge,g,x,feet-.068,.014,w,.151,.185)
}

function roofs(b:Work,mid:Work){
  const h=half+.367
  const x0=west-.151
  const corner=east+.137
  const peak=axis.pos(east,ridge,0)
  const upper=axis.pos(x0,ridge,0)
  const v=(x:number,n:number)=>axis.pos(x,eave,n)
  const w=(p:V,q:V)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])
  const slope=w(v(east,h),peak)
  for(const s of sides){
    const a=v(x0,s*h),d=v(corner,s*h),end=v(choir+.374,s*(hip+.164))
    const width=w(a,d)
    b.roof.quad(glazed,a,upper,peak,d,width/2.09,slope/1.984)
    b.roof.tri(glazed,d,peak,end,[0,0],[.47*w(d,end)/2.09,slope/1.984],[w(d,end)/2.09,0])
    rod(b.iron,0x5c5144,d,peak,.088)
    rod(b.iron,0x5c5144,end,peak,.089)
    rod(b.iron,0x5b4634,a,upper,.101)
    const f=along(point(s>0?west:east,s*half),point(s>0?east:west,s*half))
    for(const i of [1,3,5])dormer(mid,f,span*(i+.5),eave+1.262,-1.035,207+i*3+s,true,glazed)
    // The small upper light beside the belfry in Thurah's south elevation.
    dormer(mid,f,s>0?east-west-1.189:1.189,eave+4.394,-4.12,231+s,true,glazed)
    const edge=along(point(s>0?east:choir,s>0?half:-hip),point(s>0?choir:east,s>0?hip:-half))
    dormer(mid,edge,4.207,eave+1.516,-1.313,243+s,true,glazed)
  }
  const a=v(choir+.374,hip+.164),d=v(choir+.374,-hip-.164)
  b.roof.tri(glazed,a,peak,d,[0,0],[w(a,d)/4.18,slope/1.984],[w(a,d)/2.09,0])
  const end=along(point(choir,hip),point(choir,-hip))
  for(const s of sides)dormer(mid,end,hip+s*1.786,eave+1.438,-.79,237+s,true,glazed)
  rod(b.iron,0x65594b,upper,peak,.106)
}

function ends(main:Work,middle:Work,fine:Work){
  const b=main.get('straw'),at=axis.pos
  const front=along(point(west,-half),point(west,half))
  const back=along(point(choir,hip),point(choir,-hip))
  for(const s of sides){
    const x=half+s*8.46
    const r=1.286
    wall(b,wallTone,front,x-1.915,x+1.891,feet,bookSill)
    wall(b,wallTone,front,x-1.915,x-r*.5,bookSill,bookSill+bookHeight)
    wall(b,wallTone,front,x+r*.5,x+1.891,bookSill,bookSill+bookHeight)
    wall(b,wallTone,front,x-1.915,x+1.891,bookSill+bookHeight,eave)
    sash(main,middle,front,{x,width:r,y:bookSill,h:bookHeight,id:212+s,frame:0x7d7159,room:10})
    buttress(main,middle,front,half+s*(half-.426),s,1.24)
    const a=at(west-.162,eave,s*(half+.372)),d=at(west-.162,eave,0),e=at(west-.162,ridge,0)
    b.tri(wallTone,a,d,e)
    const u=half+s*6.765
    middle.wood.box(0x5a402a,front,u,eave+1.163,.23,1.564,2.28,.162)
    for(let i=0;i<8;i++)fine.wood.box(0x63452d,front,u+(i-3.5)*.177,eave+1.19,.321,.169,2.211,.114)
    for(const y of [.42,1.981])fine.iron.box(gunmetal,front,u,eave+y,.411,1.382,.056,.042)
    rod(middle.wood,0x60462e,front.pos(u,eave+2.412,.124),front.pos(u,eave+2.412,1.659),.12)
  }
  wall(b,0xb1997c,front,0,2*half,-.071,feet)
  wall(b,wallTone,front,half-6.64,half+6.64,feet,eave)
  wall(b,wallTone,back,0,2*hip,-.073,bookSill)
  wall(b,wallTone,back,0,hip-1.76,bookSill,bookSill+bookHeight)
  wall(b,wallTone,back,hip+1.76,2*hip,bookSill,bookSill+bookHeight)
  wall(b,wallTone,back,0,hip*2,bookSill+bookHeight,eave)
  for(let j=-1;j<=1;j++)sash(main,middle,back,{x:hip+j*1.17,width:1.168,y:bookSill,h:bookHeight,id:177+j,frame:0x746751,room:10})
  main.stone.box(granite,back,hip,.175,.038,hip*2,.418,.213)
  main.stone.box(ledge,back,hip,feet,.068,hip*2,.177,.174)
  cornice(main,back,2*hip,eave-.027,cap)
  cornice(main,front,half*2,eave-.027,cap)
}

function vestry(b:Work,middle:Work){
  const {x,w,depth}=sacristy
  const f=along(point(x+w/2,-half-depth),point(x-w/2,-half-depth))
  const p=rect(f,0,w,0,-depth)
  const walling=b.get('render')
  const colour=0xd6c4a4,door=1.392
  wall(walling,colour,f,0,door-.577,0,3.421)
  wall(walling,colour,f,door+.577,w,0,3.421)
  wall(walling,colour,f,door-.577,door+.577,2.746,3.421)
  for(const [a,d] of [[0,door-.577],[door+.577,w]]){
    b.stone.box(granite,f,(a+d)*.5,.276,-.076,d-a,.559,.229)
    middle.stone.box(ledge,f,(a+d)*.5,.591,.027,d-a,.082,.14)
  }
  b.wood.box(0x483828,f,door,1.572,-.151,1.169,2.341,.14)
  for(const s of sides){
    const u=door+s*.621
    b.wood.box(0x675238,f,u,1.579,-.011,.142,2.396,.301)
    middle.wood.box(0x8f7654,f,u,1.609,.132,.108,2.374,.069)
    for(const [y,h] of [[.961,.678],[1.969,1.05]]){
      const x=door+s*.251
      raised(middle.wood,0x78583a,f,x,y,-.089,.477,h,.088,.024)
      raised(middle.wood,0x4c3b28,f,x,y,-.034,.374,h-.123,.059,.028)
    }
  }
  b.wood.box(0x907757,f,door,2.797,.064,1.552,.174,.243)
  b.stone.box(ledge,f,door,2.927,.091,1.767,.107,.342)
  middle.iron.box(gunmetal,f,door+.326,1.404,.034,.093,.239,.045)
  rod(middle.iron,0xae8549,f.pos(door+.333,1.442,.052),f.pos(door+.333,1.442,.159),.041)
  rod(middle.iron,0xae8549,f.pos(door+.333,1.442,.135),f.pos(door+.208,1.442,.135),.021)
  cornice(b,f,w,3.411,0xc0ad8e)
  for(const s of sides){
    const side=along(p[s>0?1:3],p[s>0?2:0])
    const u=depth*.5
    wall(walling,colour,side,0,u-.546,0,3.421)
    wall(walling,colour,side,u+.546,depth,0,3.421)
    wall(walling,colour,side,u-.546,u+.546,0,1.092)
    wall(walling,colour,side,u-.546,u+.546,2.702,3.421)
    cornice(b,side,depth,3.411,0xc0ad8e)
    b.stone.box(granite,side,depth*.5,.33,-.073,depth,.676,.211)
    sash(b,middle,side,{x:depth*.5,width:1.091,y:1.092,h:1.61,id:434+s,frame:0x867b63})
  }
  pitched(b,p,3.421,1.497,glazed)
  for(let j=0;j<3;j++)b.stone.box(0x8c8173,f,door,.083+j*.087,.769-j*.26,1.721,.173+j*.167,.331)
}

export function nave(main:Work,middle:Work,fine:Work){
  const glass=new Batch()
  for(const s of sides){
    for(let i=0;i<7;i++){
      const x=bay(i)
      flank(main,middle,fine,glass,point(x-s*span/2,s*half),point(x+s*span/2,s*half),s,i,i===1||i===5)
    }
    for(let i=0;i<8;i++)buttress(main,middle,frame(point(west+span*i,s*half),s*axis.dx,s*axis.dz),0,s)
    const a=point(east,s*half),d=point(choir,s*hip)
    flank(main,middle,fine,glass,s>0?a:d,s>0?d:a,s,7,false)
    const end=frame(point(choir,s*hip),-axis.dz*.862+axis.dx*s*.507,axis.dx*.862+axis.dz*s*.507)
    buttress(main,middle,end,0,s)
  }
  glass.mesh(main.group,leaded,false)
  ends(main,middle,fine)
  roofs(main,middle)
  vestry(main,middle)
}

export function belfry(b:Work,middle:Work){
  const x=east-3.424
  const a=axis
  const sheet=b.get('sheet'),slate=0x6e8171
  const foot=31.371,apex=34.412,r=2.313
  const offset=Math.PI/8
  const base=(profile:P[])=>turnings(sheet,slate,a,x,0,profile,8,offset)
  base([[27.56,r-.11],[foot-.42,r-.11],[foot-.277,r+.078],[foot-.087,r+.078],[foot,r-.153]])
  const at=(i:number,y:number,d:number)=>a.pos(x+d*Math.cos(i*tau/8+offset),y,d*Math.sin(i*tau/8+offset))
  for(let i=0;i<8;i++){
    const g=along(point(x+r*Math.cos((i+1)*tau/8+offset),r*Math.sin((i+1)*tau/8+offset)),point(x+r*Math.cos(i*tau/8+offset),r*Math.sin(i*tau/8+offset)))
    const u=2*r*Math.sin(offset)
    const h=apex-.986
    const arch=pointed(g,u*.5,h,u*.392,.699)
    archTop(sheet,verdigris,arch,0,apex+.064,10)
    mould(b.iron,slate,arch,[[0,-.236],[0,.033],[.078,.086],[.115,.063]],10)
    b.iron.post(slate,g.point(0,-.058),foot-.049,apex,.181,.181,8)
    for(const y of [foot+.161,h-.034,h+.136]){
      middle.iron.post(lead,g.point(0,-.058),y-.066,y+.034,.243,.243,8)
    }
    rod(middle.iron,lead,at(i,34.715,2.441),at(i,35.585,2.213),.046)
    rod(middle.iron,lead,at(i,35.585,2.213),at(i,36.348,1.752),.044)
    rod(middle.iron,lead,at(i,36.348,1.752),at(i,36.866,1.049),.038)
  }
  base([[apex-.128,2.298],[apex+.033,2.551],[apex+.283,2.587],[apex+.436,2.372],
    [35.34,2.326],[35.72,2.214],[36.077,2.033],[36.411,1.719],[36.836,1.083],
    [37.236,.708],[37.897,.392],[38.609,.201],[39.071,.103]])
  turnings(b.iron,0x6a5a3c,a,x,0,[[foot+.834,.662],[foot+.973,.639],[foot+1.193,.48],[foot+1.749,.402],[foot+1.849,.284],[foot+1.943,.065]],16)
  rod(b.wood,0x543a27,a.pos(x,foot+1.97,-1.878),a.pos(x,foot+1.97,1.878),.137)
  b.iron.post(gunmetal,point(x,0),38.68,42.952,.064,.043)
  for(const [h,r] of [[39.098,.361],[40.607,.247],[42.763,.137]])sphere(b.iron,gold,a,x,h,0,r,12)
  const v=frame(point(x,0),.992,-.126)
  b.iron.quad(gold,v.pos(0,41.943,0),v.pos(0,42.492,0),v.pos(1.691,42.511,0),v.pos(1.267,42.202,0))
  b.iron.tri(gold,v.pos(0,41.943,0),v.pos(1.267,42.202,0),v.pos(1.698,41.961,0))
}
