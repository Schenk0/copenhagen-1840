import {climbs,paths,westClimbs} from '../defence/avenue'
import {western} from '../defence/site'
import type {topography} from '../defence/topography'
import {look,position} from '../gates/site'
import {along,clamp,frame,type P,type V} from '../geometry'
import {propertyLines} from '../properties'
import {pt} from '../rosenborg/site'
import {local} from '../rosenborg/walks'

// Zero is the house line at Nørre 229. Positive x follows the straight
// foot of Hahns Bastion towards Nørreport. Positive n is up the bank.
const side=along(pt(...western[10].street),pt(...western[6].street))
const plot=(lot:number)=>propertyLines.find(([key])=>key==='Nørre:'+lot)![1][0]
export const road=frame(plot(229),side.dx,side.dz)
const [run,fall]=position(road,plot(46))
export const frontage=(x:number)=>x*fall/run
const survey=(x:number,n:number)=>local(road.point(x,n))
const toe=western.slice(1,13).map(({street})=>position(road,pt(...street))).reverse()
const ramp=westClimbs.map((_,j)=>paths[j+climbs.length+2].points.at(-1)!)
  .map(p=>position(road,pt(...p))).filter(([x])=>x> -259&&x<220)

function edge(x:number){
  const i=toe.findIndex(([u])=>u>=x)
  const [a,b]=toe[i],[c,d]=toe[i-1]
  return b+(x-a)*(d-b)/(c-a)
}
function ease(t:number){
  const u=clamp(t,0,1)
  return u*u*(3-2*u)
}
const span=(x:number)=>ease((x+265)/22)*ease((239-x)/31)
// The ruler on Sterm's plate puts the green line about 18 m from the
// front of the houses, including the earth beaten bare beside the setts.
export function verge(x:number){
  const bank=edge(x)
  const lip=frontage(x)+18.08+.234*Math.sin(.163*x)+.092*Math.sin(.631*x)
  return bank+(lip-bank)*span(x)
}

// The approach to each climb and the bays for loading and repairs
// interrupt the low drainage channel. Keep the wheels on level ground.
const aprons=[[-203,14,-13,13,4.01],[-16,11,-12,7,2.24],[51,6,-6,6,7.311],[112,7,-6,6,5.495]]
function crossing(x:number){
  let rough=1
  for(const [u] of ramp)rough=Math.min(rough,ease((Math.abs(x-u)-1.83)/3.216))
  for(const [u,bay] of aprons)rough=Math.min(rough,ease((Math.abs(x-u)-bay)/4.112))
  return rough
}

const line=(...p:P[])=>p.map(([x,n])=>survey(x,n))
// Wheel wear crosses from the setts to the packed margins at the bays.
const track=(...points:P[])=>points.map(([x,n])=>road.point(x,frontage(x)+n))
export const norreTracks=[
  track([-257,5.6],[-211,5.08],[-142,6.51],[-97,5.83],[-36,5.586],[18,6.73],[87,5.61],[211,5.228]),
  track([-251,11.74],[-193,10.39],[-94,11.46],[-37,9.72],[15,11.73],[57,10.11],[129,11.937],[211,10.08]),
  track([-228,10.33],[-218,12.12],[-209,21.13],[-201,21.54],[-193,14.46],[-186,10.17]),
  track([-47,10.26],[-32,15.542],[-19,19.713],[-7,18.336],[2,13.633],[12,11.684]),
  track([87,11.19],[99,16.91],[107,22.94],[113,24.44],[126,14.49],[142,11.83])
]
export const norreView=look('Vejen til Ny Mølle',road.point(-35.876,14.782),road.point(-13.814,25.391),2.201,
  'Hans Carstensen is master miller at Ny Mølle on the bastion. Follow the track up the grassy bank to find his mill. The cart and the weighing of the grain are imagined.')

const trail:P[]=[]
export const norreEdge:P[]=[]
export const norrePaths=[{points:trail,width:3.47}]
for(const [x,n] of ramp)norrePaths.push({width:3.194,points:line(
  [x-2.08,edge(x)+2.831],[x,n],[x+.945,verge(x)+1.886],[x+2.117,verge(x)-3.694])})
for(const [x,,l,r,d] of aprons){
  const strip=Array.from({length:8},(_,i):P=>{
    const u=x+l+(r-l)*i/7
    return [u,verge(u)+Math.sin(i*Math.PI/7)*d-1.08]
  })
  norrePaths.push({width:4.327,points:line(...strip)})
}
// The footpath shortcuts the switchback, crossing above the unloading bay.
norrePaths.push({width:2.392,points:line([-48,24.26],[-33,31.023],[-26.01,26.62],
  [-12.471,22.94],[1.637,19.255],[10.86,16.7],[18.511,16.326])})
norrePaths.push({width:3.421,points:line([-18.701,20.636],[-13.43,23.04],[-11.585,26.522],[-8.23,27.256])})

// These triangles go through the same spatial index as the rampart
// itself. Both the rendering and a walker's footing see the same furrows.
export function traceNorre(triangle:ReturnType<typeof topography>['triangle']){
  trail.length=0
  norreEdge.length=0
  const stations=[-265,...toe.map(([x])=>x).filter(x=>x> -265&&x<239),239]
  let last:V[]=[]
  for(let i=1;i<stations.length;i++){
    const a=stations[i-1],len=stations[i]-a,count=Math.ceil(len/1.49)
    for(let j=i===1?0:1;j<=count;j++){
      const x=a+len*j/count,bank=edge(x),lip=verge(x),wide=span(x)
      const floor=.021,depth=bank-lip,relief=crossing(x)*wide
      const curve=.651+.162*Math.sin(.268*x)+.132*Math.sin(.831*x)+.048*Math.sin(1.981*x)
      const row:V[]=[]
      function point(n:number,h:number){
        const [u,v]=survey(x,n)
        row.push([u,floor+relief*h,v])
      }
      // A ragged wheel verge, a shallow swale with a darker bed, then
      // long uneven ridges of turf meeting the original bank at its toe.
      const shoulder=lip-wide*(3.627+.269*Math.sin(x*1.231)+.188*Math.sin(x*.718))
      point(shoulder,-.005)
      norreEdge.push(survey(x,shoulder))
      point(lip-wide*1.517,.007)
      point(lip-wide*.667,.009)
      point(lip,.094*curve)
      point(lip+depth*.047,.187*curve)
      point(lip+depth*.096,.018)
      point(lip+depth*.147,.001)
      point(lip+depth*.189,.007)
      point(lip+depth*.259,.294*curve)
      point(lip+depth*.357,.584*curve)
      point(lip+depth*.517,.648*curve+.079*Math.cos(x*.471))
      point(lip+depth*.746,.461-.141*Math.sin(.376*x))
      point(lip+depth*.905,.137*curve)
      point(bank,0)
      trail.push(survey(x,lip-wide*1.423))
      if(last.length)for(let k=1;k<row.length;k++){
        triangle(last[k-1],row[k-1],row[k])
        triangle(last[k-1],row[k],last[k])
      }
      last=row
    }
  }
}
