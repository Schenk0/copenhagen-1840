import {turn} from '../faelled/site'
import {floor,iron,type Yard} from '../faelled/yard'
import {random,type Frame} from '../geometry'
import {sash,sides,wall} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {beam} from '../timbers'
import {cottage} from './site'

const ochre=0xe6b663,cream=0xe8dfc7,pine=0x5b4636,green=0x36554b
const y=floor(cottage,0,-3.275),sill=y+.932,top=y+2.123,eave=y+2.796,peak=y+5.865
const door=2.496

function shutters({body,trim}:Yard,f:Frame,x:number,paint:number){
  const h=top-sill,mid=sill+.5*h
  for(const s of sides){
    const u=x+s*.834
    raised(body.wood,paint,f,u,mid,.037,.516,h,.049,.01)
    for(const v of [-1,0,1])trim.wood.box(paint,f,u+.166*v,mid,.094,.162,h-.011,.021)
    for(const v of [.203,.972]){
      trim.wood.box(paint,f,u,sill+v,.123,.515,.094,.039)
      trim.iron.box(iron,f,u-s*.073,sill+v,.151,.426,.031,.018)
      trim.iron.box(iron,f,u-s*.282,sill+v,.106,.034,.062,.105)
      for(const d of [-.227,.092])rod(trim.iron,iron,f.pos(u+s*d,sill+v,.162),f.pos(u+s*d,sill+v,.174),.009,5)
    }
  }
}

function side(yard:Yard,f:Frame,half:number,index:number,lights:number[]){
  const {body,trim}=yard
  const plaster=body.get('render')
  const count=Math.ceil(2*half/.816)
  const colours=[0x675e51,0x806f60,0x8c7d6a,0x655f56,0x756356]
  for(let i=0;i<count;i++){
    const x=-half+(i+.5)*2*half/count
    body.stone.box(colours[(i+index)%5],f,x,y+.002,-.053,2*half/count-.008,.615,.192)
  }
  wall(plaster,ochre,f,-half,half,y+.289,sill)
  wall(plaster,ochre,f,-half,half,top,eave)
  let l=-half
  for(const [j,x]of lights.entries()){
    wall(plaster,ochre,f,l,x-.518,sill,top)
    sash(body,trim,f,{x,y:sill,width:1.036,h:top-sill,id:1836+index*5+j,frame:cream})
    l=x+.518
    for(const s of sides)trim.wood.box(cream,f,x+.546*s,(sill+top)/2,.009,.056,top-sill+.132,.042)
    trim.wood.box(cream,f,x,top+.033,.018,1.146,.075,.062)
    if((index!==0||j===0)&&index!==3)shutters(yard,f,x,index===1?0x774832:green)
  }
  wall(plaster,ochre,f,l,half,sill,top)
  body.wood.box(pine,f,0,eave-.056,.029,2*half+.042,.146,.114)
  for(const s of sides)body.wood.box(pine,f,s*(half-.049),y+1.516,.014,.131,2.489,.106)
  if(index===2){
    body.wood.box(green,f,door,y+1.18,.034,1.197,1.951,.144)
    for(const s of sides){
      body.wood.box(cream,f,door+s*.652,y+1.219,.071,.121,2.053,.212)
      for(const h of [.682,1.662])raised(trim.wood,0x416357,f,door+s*.277,y+h,.106,.428,.706,.032,.011)
    }
    for(const h of [.572,1.548])trim.iron.box(iron,f,door+.591,y+h,.127,.046,.169,.052)
    dress(f)('latch',door-.467,y+1.183,.133)
    body.wood.box(cream,f,door,y+2.202,.074,1.406,.113,.211)
    body.stone.box(0x756b60,f,door,y-.018,.291,1.556,.424,.637)
    trim.stone.box(0xa39680,f,door,y+.182,.323,1.553,.05,.606)
    trim.wood.box(cream,f,door,y+2.286,.147,1.537,.076,.226)
  }
  if(index%2===0)return
  const p=f.pos
  plaster.tri(ochre,p(-half,eave,0),p(0,peak,0),p(half,eave,0),[-1.2,20.1],[0,20.945],[1.2,20.1])
  body.wood.box(pine,f,0,eave+.942,.04,1.011,1.194,.098)
  for(let j=0;j<6;j++)trim.wood.box(green,f,(j-2.5)*.148,eave+.937,.102,.142,1.09,.064)
  for(const h of [.502,1.375])trim.iron.box(iron,f,.218,eave+h,.145,.513,.046,.026)
  for(const s of sides){
    beam(body.wood,pine,p(half*s,eave,.046),p(0,peak,.046),.124,.126)
    trim.wood.box(cream,f,s*.472,eave+.936,.116,.071,1.192,.051)
    trim.wood.box(cream,f,0,eave+.941+s*.587,.107,1.041,.083,.176)
  }
}

