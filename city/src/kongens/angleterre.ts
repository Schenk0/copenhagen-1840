import type * as T from 'three'
import {along,dist} from '../geometry'
import {arch,archFace,plankDoor,shifted,sides,Work} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {Lettering} from '../nyhavn/lettering'
import {rectangle} from '../placement'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {prop} from '../world'
import {hotel as f,palais,span} from './rank'

const cream=0xded1b7,plaster=0xe6dcc6,oil=0x394138,iron=0x403931
const mid=span/2,bay=span/17

// The two returns of the balcony sit on stone consoles. The rail
// crosses the lower part of the central French window.
function balcony({body,trim}:YardWork){
  const length=3.022,h=5.927
  raised(body.stone,0xbda991,f,mid,h,.057,length+.254,.237,1.259,.054)
  for(const s of sides){
    const u=mid+s*(length*.5-.148)
    for(const [y,n] of [[5.172,.457],[5.373,.709],[5.58,.963],[5.734,1.155]]){
      raised(body.stone,cream,f,u,y,.036,.331,.225,n,.046)
    }
    const x=mid+length*.5*s
    for(const y of [6.127,6.968])trim.iron.box(iron,f,x,y,.681,.064,.045,1.143)
    for(let i=0;i<8;i++)trim.iron.box(iron,f,x,6.492,.145+i*.155,.031,1.071,.031)
  }
  for(const y of [6.127,6.968])trim.iron.box(iron,f,mid,y,1.23,length,.054,.072)
  for(let i=0;i<20;i++){
    const u=mid+(i-9.5)*.151
    trim.iron.box(iron,f,u,6.547,1.23,.024,.794,.029)
    if(i%2===0)for(const s of sides)rod(trim.iron,iron,f.pos(u,6.148,1.23),f.pos(u+.151*s,6.894,1.23),.009)
  }
}

// The low garden gate shows up between the tall fronts to the right of
// the hotel. Only its street face and closed leaves are reconstructed.
function gardenGate({body,trim}:YardWork){
  const u=-2.374
  raised(body.stone,cream,f,u,2.935,.07,4.708,5.917,.293,.051)
  plankDoor(trim,shifted(f,0,.38),u,3.407,.031,3.873,oil)
  const head=archFace(f,u,3.936,1.676,1.304)
  for(let i=0;i<30;i++){
    const a=i*Math.PI/30,b=(i+1)*Math.PI/30
    body.wood.tri(0x282820,f.pos(u,3.921,.421),head(a,.033,.421),head(b,.033,.421))
    if(i%3===0)rod(trim.iron,0x927552,f.pos(u,3.923,.448),head(a,0,.448),.026)
  }
  arch(body.stone,0xb8a789,head,0,.326,.34,.285,13)
  for(const s of sides){
    for(let i=0;i<8;i++)raised(body.stone,0xc0ad94,f,u+s*1.927,.246+i*.493,.338,.514,.492,.232,.021)
    raised(body.stone,cream,f,u+s*1.927,3.931,.325,.758,.218,.377,.036)
  }
  dress(f)('festoon',u,5.759,.473,0,.971)
  course(body.stone,plaster,f,u-2.418,u+2.418,5.924,[[-.182,.297],[-.086,.526],[.03,.638],[.091,.638],[.116,.038]])
  prop(rectangle(f,u,.293,4.709,.641))
}

// S. H. Petersen's 1832 engraving predates both the fire and the
// nineteenth-century replacement hotel. Six, five and six bays.
export function buildAngleterre(parent:T.Group){
  const body=new Work('honed'),trim=new Work('honed')
  const work={body,trim},sign=new Lettering(work)
  const front:Exterior={family:'render',colour:plaster,sash:0xf5ebd6,wood:oil,cap:cream,
    cellar:true,bays:17,door:[8],rows:[[2.14,4.771],[6.291,9.006],[11.043,13.153]]}
  buildWing(work,palais,{front,back:{...front,bays:16,door:[3,11],colour:0xb8aa8e},
    end:{...front,bays:3,door:[2]},roof:{high:14.263,rise:6.714,tile:0x805a46,
      stacks:[.083,.371,.623,.913],dormers:[3.5,6,8.5,11,13.5].map(i=>i*bay)}},1827)
  const [,b,c]=palais.p,flank=along(b,c),width=dist(b,c)
  // Two limestone bands wrap the narrow end towards Østergade.
  for(const [face,w] of [[f,span],[flank,width]] as const){
    for(const y of [5.676,10.664])course(body.stone,cream,face,-.088,w+.097,y,
      [[-.157,-.016],[-.121,.122],[-.072,.125],[-.032,.231],[.024,.238],[.063,.192],[.098,-.012]])
    for(let i=0;i<Math.floor(w/.362);i++)trim.stone.box(cream,face,.183+i*.362,13.904,.092,.146,.147,.179)
  }
  for(const s of sides){
    for(const x of [mid+s*2.507*bay,mid+s*(mid-.593)]){
      for(let j=0;j<11;j++)raised(body.stone,cream,f,x,2.066+j*.332,.008,.647,.319,.136,.021)
      raised(body.stone,cream,f,x,9.619,.009,.492,7.757,.134,.022)
    }
    const u=mid+1.106*s
    raised(body.stone,0xc5b39a,f,u,2.478,.023,.34,4.867,.319,.047)
    for(const h of [.466,4.76])raised(body.stone,cream,f,u,h,.017,.464,.258,.405,.036)
    const lamp=mid+1.698*s
    rod(trim.iron,iron,f.pos(lamp,3.277,0),f.pos(lamp,3.376,.891),.047)
    rod(trim.iron,iron,f.pos(lamp,2.613,0),f.pos(lamp,3.36,.641),.032)
    dress(f)('lantern',lamp,2.789,.786,0,1.179)
    for(const i of [1,2,3,4,5,6,7,8]){
      const x=mid+s*i*bay
      raised(body.stone,cream,f,x,4.983,.001,1.778,.195,.179,.033)
      raised(body.stone,0xc8b499,f,x,5.038,.017,.241,.413,.225,.026)
    }
    // Panel doors, upper glazing and a fan of fine bars in the transom.
    for(const y of [1.124,2.446])raised(trim.wood,oil,f,mid+.384*s,y,.102,.592,1.044,.044,.032)
  }
  raised(body.wood,0x363932,f,mid,3.951,.106,1.525,1.377,.054,.037)
  for(let i=-2;i<=2;i++)trim.wood.box(cream,f,mid+i*.259,3.937,.193,.038,1.374,.046)
  trim.wood.box(cream,f,mid,3.881,.194,1.51,.049,.043)
  prop(rectangle(f,mid,.357,2.514,.783))
  balcony(work)
  const centre=5*bay
  raised(body.stone,cream,f,mid,9.947,.11,centre,.966,.145,.041)
  sign.letters('HOTEL D’ANGLETERRE',f,mid,9.947,.271,centre-.276,1.134,0x6a4930)
  sign.board('CAFÉ KNIRSCH',flank,width*5/6,5.193,2.517,.514,true)
  sign.finish()
  gardenGate(work)
  const focus=f.point(mid,-4)
  body.finish(parent,'Hôtel d’Angleterre',focus,424)
  trim.finish(parent,'Hôtel d’Angleterre · altan og haveport',focus,142)
}
