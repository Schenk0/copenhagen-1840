import type {District,Visit} from '../district'
import {streetPass,streetSites} from './streetPlan'
import {gatesPass,headstones,ledgers,sumps,yardBlocks} from './yardPlan'
import {clamp,type P} from '../geometry'
import {
  base,box,chapelAt,chapelWidth,eastLine,hospital,infirmary,inner,local,loft,middle,nave,organ,
  outer,pewBanks,pewEnd,pewStart,pierAt,porch,porchDoor,pt,route,row,screen,step,tau,west,westDoor,western,
} from './site'

const circle=([x,n]:P,r:number)=>Array.from({length:16},(_,i)=>pt(x+r*Math.cos(i*tau/16),n+r*Math.sin(i*tau/16)))
const {a,b,south,end,door,width}=hospital
const banks=[-1,1].flatMap(s=>pewBanks.map(({a,b})=>box(pewStart,pewEnd,s*a,s*b)))
const pillars=pierAt.slice(0,5).flatMap((x,i)=>
  (i===4?[-1]:[-1,1]).map(s=>circle([x,s*row],.729)))
const hospitalWalls=[
  box(a,b,end-1.153,end),box(a,0,south-1.458,south+1.01),
  box(a,a+1.211,south,door-width),box(a,a+1.211,door+width,end),
  box(b-1.197,b,south,door-width),box(b-1.197,b,door+width,end),
  box(b,12.417,32.391,41.57),route([a,end],[b,end],[b,46.006],[a,45.142]),
  box(a+1.108,a+1.802,32.409,34.587),box(b-1.602,b-1.103,32.971,40.571),
  box(a+1.012,b-1.116,end-1.631,end-1.078),box(a+1.074,b-1.149,south+.906,south+1.512),
  box(middle-1.162,middle-.161,infirmary[2]-.544,infirmary[2]+.544),
  ...infirmary.slice(1,-1).map(n=>circle([middle,n],.759)),
]

const footprints=[
  box(0,west,-outer,outer),
  box(0,western-westDoor,-outer,-inner),box(western+westDoor,porch-porchDoor,-outer,-inner),
  box(porch+porchDoor,nave,-outer,-inner),
  ...[-1,1].flatMap(s=>[
    box(porch+3.377*s,porch+2.661*s,step,-outer),
    box(porch+porchDoor*s,porch+3.361*s,step,step+.948),
  ]),
  box(0,29.53,inner,outer),box(29.477,nave,4.503,outer),
  box(35.14,46.469,4.514,17.158),circle(chapelAt,chapelWidth),
  box(29.62,nave,-outer,-4.772),
  ...[-1,1].flatMap(s=>[
    box(screen-.116,screen+.137,s*1.059,s*5.18),
    box(screen,screen+1.201,s*1.038,s*1.269),
    box(nave-.951,45.987,s*4.283,s*5.637),
    box(45.779,48.484,s*2.35,s*4.241),
  ]),
  [pt(44.647,-4.398),pt(44.647,4.398),...eastLine.slice(1,-1).map(p=>pt(...p))],
  circle([46.922,0],2.65),
  box(west,2.924,-inner,-6.094),box(27.493,29.812,-inner,-6.083),
  box(west,1.719,4.744,8.802),box(28.846,29.619,6.572,8.972),
  ...[25.331,2.619,5.387].map(x=>box(x-.176,x+.176,-inner,-9.173)),
  ...[-1,1].flatMap(s=>[
    circle([6.157,s*2.791],.177),
    ...pierAt.slice(0,s<0?5:3).map(x=>box(x-.594,x+.594,outer*s,(outer+.801)*s)),
  ]),
  ...pillars,...banks,...hospitalWalls,...yardBlocks,
  ...ledgers.map(([x,n,w,l])=>box(x-l*.5,x+l*.5,n-w*.5,n+w*.5)),
  ...headstones.map(([x,n,w])=>box(x-.334,x+1.50,n-w*.5-.087,n+w*.5+.087)),
  ...sumps.map(p=>circle(p,.579)),
]
const name='Helliggeistes Kirke'
function visit(name:string,p:P,look:P,pitch:number,detail:string):Visit{
  const pos=pt(...p),target=pt(...look)
  return {name,pos,angle:Math.atan2(target[0]-pos[0],pos[1]-target[1]),pitch,detail}
}
const clampStep=(rise:number,length:number)=>base*clamp(rise/length,0,1)
function level(p:P){
  const [x,n]=local(p)
  if(x>=0&&(x<nave||x<45.732&&Math.abs(n)<4.378)&&n> -outer&&n<=outer)return base+clamp((x-screen+.947)/.79,0,1)*.477
  if(n<=-outer){
    if(n> -outer-1.352&&Math.abs(x-western)<1.623)return clampStep(n+outer+1.17,.944)
    if(n>step-1.132&&Math.abs(x-porch)<3.172)return clampStep(n-step+1.13,.907)
  }
  if(n>south&&n<end){
    if(x>a&&x<b)return base
    if(Math.abs(n-door)<1.613){
      if(x>a-1.266&&x<a)return clampStep(x-a+1.147,.937)
      if(x<b+1.211&&x>=b)return clampStep(b+1.103-x,.925)
    }
  }
}

