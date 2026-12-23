import type {Group} from 'three'
import {along, type Frame, type P} from '../geometry'
import {arch,archFace,bead,sides,Work} from '../mason'
import {rod,raised,course} from '../moulding'
import type {YardWork} from '../wing'
import {dress} from '../models'
import {overheadGate} from '../world'
import {line,pt,cross,portal,route} from './site'

const {centre,half,front,rear,gate,spring}=portal
const depth=(front-rear)/2,mid=(front+rear)/2
const {cos,sin,PI,abs,min,max}=Math
const white=0xe5daca,warm=0xcebfa5,ash=0x847968
const palace=0xcfbfa1,gold=0xd4ac50,edge=0xded1bb
const plinth=0x9b9385
const seat=2.193,walk=.071,band=6.781,top=8.275
const flank=half-gate

function entablature({body,trim}:YardWork,f:Frame,length:number){
  course(body.stone,edge,f,-length-.187,length+.187,band,[
    [-.089,-.041],[-.077,.104],[-.006,.121],[.065,.227],[.097,.229],[.127,.289],
    [.204,.308],[.219,.371],[.289,.387],[.347,.391],[.367,-.017]
  ])
  course(trim.stone,warm,f,-length-.115,length+.115,band,[
    [-.192,-.027],[-.188,.044],[-.124,.068],[-.119,.119],[-.078,.119]
  ])
  course(body.stone,edge,f,-length-.18,length+.18,top,[
    [-.219,.018],[-.217,.156],[-.167,.17],[-.094,.263],[.002,.263],[.049,-.072]
  ])
  raised(trim.stone,plinth,f,0,band+.866,.021,2*length-.357,.904,.027,.02)
  raised(trim.stone,warm,f,0,band+.866,.046,2*length-.512,.844,.017,.016)
  raised(trim.stone,palace,f,0,band+.865,.054,2*length-.708,.691,.024,.022)
  for(const s of sides){
    body.stone.box(warm,f,s*(length-.23),band+.808,.061,.393,1.237,.179)
    trim.stone.box(plinth,f,s*(length-.457),band+.879,.071,.036,1.026,.092)
  }
}

function door(work:YardWork,f:Frame){
  const {body,trim}=work
  const p=f.pos
  const thickness=depth-seat
  const arc=archFace(f,0,spring,gate,gate)
  for(const s of sides){
    body.stone.box(palace,f,s*(half-flank*.5),band*.5,-thickness*.5,
      flank,band+.053,thickness)
    body.stone.box(plinth,f,s*(half-flank*.5),.491,.024,flank+.028,1.088,.114)
    course(body.stone,warm,f,s*gate,s*half,1.066,[
      [-.17,.029],[-.107,.082],[-.058,.113],[.017,.104],[.097,.009],[.117,-.092]
    ])
    const x=s*(gate+flank*.658)
    raised(trim.stone,palace,f,x,3.911,.014,flank*.57,5.56,.087,.033)
    raised(trim.stone,warm,f,x,4.158,.085,flank*.481,5.04,.023,.019)
    raised(trim.stone,edge,f,x,4.149,.104,flank*.437,5.004,.012,.008)
    for(let i=0;i<11;i++){
      const y=1.426+.483*i
      trim.stone.box(i%2?0xa3947e:0xb6a994,f,s*(gate+.464),y,.001,.865,.014,.006)
    }
    const a=gate+.037
    for(const n of [0,-thickness]){
      body.stone.box(warm,f,s*a,spring*.5,n,.116,spring,.149)
      trim.stone.box(white,f,s*(a+.06),spring*.5,n,.041,spring,.087)
    }
  }
  for(let i=0;i<28;i++){
    const a=i/28*PI,b=(i+1)/28*PI
    const v=p(gate*cos(a),band,0),u=p(gate*cos(b),band,0)
    body.stone.quad(palace,arc(a,0,0),arc(b,0,0),u,v)
    body.stone.quad(edge,arc(a,0,0),arc(b,0,0),arc(b,0,-thickness),arc(a,0,-thickness))
    body.stone.quad(white,arc(a,0,-thickness),arc(b,0,-thickness),
      p(gate*cos(b),band,-thickness),p(gate*cos(a),band,-thickness))
  }
  body.stone.box(warm,f,0,band+.678,-thickness*.5,half*2,1.519,thickness)
  for(const n of [0,-thickness]){
    arch(trim.stone,edge,arc,0,.113,n-.049,.109,17,1)
    bead(trim.stone,white,arc,-.015,n+.036,.049)
    bead(trim.stone,warm,arc,.101,n+.004,.036)
  }
  dress(f)('shellKey',0,spring+gate+.184,.062,0,1.02)
  const inside=along(f.point(0,-thickness),f.point(-1,-thickness))
  dress(inside)('shellKey',0,spring+gate+.227,.081,0,[.867,.628,.931])
  entablature(work,f,half)
}

