import {type P,along,dist,random} from '../geometry'
import {sides,wall,archFace,arch,bead} from '../mason'
import {buildWing,front,type Exterior,type YardWork} from '../wing'
import {pitched,dormer} from '../pitched'
import {column} from '../palace/masonry'
import {course,rod} from '../moulding'
import {pediment} from '../order'
import {resident} from '../crowd'
import {sentryBox} from '../sentry'
import {care,laurel,side,streetFences,watchHouse,wings} from './lots'
import {pt} from './site'

const grey=0x594e47,tar=0x463832,glaze=0x514b44,stucco=0xd0b58a,pale=0xe3d3b1

export function rails(work:YardWork,line:P[],paint:number,low=false){
  const r=random(Math.round(line[0][1]*37))
  const {body,trim}=work
  const path=line.map(v=>pt(...v))
  const top=low?.695:.894
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i]
    const f=along(a,b),width=dist(a,b)
    const count=Math.ceil(width/(low?2.36:3.14))
    for(let k=i===1?0:1;k<=count;k++){
      const u=width*k/count
      const high=top+.123+.063*r()
      body.wood.box(paint,f,u,high/2,0,.112,high,.112)
      trim.wood.box(0x7d6850,f,u,high,.001,.12,.021,.12)
      trim.iron.box(grey,f,u,top,.061,.042,.044,.024)
      trim.wood.box(0x655441,f,u,.091,0,.123,.149,.124)
    }
    body.wood.box(paint,f,width/2,top,0,width+.046,.113,.079)
    if(low)body.wood.box(paint,f,width/2,top*.38,0,width+.046,.074,.06)
  }
}

function quarters(work:YardWork){
  const {body,trim}=work
  const form:Exterior={family:'render',colour:stucco,cap:pale,sash:0xb8a587,bays:5,rows:[
    [1.029,3.015],[4.327,6.327],[7.63,9.239]
  ]}
  const tile=0x52433e
  buildWing(work,laurel,{front:{...form,door:[2],wood:tar},back:form,
    end:{...form,bays:4},roof:{high:10.15,rise:5.016,tile,stacks:[.11,.89]}},1785)
  for(const s of [0,2]){
    const {w,f}=side(laurel.p,s)
    const x=w/2
    for(const level of [3.621,6.941]){
      body.stone.box(pale,f,x,level,.056,w+.081,.143,.156)
      trim.stone.box(0x9a8b76,f,x,level-.099,.047,w+.083,.055,.137)
    }
    for(const sign of sides){
      const u=x+sign*(x-.278)
      body.stone.box(pale,f,u,5.057,.029,.525,9.368,.118)
      trim.stone.box(0xc0ad8e,f,u,.514,.074,.593,.318,.188)
    }
    if(!s){
      const door=archFace(f,x,2.411,1.076,.838)
      arch(body.stone,0xb49b77,door,0,.261,.008,.176)
      bead(trim.stone,pale,door,.28,.138,.074)
      for(const sign of sides){
        body.stone.box(0xb49b77,f,x+sign*1.204,1.22,.082,.258,2.511,.192)
        for(const v of [1.739,4.428,6.989])column(work,f,x+sign*v,.627,.114,3.604,.227,pale)
      }
      body.stone.box(0xdec99d,f,x,3.829,.443,w+.164,.566,1.078)
      course(trim.stone,pale,f,0,w,3.80,[[.296,.528],[.232,1.146],[.137,1.08],[.021,1.05]])
      trim.stone.box(grey,f,x,4.142,.497,w+.16,.059,1.146)
    }
    pediment(body,f,x,10.127,.211,3.854,1.409,0xdac6a0)
    body.iron.post(0x363733,f.point(x,-6.531),15.136,18.638,.056,.025)
  }
  for(const [j,g]of wings.entries()){
    const step=g.w/25
    for(const i of [0,2]){
      const {f,w}=side(g.p,i)
      const end=(i===0)===(j===0)
      const wing:Exterior={...form,bays:25,rows:[[.909,2.773],[3.624,4.952]],
        door:i?[]:j?[6,17]:[7,18],wood:0x554733}
      front(work,f,w,5.809,wing,431+i*360+j*83)
      const u=end?0:w-step*4
      for(const k of [1,3,7,10,14,17,21,23]){
        if((end&&k<4)||(!end&&k>=21))continue
        dormer(body,f,step*(k+.5),5.809,-.492,572+k,true,tile)
      }
      // The end apartments are set a half storey higher than the wings.
      wall(body.get('render'),stucco,f,u,u+step*4,5.804,7.608,.002)
      for(let k=0;k<4;k++){
        const c=u+step*(k+.5)
        body.wood.box(0x625448,f,c,6.615,.014,.844,1.141,.088)
        body.stone.box(pale,f,c,6.026,.061,1.022,.117,.127)
        for(let l=-2;l<=2;l++)trim.wood.box(0x82715e,f,c+l*.142,6.612,.083,.073,1.079,.093)
      }
      body.stone.box(pale,f,u+step*2,7.555,.074,step*4,.216,.269)
      for(const k of [4,9,16,21]){
        const v=step*k
        rod(trim.iron,0x645649,f.pos(v,.218,.088),f.pos(v,5.597,.088),.051,8)
        rod(trim.iron,0x60534a,f.pos(v,.288,.087),f.pos(v,.132,.311),.053,8)
      }
    }
    const {f,w}=side(g.p,j?1:3)
    front(work,f,w,7.608,{...form,bays:4,rows:[[1.029,2.871],[3.615,4.986],[6.017,7.02]]},418+j)
    const flue=pitched(body,g.p,5.808,4.289,tile,.193)
    for(let k=1;k<=8;k++)flue(k/9,0xc3ac84,.753)
    const u=(j?1:-1)*g.w*.5,b=u+(j?-1:1)*step*4
    const l=Math.min(u,b),r=Math.max(u,b),n=g.d*.5
    pitched(body,[g.axis.point(l,n),g.axis.point(r,n),g.axis.point(r,-n),g.axis.point(l,-n)],7.586,3.669,tile)
    const c=b
    body.get('render').box(stucco,g.axis,c,6.549,0,.198,1.961,g.d)
  }
  for(const s of sides){
    const x=s*5.61,y=8.723
    const f=laurel.axis
    const out=Math.atan2(f.dz,-f.dx)
    sentryBox(body,f.point(x,y),out)
    resident(f.point(x-s*.859,y+.776),out-s*.08,s<0?12:13,'sentry')
  }
}

export function barracks(work:YardWork){
  quarters(work)
  for(const p of streetFences)rails(work,p,0x655142)

  const home:Exterior={family:'render',colour:0xbfa778,sash:0xc2b59b,bays:21,rows:[[1.044,2.741],[3.682,5.024]]}
  buildWing(work,care,{front:{...home,door:[4,16]},back:{...home,bays:19,door:[9]},
    end:{...home,bays:2},roof:{high:5.576,rise:2.616,tile:0x855139,stacks:[.09,.356,.657,.883]}},7492)
  const one:Exterior={family:'straw',colour:0xd9c38b,sash:0x997d60,bays:3,rows:[[1.058,2.74]]}
  buildWing(work,watchHouse,{front:{...one,door:[1]},back:one,end:{...one,bays:5},
    roof:{high:3.722,rise:4.229,tile:glaze,stacks:[.4],dormers:[2.15,8.35]}},4930)
}
