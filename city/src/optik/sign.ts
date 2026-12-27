import {along,type Batch,type P} from '../geometry'
import {lettering} from '../latin/inscriptions'
import {sides,type Work} from '../mason'
import {raised,rod} from '../moulding'
import {sphere} from '../trinity/carving'
import {axis,bay,common,point,width} from './plan'
import {blue,brass,ivory} from './street'

const gold=0xffdb82,iron=0x392e24
// Flat gilt strokes for the narrow fascia. Coordinates run down the
// cap height. Fine horizontals and short feet survive at street scale.
const strokes:Record<string,string[]>={
  A:['094099','2676'],C:['82703012040618396988','8083'],
  D:['1019','1060819396886919'],
  E:['828010198987','1555','5456'],H:['1019','8089','1484'],I:['4049'],
  K:['1019','8015','3489'],M:['0900459099'],N:['09008980'],P:['19106081836414'],
  R:['19106081836414','4489'],S:['827020011324658788692908','8082','0709'],
  T:['02009092','4049'],X:['0089','8009'],'.':['4849'],
  '&':['997834232130506162531506081949688594','6494'],
  4:['79700696','5999'],6:['805021131739698785643415']
}
function gilt(b:Batch,x:number,text:string,height:number,y=3.396,n=.135){
  const step=(ch:string)=>ch==='I'||ch==='.'?6:ch===' '?5:12
  const k=height/9
  let pen=x+Array.from(text).reduce((s,c)=>s+step(c),0)*k*.5
  for(const ch of text){
    pen-=step(ch)*k*.5
    const p=(u:number,v:number)=>axis.pos(pen+(4.5-u)*k,y+(4.5-v)*k,n)
    const stroke=(x:number,y:number,u:number,v:number,t:number)=>{
      const h=t/Math.hypot(u-x,v-y),a=(v-y)*h,c=(x-u)*h
      b.quad(gold,p(x+a,y+c),p(x-a,y-c),p(u-a,v-c),p(u+a,v+c))
    }
    for(const path of strokes[ch]??[]){
      for(let j=2;j<path.length;j+=2){
        const x=+path[j-2],y=+path[j-1],u=+path[j],v=+path[j+1]
        stroke(x,y,u,v,Math.abs(y-v)>Math.abs(x-u)?.706:.403)
      }
      if('ADHIKMNPRTX'.includes(ch))for(const i of [0,path.length-2]){
        const x=+path[i],y=+path[i+1]
        if(!y||y===9)stroke(x-1.566,y,x+1.566,y,.36)
      }
    }
    pen-=step(ch)*k*.5
  }
}

function spectacles(work:Work){
  const {iron:b}=work,x=bay*4
  const f=along(point(x,0),point(x,-1)),p=f.pos
  const centre=.946,y=3.045
  b.box(iron,axis,x,4.132,.04,.113,.476,.089)
  rod(b,iron,p(0,3.958,0),p(1.69,3.958,0),.026,7)
  rod(b,iron,p(0,4.288,0),p(1.432,3.956,0),.019,6)
  sphere(b,brass,f,1.675,3.958,0,.062)
  for(const s of sides){
    const u=centre+s*.333
    rod(b,iron,p(u,3.964,0),p(u,y+.238,0),.011,5)
    b.box(brass,f,u,y+.264,0,.059,.089,.059)
    b.box(brass,f,u+s*.284,y+.042,0,.127,.067,.067)
    const circle=(a:number,r:number)=>p(u+Math.cos(a)*r,y+Math.sin(a)*r,0)
    const uv=(a:number):P=>[.5+.493*Math.cos(a),.5+.493*Math.sin(a)]
    for(let i=0;i<24;i++){
      const a=i*Math.PI/12,e=(i+1)*Math.PI/12
      rod(b,gold,circle(a,.249),circle(e,.249),.024,6)
      work.get('crownGlass').tri(0x87cdc9,p(u,y,0),circle(a,.239),circle(e,.239),[.5,.5],uv(a),uv(e))
    }
    for(const a of [.066,.107])
      rod(b,ivory,p(u+a-.14,y+.175,0),p(u+a-.225,y+.042,0),.007,4)
  }
  for(let i=0;i<8;i++){
    const at=(j:number)=>p(centre+.096*Math.cos(j*Math.PI/8),y+.061+.086*Math.sin(j*Math.PI/8),0)
    rod(b,gold,at(i),at(i+1),.019,6)
  }
}

export function signs(work:Work){
  const {wood,iron}=work,x=width*.5
  raised(wood,blue,axis,x,3.396,.01,10.103,.484,.114,.021)
  for(const s of sides){
    iron.box(brass,axis,x,3.396+s*.19,.129,9.999,.019,.012)
    for(const u of [2.751,4.962])iron.box(brass,axis,x+s*u,3.396,.129,.015,.382,.012)
  }
  gilt(iron,x,'CHR. SMIDT & P. HANSEN',.211)
  gilt(iron,x+3.849,'KIKKERTER',.154)
  gilt(iron,x-3.849,'SEXTANTER',.154)
  lettering(iron,ivory,axis,2.526,1.927,.06,'L. PETERSEN',.062,.735)
  lettering(iron,gold,axis,2.526,1.785,.06,'SKOMAGER',.076,.671)
  raised(wood,blue,axis,common.x,common.top+.051,.183,.359,.218,.045,.009)
  gilt(iron,common.x,'46',.126,common.top+.051,.239)
  spectacles(work)
}
