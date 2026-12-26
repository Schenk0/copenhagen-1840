import {along,frame,type P} from '../geometry'
import {house,rectangle} from '../holmen/yard/plan'
import {pt as park} from '../rosenborg/site'
import {local as garden} from '../rosenborg/walks'

// Register Schlegel's long frontage to the two Gothersgade corners.
// x increases from the parade towards the fourteen small shops.
// Positive v faces the garden. All measurements here are in metres.
const street=along(park(-80.35,-242.86),park(361.48,-122.55))
export const axis=frame(street.point(120.327,0),street.dx,street.dz)
export const pt=axis.point
export const loc=([x,z]:P):P=>[(x-axis.x)*axis.dx+(z-axis.z)*axis.dz,(x-axis.x)*axis.dz-(z-axis.z)*axis.dx]
export const path=(...p:P[])=>p.map(a=>pt(...a))
export const plot=(l:number,r:number,a:number,b:number)=>rectangle(axis,l,r,a,b)
export const at=(u:number,v:number,x:number,n:number)=>along(pt(u,v),pt(x,n))
export const signs=[-1,1]
export const row=(l:number,r:number,d:number,v=0)=>house(pt(l,v+d),pt(r,v+d),d)
export const hall=row(46.256,182.256,14.019,.194)
export const store=row(287.223,328.815,10.226,.112)

// The photographs of the late buildings suggest a simple street side.
// The garden front of the salon is taken from the 1833 engraving.
export const lab=row(205.583,216.047,9.653)
export const wing=row(195.781,205.583,7.263,.153)
export const rooms=row(260.559,274.412,9.177)
export const surgery=row(274.412,282.311,19.188)
export const annexe=row(268.841,274.412,5.547,13.641)
export const left=216.047,right=254.047,outer=260.559
export const depth=9.013,entry=9.649,door=257.303,pass=4.356
export const rise=4.721,base=.049
export const bay=(right-left)/16,light=(i:number)=>left+bay*(i+.5)
export const opens=[light(1),light(14)]
export const benches=[[224.737,14.421],[234.739,14.421],[244.742,14.421]]
export const tea=[[226.301,2.053],[233.152,2.053],[242.703,2.053],[248.027,6.956]]
export const screen=plot(217.961,218.643,1.486,7.612)

export const broendFloor=path([44.295,-1],[330.031,-1],[330.031,11.311],
  [284.395,11.311],[284.395,20.023],[267.991,20.023],[267.991,10.106],[259.648,10.106],
  [259.648,11.597],[223.963,11.597],[223.963,10.141],[193.874,10.141],[193.874,2.686],
  [183.961,2.686],[183.961,15.175],[44.295,15.175]).map(garden)


export const drillStart=46.256,drillEnd=182.256
export const low=.194,high=14.213,bent=(i:number)=>drillStart+(i+.5)*4
export const drillBays=[6,15,24,32]
export const drillHeight=6.063
export const pumpBay=308.019
export const roses=[221.88,238.317,244.476,252.861]

export const morning=path([195.543,23.364],[198.635,28.817],[216.899,30.058],[236.054,30.204],
  [258.176,30.738],[265.927,27.56],[264.312,23.281],[254.703,18.181],[239.027,17.886],
  [222.247,17.863],[204.021,19.667])

export function broendWalk(g:CanvasRenderingContext2D){
  g.save()
  const [x,y]=garden(pt(0,0)),[a,b]=garden(pt(1,0))
  g.transform(a-x,b-y,y-b,a-x,x,y)
  g.strokeStyle='#ed0000'
  g.lineJoin=g.lineCap='round'
  g.lineWidth=4.289
  g.stroke(new Path2D('M189.6 2.4 L189.6 16 Q190 28 198.6 28.8 C216 31 246 29 258 30.7 Q277 27 255 18 Q210 16 195 23 L189.6 24 M257.3 10 L257.3 18.5 M284 10.8 L284 23'))
  g.lineWidth=3.383
  g.stroke(new Path2D('M219.6 10 L219.6 18 M250.5 10 L250.5 18 M220 14.5 L252 14.5 M189 7.2 L184.5 7.2 M44 7.2 L40 7.2 L40 16'))
  g.lineWidth=2.632
  for(const i of drillBays){
    g.beginPath()
    g.moveTo(bent(i),15)
    g.lineTo(bent(i),22.973)
    g.stroke()
  }
  g.restore()
}