function seatWall({body,trim}:YardWork,f:Frame){
  const arc=archFace(f,0,spring,gate,gate)
  const d=.563
  body.stone.box(0xb2a693,f,0,3.48,-d-.042,2*seat+.081,7.115,.128)
  for(const s of sides){
    const t=seat-gate
    body.stone.box(warm,f,(gate+t/2)*s,spring*.5,-d*.5,t,spring,d)
    body.stone.box(ash,f,s*(gate+.173),.423,.024,.49,.821,.159)
    body.stone.box(edge,f,s*gate,2.52,-.217,.106,3.277,.503)
    rod(trim.stone,white,f.pos(s*gate,.21,.057),f.pos(s*gate,spring,.057),.043,10)
  }
  for(let i=0;i<24;i++){
    const a=i*PI/24,b=(i+1)*PI/24
    body.stone.quad(white,arc(a,0,0),arc(b,0,0),arc(b,0,-d),arc(a,0,-d))
    body.stone.quad(warm,arc(a,0,0),arc(b,0,0),f.pos(gate*cos(b),6.715,0),f.pos(gate*cos(a),6.715,0))
  }
  for(const s of sides){
    const x=s*(gate+(seat-gate)/2)
    body.stone.box(edge,f,x,5.409,-.22,seat-gate,2.512,.47)
  }
  arch(trim.stone,edge,arc,-.018,.146,-.071,.177,15,1)
  bead(trim.stone,white,arc,.126,.055,.068)
  dress(f)('shellKey',0,spring+gate+.227,.091,0,[.89,.719,.96])
  // A stone bench set into each of the blind side arches.
  body.stone.box(0x887968,f,0,.239,-.225,3.128,.48,.643)
  raised(trim.stone,0xb7ac99,f,0,.249,.09,2.794,.321,.039,.037)
  body.stone.box(edge,f,0,.479,-.194,3.154,.152,.754)
  course(trim.stone,white,f,-1.574,1.574,.517,[[-.073,.161],[-.048,.19],[.018,.189],[.042,.157],[.042,-.499]])
  raised(trim.stone,0x948364,f,0,2.379,-d+.031,2.508,3.187,.081,.038)
  raised(trim.stone,sand,f,0,2.379,-d+.085,2.387,3.032,.073,.042)
}

const sand=0xc6b89f

