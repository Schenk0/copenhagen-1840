import {random} from '../geometry'
import {paint} from '../materials'

// A made-up operatic coast in three flats. Broad strokes first, then
// narrow reflections and lit edges that survive grazing views.
export function coast(){
  return paint(1024,512,c=>{
    const rand=random(1840)
    const {sin,cos,PI}=Math
    function wash(y:number,b:number,sky:string,ground:string){
      const blend=c.createLinearGradient(0,y,0,b)
      blend.addColorStop(0,sky)
      blend.addColorStop(1,ground)
      c.fillStyle=blend
      c.fillRect(0,y,1024,b-y)
    }
    function shape(colour:string,...vertices:number[]){
      c.fillStyle=colour
      c.beginPath()
      for(let i=0;i<vertices.length;i+=2)c.lineTo(vertices[i],vertices[i+1])
      c.fill()
    }
    function dab(colour:string,x:number,y:number,w:number,h:number,angle=0){
      c.fillStyle=colour
      c.beginPath()
      c.ellipse(x,y,w,h,angle,0,PI*2)
      c.fill()
    }
    wash(0,286,'#51759b','#f5d597')
    for(let i=0;i<49;i++){
      const x=rand()*1024,y=20+rand()*173
      const w=11+rand()*56
      for(let j=0;j<7;j++){
        const a=x+w*rand()*1.7,b=y+rand()*.31*w
        dab('#ffefd460',a,b,w*rand(),.21*w*rand(),-.098)
        dab('#80696320',a,b+4,w*.49,.04*w,-.1)
      }
    }
    const halo=c.createRadialGradient(642,228,14,642,228,213)
    halo.addColorStop(0,'#fffada')
    halo.addColorStop(1,'#ffecad00')
    c.fillStyle=halo
    c.fillRect(390,0,510,290)
    for(let i=0;i<3;i++){
      const h=243+i*16
      const points=[]
      for(let x=0;x<=1032;x+=6){
        const ridge=.044*Math.abs(x-587)+.22*Math.max(0,x-742)
        const y=h+19*sin(.009*x+i)+7*sin(.037*x+i)-ridge+rand()*5
        points.push(x,y)
      }
      shape(['#9e9c92','#777f84','#525e5f'][i],0,303,...points,1034,306)
    }
    // A town, a campanile and the stone arches of a viaduct.
    for(let i=0;i<65;i++){
      const x=198+rand()*277,y=229+.124*(x-173)+rand()*28
      c.fillStyle=i%3?'#ac8662':'#cfac84'
      c.fillRect(x,y,17,35)
      shape('#905a36',x-3,y,x+7,y-7,x+20,y+1)
      c.fillStyle='#594d3e'
      c.fillRect(x+4,y+3,3,7)
    }
    c.fillStyle='#c08754'
    c.fillRect(379,173,23,101)
    c.fillStyle='#82573a'
    c.fillRect(396,175,8,98)
    shape('#713e29',373,175,389,126,409,175)
    for(let i=0;i<3;i++)dab('#514136',383+i*6,186,2,7)
    c.fillStyle='#57483c'
    c.fillRect(249,249,302,51)
    c.fillStyle='#d3ab74'
    c.fillRect(249,245,302,5)
    for(let i=0;i<8;i++){
      const x=268+37*i
      dab('#b39772',x,278,17,25)
      dab('#e5c992',x+2,283,15,28)
    }
    wash(291,512,'#e1ba7d','#314448')
    for(let i=0;i<707;i++){
      const y=291+rand()*221,x=172+rand()*724
      dab(Math.abs(x-642)<46+rand()*43?'#fff5b590':i%3?'#efd39242':'#37434552',x,y,4+rand()*29,.31+rand()*2)
    }
    for(const [x,y,k] of [[596,306,.63],[711,353,1.3],[677,382,.97]]){
      shape('#773e2e',x-24*k,y,x+26*k,y-2,x+18*k,y+4*k,x-14*k,y+6*k)
      shape('#ffedc5',x,y-3,x+1,y-47*k,x-22*k,y-6)
      shape('#d58e51',x+4,y-4,x+4,y-39*k,x+23*k,y-5)
    }
    shape('#635036',0,238,156,194,249,246,308,296,406,315,317,348,433,388,522,436,693,512,0,512)
    shape('#c79458',109,512,296,403,268,345,386,315,313,346,441,396,395,428,291,512)
    shape('#463928',1024,138,876,178,803,248,876,283,767,298,851,312,864,368,679,448,511,512,1024,512)
    function foliage(x:number,y:number,r:number){
      for(let i=0;i<61;i++){
        const a=rand()*PI*2,b=r*rand(),u=x+b*cos(a),v=y+b*sin(a)
        dab('#212922ce',u,v,r*(.09+rand()*.31),r*.17,.169)
        dab(i%3?'#465031ac':'#766228bb',u+r*.07,v-.147*r,.168*r,.103*r,-.36)
        if(i%3===0)dab('#d8a6459b',u+r*.144,v-.196*r,.064*r,.042*r,-.24)
      }
    }
    for(const [x,y,s] of [[39,411,1],[224,341,.61],[157,467,1.18],[934,401,1.22],[873,345,.59]]){
      const b=x+(x>500?-24:24)*s,t=y-307*s
      shape('#231e1a',x-s*21,y,x+22*s,y,b+4,t,b-4,t)
      shape('#704d31',x+3*s,y,x+17*s,y,b+4,t,b,t)
      for(let j=0;j<8;j++){
        const u=b+(rand()-.5)*223*s,v=t+rand()*132*s
        shape('#33281e',b-9*s,t+196*s,b+7*s,t+192*s,u,v)
        foliage(u,v,(36+rand()*49)*s)
      }
    }
    for(let i=0;i<33;i++)foliage(i%2?rand()*199:1024-rand()*260,415+rand()*127,21+rand()*54)
    for(let x=0;x<1024;x+=3){
      c.fillStyle='#ead5ae11'
      c.fillRect(x,0,1,512)
    }
  },19)
}