// A long low wing with red pantiles, a softer kick over the rafters
// and plain boarded verges carried just clear of the gable plaster.
export function house(yard:Yard){
  side(yard,cottage,5.59,0,[-4.153,-1.62,1.361,3.588])
  side(yard,turn(cottage,5.59,-3.275,-Math.PI/2),3.275,1,[-1.274,1.317])
  side(yard,turn(cottage,0,-6.55,Math.PI),5.59,2,[-4.163,-1.763,.681,4.432])
  side(yard,turn(cottage,-5.59,-3.275,Math.PI/2),3.275,3,[-1.214,1.214])
  const {body,trim}=yard,p=cottage.pos,rnd=random(61836)
  const middle=-3.275,edge=5.781,tile=0xa8583c
  for(const s of sides){
    const e=middle+s*3.643,k=middle+s*3.235
    const a=eave-.204
    body.roof.quad(tile,p(-edge,a,e),p(-edge,eave,k),p(edge,eave,k),p(edge,a,e),5.481,.223)
    body.roof.quad(tile,p(-edge,eave,k),p(-edge,peak,middle),p(edge,peak,middle),p(edge,eave,k),5.481,2.167)
    for(const t of sides){
      const x=t*(edge-.012)
      beam(body.wood,pine,p(x,a-.044,e),p(x,eave-.047,k),.089,.154)
      beam(body.wood,pine,p(x,eave-.047,k),p(x,peak-.036,middle),.089,.167)
      beam(trim.wood,cream,p(t*(edge+.031),eave+.004,k),p(t*(edge+.031),peak-.006,middle),.031,.066)
    }
    body.wood.box(pine,cottage,0,a-.063,e,2*edge,.136,.096)
    for(let i=-9;i<=9;i++){
      const x=i*.594
      beam(body.wood,pine,p(x,eave-.083,k),p(x,a-.11,e),.103,.127,.006)
    }
    for(let i=0;i<55;i++){
      const x=(i+.16)*edge*2/55-edge,c=rnd()<.42?0x93492c:0xb06247
      rod(trim.wood,c,p(x,a,e+s*.049),p(x+.113,a+.014,e+s*.05),.033,5)
    }
  }
  rod(body.wood,0xa14e33,p(-edge,peak,middle),p(edge,peak,middle),.116,8)
  const x=-2.816,brick=body.get('red')
  brick.box(0x9a6346,cottage,x,peak+.285,middle,.653,1.557,.557)
  body.wood.box(0x4b4239,cottage,x,peak-.061,middle,.789,.122,.802)
  for(const [h,w]of [[.891,.727],[1.015,.808]])brick.box(0x8e573d,cottage,x,peak+h,middle,w,.131,w-.089)
  body.stone.box(0x6c5a45,cottage,x,peak+1.136,middle,.846,.122,.747)
  body.wood.box(0x261d17,cottage,x,peak+1.205,middle,.404,.022,.368)
}