function dome({body,trim}:YardWork,f:Frame){
  const base=6.875,r=2.016,rise=1.677
  const steps=64
  const ring=(j:number,y:number,d:number)=>{
    const a=2*PI*j/steps,dx=cos(a),dz=sin(a)
    const at=min(seat/max(abs(dx),abs(dz)),(seat+gate)/(abs(dx)+abs(dz)))
    const k=d>0?d:at
    return f.pos(dx*k,y,dz*k)
  }
  const cap=(j:number,a:number,k=0)=>ring(j,base+sin(a)*(rise+k),cos(a)*(r+k))
  const profile=[
    [6.391,0],[6.396,2.19],[6.428,2.116],[6.524,2.101],[6.563,2.064],
    [6.653,2.022],[6.681,2.113],[6.739,2.125],[6.781,2.001],[6.838,1.949],[base,r]
  ]
  for(let j=0;j<steps;j++){
    for(let k=1;k<profile.length;k++){
      const [y,d]=profile[k-1],[h,b]=profile[k]
      body.stone.quad(k===2?sand:white,ring(j,y,d),ring(j,h,b),ring(j+1,h,b),ring(j+1,y,d))
    }
    for(let i=0;i<12;i++){
      const a=i*1.314/12,b=a+1.314/12
      const c=(Math.floor(j/4)+i)%4
      body.stone.quad([warm,edge,sand,white][c],cap(j,a),cap(j+1,a),cap(j+1,b),cap(j,b))
      if(j%16===8){
        for(const s of sides)rod(trim.stone,white,cap(j+s*.417,a,-.031),cap(j+s*.417,b,-.031),.051,8)
        const p=cap(j,a,-.043)
        trim.stone.post(edge,[p[0],p[2]],p[1]-.071,p[1]+.067,.038,.061)
      }
    }
  }
  const p=f.point(0,0)
  for(const [h,k,w,t,c] of [[8.419,.583,.604,.086,white],[8.398,.479,.451,.059,warm],
    [8.365,.394,.43,.037,edge],[8.318,.223,.348,.053,sand],[8.277,.094,.216,.063,white]])
    body.stone.post(c,p,h,h+t,k,w,36)
  trim.iron.post(0x484035,p,7.614,8.33,.012,.014)
  trim.iron.post(gold,p,7.573,7.651,.034,.054)
  for(let j=0;j<4;j++){
    const a=PI*.5*j
    const q=(x:number,n:number)=>f.point(x*cos(a)-n*sin(a),x*sin(a)+n*cos(a))
    const corner=along(q(seat,gate),q(gate,seat))
    const l=(seat-gate)*Math.SQRT2
    body.stone.box(edge,corner,l*.5,3.21,-.117,l,6.449,.331)
    body.stone.box(plinth,corner,l*.5,.403,.068,l+.128,.831,.174)
    for(const d of [0,.333])trim.stone.box(white,corner,l*.5,6.288+d*.237,.084,l+.216+d,.106,.23)
    dress(corner)('ionic',l*.5,6.018,.003,0,.604)
  }
}

function pavilion(work:YardWork,x:number){
  const {body,trim}=work
  const f=cross(x,mid)
  for(const s of sides){
    const side=line(x+s*half,mid,x+s*half,mid+s)
    const w=half-seat-.54
    body.stone.box(palace,side,0,top*.5,-w*.5,2*depth,top,w)
    body.stone.box(plinth,side,0,.461,.021,2*depth+.091,1.069,.115)
    course(body.stone,edge,side,-depth,depth,1.069,[[-.143,.029],[-.051,.117],[.021,.117],[.087,.011]])
    for(const end of sides){
      const u=end*(depth-.667)
      raised(trim.stone,warm,side,u,3.836,.009,.834,5.604,.142,.031)
      raised(trim.stone,palace,side,u,4.013,.129,.711,5.206,.042,.016)
    }
    entablature(work,side,depth)
    seatWall(work,line(x+s*seat,mid,x+s*seat,mid-s))
    door(work,line(x,mid+s*depth,x-s,mid+s*depth))
  }
  dome(work,f)
  for(const s of sides){
    body.stone.box(edge,f,s*(half+1.79)/2,top-.023,0,half-1.785,.226,2*depth)
    body.stone.box(edge,f,0,top-.023,s*(depth+1.79)/2,3.588,.226,depth-1.784)
  }
  body.stone.box(palace,f,0,top+.58,0,4.114,.353,4.013)
  body.stone.box(warm,f,0,walk*.5-.031,0,2*seat,walk+.051,seat*2)
  body.stone.box(warm,f,0,walk*.5-.031,0,2*gate+.1,walk+.051,depth*2)
  for(let i=0;i<6;i++)for(let j=0;j<10;j++){
    const w=2*gate/6,h=2*depth/10
    trim.stone.box((i+j)%3===1?0xb9ae9d:0xc2b7a3,f,(i-2.5)*w,walk-.008,(j-4.5)*h,w-.008,.018,h-.008)
  }
  overheadGate(route([x-gate,rear],[x+gate,rear],[x+gate,front],[x-gate,front]),spring+.36)
  roof(work,x)
}