function blocked(p:P,y:number){
  const [x,n]=local(p)
  if(x<0||x>nave||n<step-1||n>outer+.211)return
  if(n< -inner&&Math.abs(x-porch)<3.497&&y>3.013)return true
  if(y>loft-.523&&(x<organ||Math.abs(n)>5.527&&n>=-inner&&x<29.477))return true
  if(y>base+1.247&&x>=pewStart-.25&&x<=pewEnd+.25&&pewBanks.some(({a,b})=>Math.abs(n)>a-.264&&Math.abs(n)<b+.234))return false
}
const start=pt(21.169,.007)
export const spirit:District={
  sites:[{name,x:start[0],z:start[1],omit:['Frimands:11'],footprints},...streetSites],
  visits:[
    visit(name,[8.138,-21.416],[26.313,-12.751],-.208,
      'After the 1728 fire J. C. Krieger rebuilt the three aisles to the same height. Enter through either doorway facing Amagertorv. The tower still has its low copper cap.'),
    visit('Helliggeistes Kirke · Kirkeskibet',[11.752,.027],[47.872,.037],-.147,
      'The marble altar and carved pulpit came from the chapel of the old Copenhagen Castle. Pass through the brass gates towards Hendrik Krock’s Ascension.'),
    visit('Helliggeistes Kirke · Kapellet',[-.463,19.147],[-.377,38.731],-.137,
      'The former hospital ward has served as a burial chapel since 1651. Four brick piers conceal medieval granite columns. Return to the side doors to reach either yard.'),
    visit('Lærredsboderne',[73.937,-20.347],[67.131,-15.261],-.352,
      'Linen and other dry goods trade from the churchyard wall on Lille Helliggeiststræde. Seven booths carry letters and twenty carry numbers. Step through the gate between them.'),
    visit('Gamle Amagertorv',[70.895,-58.979],[60.467,-52.114],-.216,
      'Goldsmith Winther and cloth dealer C. A. Møller share No. 9. Look for the hanging book next door at No. 10, where A. T. Speer sells books and Fr. L. Munch deals in silk and cloth.'),
  ],
  passages:[
    ...gatesPass.map(a=>route(...a)),
    ...streetPass,
    route([western,-32.633],[western,-10.761],[western,0],[12.723,0],[27.174,0],[34.43,0],[42.821,0]),
    route([porch,-44.293],[porch,-10.47],[porch,0],[porch,6.557]),
    route([-9.744,door],[.17,door],[15.651,door],[50.171,door]),
    route([-.339,14.683],[-.339,door],[-.339,38.475],[4.554,38.475],[4.554,door],[4.554,14.123]),
    route([-7.824,-11.006],[-7.331,25.172]),
    route([54.317,22.764],[55.218,-16.619],[42.674,-20.202],[24.147,-20.393],[3.89,-19.783]),
  ],
  level,blocked,
}
export {spiritLimes} from './yardPlan'
