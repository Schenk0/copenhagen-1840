import {type Batch,type Frame,type P} from '../geometry'
import {sides,type Work} from '../mason'
import {raised,rod} from '../moulding'
import {gold,ledge,lightStone,outline,sandstone,sphere,tongue,turnings} from './carving'
import {tau} from './site'

// An oval of shallow concentric steps keeps the relief close to the
// masonry even on the large crown which projects from the curved shaft.
function boss(b:Batch,c:number,f:Frame,x:number,h:number,n:number,w:number,y:number,depth:number,steps=20){
  const at=(i:number,r:number,d:number)=>f.pos(x+w*r*Math.cos(i*tau/steps),h+y*r*Math.sin(i*tau/steps),n+depth*d)
  for(let i=0;i<steps;i++){
    b.quad(c,at(i,1,0),at(i,1,.62),at(i+1,1,.62),at(i+1,1,0))
    b.quad(c,at(i,1,.62),at(i,.84,1),at(i+1,.84,1),at(i+1,1,.62))
    b.tri(c,at(i,.84,1),at(i+1,.84,1),f.pos(x,h,n+depth))
  }
}

export function crown(b:Work,f:Frame,x:number,y:number,n:number,w:number,painted=false){
  const c=painted?gold:0xbbaa8f
  const base=painted?0x9d2518:0x867663
  const trim=painted?b.iron:b.stone
  const face=painted?b.get('chips'):b.stone
  const height=painted?.54:.49
  const at=(u:number,h:number,z=0)=>f.pos(x+u*w,y+h*w,n+(z+.036-u*u*.159)*w)
  const row=(t:number,u:number)=>{
    const l=.339+t*(.234-.127*t)
    const h=t*height+(.039-.054*t)*Math.cos(2.89*u)
    return at(u*l,h,.019)
  }
  for(let i=0;i<16;i++){
    const u=i/8-1,v=(i+1)/8-1
    for(const t of [0,.5])face.quad(base,row(t,u),row(t+.5,u),row(t+.5,v),row(t,v))
    for(const t of [.09,.21,.97])rod(trim,c,row(t,u),row(t,v),w*(t===.09?.023:.015),5)
  }
  boss(face,base,f,x,y+.017*w,n-.024*w,.348*w,.068*w,.037*w)
  for(let j=-2;j<=2;j++){
    const u=.211*j
    const h=.271-.016*Math.abs(j)
    const q=(p:number,t:number)=>at(u+p+u*.44*(t-.073),h+t,.028)
    const top=Math.max(.086,.144-.028*Math.abs(j))
    rod(trim,c,q(0,-.133),q(0,top),.021*w,5)
    for(const s of sides){
      rod(trim,c,q(0,-.082),q(s*.071,.011),.017*w,5)
      rod(trim,c,q(s*.071,.011),q(s*.051,.048),.016*w,5)
      rod(trim,c,q(s*.051,.048),q(0,.009),.013*w,5)
      trim.tri(c,q(0,top+.036),q(0,-.028),q(s*.036,top*.492))
    }
    sphere(trim,c,f,x+u*w,y+(h-.087)*w,n+.052*w,.027*w,6)
  }
  rod(trim,c,at(0,height-.032,.02),at(0,height+.094,.02),.017*w)
  rod(trim,c,at(-.048,height+.056,.02),at(.048,height+.056,.02),.014*w)
  sphere(trim,c,f,x,y+height*w,n+.061*w,.039*w,6)
}

function face(b:Batch,f:Frame,x:number,h:number,n:number,scale:number){
  const s=scale
  const at=(u:number,y:number,z:number)=>f.pos(x+u*s,h+y*s,n+z*s)
  const round=(c:number,u:number,y:number,z:number,r:number,v:number)=>
    sphere(b,c,f,x+u*s,h+y*s,n+z*s,r*s,6,v*s)
  round(ledge,0,0,.026,.148,.176)
  round(sandstone,0,-.029,.089,.111,.144)
  for(const d of sides){
    rod(b,lightStone,at(.013*d,.02,.181),at(.087*d,.018,.162),.015*s,5)
    rod(b,0x645744,at(.028*d,.002,.186),at(.075*d,-.002,.166),.012*s,5)
    round(0xcfbfa1,.068*d,-.047,.157,.029,.031)
    round(0xb19c7e,.108*d,-.031,.066,.032,.049)
    for(let i=0;i<5;i++){
      const a=i*.566
      round(i%2?ledge:sandstone,d*.125*Math.sin(a),.024+.134*Math.cos(a),.099,.044,.038)
    }
  }
  rod(b,lightStone,at(0,.022,.183),at(0,-.063,.207),.019*s,5)
  rod(b,0x886d55,at(-.036,-.087,.165),at(.037,-.087,.165),.009*s,5)
}

function pendant(b:Batch,f:Frame,x:number){
  face(b,f,x,1.951,.311,.925)
  for(const s of sides){
    const points:P[]=[[.134,1.937],[.11,1.811],[.004,1.736],[.073,1.647],[.062,1.541],[.118,1.467],[.043,1.413],[.118,1.364],[.063,1.271],[.102,1.184],[.034,1.056]]
    tongue(b,sandstone,f,x,0,.409,points.map(([u,h])=>[s*u,h]),.031)
    for(const y of [1.357,1.482,1.612])sphere(b,lightStone,f,x+s*.075,y,.428,.035,6,.053)
  }
  raised(b,ledge,f,x,1.24,.184,.307,.881,.213,.043)
  tongue(b,lightStone,f,x,1.198,.452,[[-.156,.009],[0,-.059],[.156,.009]],.026)
  tongue(b,sandstone,f,x,.883,.428,[[-.133,0],[0,-.029],[.133,0]],.039)
}