function roof({body,trim}:YardWork,x:number){
  // Concave stone roof. The lower edge flares beyond the coping.
  const height=2.517
  const f=cross(x,mid)
  const at=(s:number,t:number,i:number)=>{
    const a=i/16,flare=(1-a)**2.877
    return f.pos(s*(1.807+(half-1.773)*flare),top+.062+height*a,t*(1.598+(depth-1.555)*flare))
  }
  for(const d of sides)for(const vertical of [false,true]){
    const face=vertical?line(x+half*d,mid,x+half*d,mid+d):line(x,mid-d*depth,x+d,mid-d*depth)

    for(let i=0;i<16;i++){
      const p=(s:number,j:number)=>vertical?at(d,s,j):at(s,d,j)
      body.stone.quad(i===14?warm:edge,p(1,i),p(1,i+1),p(-1,i+1),p(-1,i))
      rod(body.stone,white,p(1,i),p(1,i+1),.124,8)
      for(const s of sides)rod(trim.stone,0xb4a897,p(s*.833,i),p(s*.833,i+1),.023)
    }
    const r=(vertical?half:depth)-(vertical?1.787:1.602)
    const stage=dress(face)
    if(!vertical)stage(x<0?'oldKing':'oldQueen',0,top+3.517,-r+.058,0,.901)
    else stage('shellKey',0,top+3.033,-r+.071,0,.858)
    stage('festoon',0,top+2.318,-r+.038,0,vertical?.792:.883)
  }
  body.stone.box(edge,f,0,top+height+.096,0,3.59,.316,3.194)
  body.stone.box(warm,f,0,top+height+.514,0,3.48,1.138,3.163)
  body.stone.post(warm,pt(x,mid),top+height+.731,top+4.267,1.638,1.091,16)
  body.stone.post(white,pt(x,mid),top+4.248,top+4.461,.704,.602,20)
  body.stone.post(edge,pt(x,mid),top+4.442,top+4.633,.645,.588,20)
  const here=dress(f)
  for(const s of sides)for(const t of sides){
    here(s*t>0?'carvingKing':'carvingQueen',1.415*s,top+2.887,t*1.173,
      t>0?-s*.474:PI+s*.474,1.369)
    for(let i=1;i<12;i+=2){
      const [px,y,pz]=at(s,t,i)
      const size=.146+.018*i
      const leaf=(w:number,h:number):[number,number,number]=>[px+w*size*.75*s,y+h*size,pz+w*size*.65*t]
      const path=[[0,-.076,.55],[.082,.418,.492],[.34,.892,.336],[.89,1.183,.269],
        [1.315,1.037,.21],[1.286,.742,.138],[1.07,.75,.098]]
      for(let j=1;j<path.length;j++){
        const [u,h,r]=path[j-1],[v,k]=path[j]
        rod(trim.stone,white,leaf(u,h),leaf(v,k),size*r,8)
      }
    }
  }
  body.stone.post(edge,pt(x,mid),top+4.555,top+4.994,.549,.414,24)
  body.stone.post(white,pt(x,mid),top+4.956,top+5.046,.428,.534,24)
  here('giltCrown',0,top+5.034,0,0,1.162)
}

export function pavilions(parent:Group){
  for(const s of sides){
    const work={body:new Work('honed'),trim:new Work('honed')}
    const x=centre*s
    pavilion(work,x)
    work.body.finish(parent,'Eigtved pavilion',pt(x,mid),456)
    work.trim.finish(parent,'Pavilion interior and cornices',pt(x,mid),108)
  }
}
