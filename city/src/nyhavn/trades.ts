import type {Frame} from '../geometry'
import {cream,gilding} from '../holmen/stonework'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import type {Lettering} from './lettering'

// A little sugar worker above the vault holds up a loaf and its mould.
export function sugarBaker({body,trim}:YardWork,f:Frame,x:number,y:number){
  const c=0xd9bf84,tone=0xb99b5e
  const p=(u:number,h:number,n:number)=>f.pos(x+u,y+h,.359+n)
  raised(body.stone,tone,f,x,y-.107,.143,.353,.317,.196,.035)
  for(const [h,w,n] of [[-.037,.422,.442],[.011,.527,.591],[.058,.583,.624]]){
    body.stone.box(cream,f,x,y+h,n*.5,w,.059,n)
  }
  for(const s of sides){
    const u=s*.063
    rod(body.stone,c,p(u,.119,0),p(.85*u,.451,-.01),.059,8)
    sphere(trim.stone,tone,f,x+u,y+.119,.405,.071,7,.037)
    rod(body.stone,c,p(1.803*u,.649,0),p(2.574*u,.493,0),.049,7)
    rod(body.stone,c,p(2.574*u,.493,0),p(3.229*u,.526,.154),.044,7)
    sphere(trim.stone,c,f,x+3.229*u,y+.529,.518,.043,7,.05)
    const v=x+u*3.431,b=s>0?gilding:tone
    turnings(body.stone,b,f,v,.537,[
      [y+.567,.096],[y+.581,.097],[y+.823,.025],[y+.838,.017],[y+.838,0]
    ],10)
    if(s>0)turnings(trim.stone,b,f,v,.537,[[y+.567,.083],[y+.581,.081],[y+.659,.057]],10)
  }
  turnings(body.stone,c,f,x,.359,[
    [y+.29,.133],[y+.44,.117],[y+.581,.104],[y+.635,.132],[y+.679,.104],[y+.709,.043]
  ],10)
  sphere(body.stone,c,f,x,y+.765,.379,.076,9,.096)
  sphere(trim.stone,tone,f,x,y+.803,.344,.088)
  sphere(trim.stone,cream,f,x,y+.839,.371,.086,9,.062)
  sphere(trim.stone,c,f,x,y+.757,.448,.019,7,.028)
  for(const s of sides)rod(trim.stone,cream,p(s*.04,.675,.084),p(0,.691,.111),.023)
}

// The blue panel over no. 8 preserves its cadastral number.
export function elephant({body,trim}:YardWork,letters:Lettering,f:Frame,x:number,y:number){
  const stone=0xe6c78a,field=0x304462
  raised(body.stone,0x44332a,f,x,y,.177,1.411,.671,.113,.024)
  raised(body.stone,field,f,x,y,.249,1.314,.566,.049,.015)
  const p=(u:number,v:number)=>f.pos(x+u,y+v,.309)
  const mark=(a:number,b:number,c:number,d:number,r=.014)=>rod(trim.stone,stone,p(a,b),p(c,d),r)
  for(let i=0;i<6;i++)sphere(trim.stone,stone,f,x-.12+i*.069,y-.058,.302,.084,7,.103)
  for(const s of sides){
    const a=s*.137
    mark(a,-.059,a+.051,-.211,.031)
    mark(a+.067,-.062,a+.151,-.228,.029)
  }
  sphere(trim.stone,stone,f,x-.209,y-.029,.311,.097,8,.121)
  mark(-.261,-.066,-.357,-.105,.036)
  mark(-.357,-.105,-.475,-.058,.031)
  mark(-.475,-.058,-.453,.047,.027)
  mark(.217,-.058,.346,-.147,.018)
  mark(-.211,-.074,-.312,-.157)
  trim.stone.box(0x513a32,f,x+.046,y+.019,.404,.169,.101,.038)
  trim.stone.box(0x513a32,f,x+.029,y-.034,.404,.056,.222,.038)
  letters.letters('8',f,x+.039,y+.172,.411,.182,.176,cream)
  letters.letters('J T                         C S',f,x,y-.209,.413,1.073,.089,stone)
}