function laurel(b:Work,f:Frame,x:number){
  const y=4.801
  const stone=b.stone
  boss(stone,0x94806a,f,x,y,.041,.244,.268,.108)
  outline(stone,lightStone,f,x,y,.149,.227,.249,.022)
  for(const s of sides){
    for(let k=0;k<8;k++){
      const a=-.2+k*.319
      const leaf=(w:number,t:number,n:number)=>f.pos(x+s*(.218+w)*Math.sin(a+t),y-(.264+w)*Math.cos(a+t),n)
      rod(stone,sandstone,leaf(0,0,.166),leaf(0,.333,.167),.013)
      const u=leaf(.061,.144,.202)
      stone.tri(ledge,leaf(0,0,.163),leaf(.088,.293,.177),u)
      stone.tri(lightStone,leaf(0,0,.163),u,leaf(.023,.321,.143))
      stone.tri(sandstone,leaf(.088,.293,.177),leaf(.023,.321,.143),u)
    }
    tongue(stone,ledge,f,x,y-.247,.199,[[0,0],[s*.077,-.064],[s*.217,-.068],[s*.251,-.022]],.027)
  }
  // Christian V and Charlotte Amalie, each crowned over their own wreath.
  const pen=(lines:P[])=>tongue(stone,lightStone,f,x,y,.172,lines.map(([u,v])=>[-u,v]),.018)
  pen([[.111,.087],[.114,.161],[.013,.184],[-.081,.149],[-.133,.043],[-.119,-.081],[-.049,-.149],[.047,-.173],[.132,-.104],[.092,-.069]])
  if(x>0)pen([[-.104,.116],[-.038,.163],[.067,-.155],[.146,.151]])
  else{
    pen([[-.071,-.142],[.052,.167],[.088,.219],[.121,-.132],[.169,-.083]])
    pen([[-.074,-.005],[.138,.022]])
  }
  crown(b,f,x,y+.256,.172,.475)
  turnings(stone,lightStone,f,x,.135,[[3.988,.099],[4.042,.052],[4.188,.056],[4.317,.119],[4.349,.133],[4.372,.113],[4.406,.067],[4.446,0]],10)
}

export function sculpture(b:Work,f:Frame){
  const stone=b.stone,y=4.168
  boss(stone,0x907c62,f,0,y,.178,.336,.365,.202)
  outline(stone,ledge,f,0,y,.366,.321,.373,.049)
  outline(stone,sandstone,f,0,y,.395,.273,.324,.028)
  for(const s of sides){
    pendant(stone,f,s*1.666)
    laurel(b,f,-s*1.134)
    face(stone,f,s*.654,4.418,.254,.92)
    const curl=(u:number,h:number,r:number,start:number,d:number,thickness:number)=>{
      const at=(t:number)=>f.pos(s*(u+Math.cos(start+t*d)*r*(1-.116*t)),h+Math.sin(start+t*d)*r*(1-.116*t),.339+.038*t*.119)
      for(let j=0;j<13;j++)rod(stone,sandstone,at(j*.492),at((j+1)*.492),thickness*(1-j*.044),6)
    }
    curl(.544,3.664,.143,1.611,-1,.052)
    curl(.344,4.437,.162,.883,-1,.046)
    curl(.33,3.91,.121,-1.621,-1,.04)
    const vine=(path:P[],size:number)=>tongue(stone,lightStone,f,0,0,.344,path.map(([u,h])=>[u*s,h]),size)
    vine([[.038,4.559],[.312,4.603],[.481,4.508],[.555,4.292],[.66,4.128],[.777,4.262]],.057)
    vine([[.126,3.811],[.317,3.786],[.541,3.728],[.742,3.646]],.043)
    vine([[.58,4.18],[.47,4.063],[.527,3.921],[.437,3.827]],.044)
    for(let j=0;j<8;j++){
      const a=j*Math.PI/16,d=(j+1)*Math.PI/16
      const p=(u:number,h:number,n:number)=>f.pos(s*(1.015+.489*Math.sin(u)),3.45+(.588+h)*Math.cos(u),n)
      stone.quad(sandstone,p(a,0,.127),p(a,0,.468),p(d,0,.468),p(d,0,.127))
      stone.quad(ledge,p(a,0,.469),p(a,-.08,.469),p(d,-.08,.469),p(d,0,.469))
      rod(stone,lightStone,p(a,-.014,.476),p(d,-.014,.476),.033)
    }
    sphere(stone,ledge,f,1.008*s,3.942,.427,.117,7)
    sphere(stone,lightStone,f,1.008*s,3.942,.521,.049,7)
  }
  face(stone,f,0,3.592,.436,1.13)
  crown(b,f,0,4.608,.323,.711)
  // The royal couple's intertwined initials, cut as one sandstone relief.
  const pen=(line:P[])=>tongue(stone,lightStone,f,0,y,.407,line.map(([u,v])=>[-u,v]),.023)
  pen([[-.169,.101],[-.135,.199],[-.022,.222],[.093,.174],[.139,.189]])
  pen([[.007,.205],[-.087,-.167],[-.135,-.211],[-.168,-.158]])
  pen([[-.114,.02],[-.058,.064],[.029,.038],[.057,.069]])
  pen([[-.117,.089],[-.048,.153],[.018,.123],[.01,.066],[-.056,.032],[.019,-.017],[.007,-.103],[-.068,-.144],[-.101,-.112]])
  pen([[.19,.084],[.137,.128],[.062,.081],[.087,.019],[.153,-.044],[.137,-.143],[.046,-.186],[.002,-.139]])
}
