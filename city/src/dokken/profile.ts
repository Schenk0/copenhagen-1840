import {clamp} from '../geometry'

// A laid-up two-decker of the 1820s. Lines at six heights give the
// tumblehome, a narrow run aft and the rounded entry at the bow.
// Offsets in metres. The broadest section is 46 Danish feet across.
const stations=[
  [-28.3, .04,.06,.09,.16,.17,.176],
  [-27.9, .06,.08,.23,.95,1.43,1.53],
  [-27.2, .08,.11,.73,1.94,2.52,2.631],
  [-26, .12,.33,1.58,3.54,3.93,3.99],
  [-24, .24,1.38,3.49,4.96,5.17,5.13],
  [-21, .5,2.89,4.93,6.04,6.102,5.83],
  [-17, .87,4.36,6.08,6.73,6.687,6.215],
  [-11,1.36,5.31,6.64,7.123,6.974,6.432],
  [-6,1.61,5.64,6.894,7.219,7.07,6.485],
  [0,1.57,5.693,6.862,7.188,7.069,6.486],
  [6,1.21,5.271,6.65,7.052,6.973,6.417],
  [12,.731,4.572,5.961,6.812,6.678,6.302],
  [17,.371,3.183,4.987,6.259,6.256,5.962],
  [21,.22,1.67,3.458,5.579,5.893,5.563],
  [24,.146,.724,1.814,4.29,5.457,5.093],
  [25.7,.11,.192,.443,2.94,4.948,4.827],
  [26.8,.1,.143,.174,.391,4.21,4.524],
  [27.67,.08,.105,.14,.181,2.85,4.047],
  [28.32,.08,.096,.11,.153,.213,3.584],
]
const heights=[-6.862,-5.447,-3.49,-1.23,1.812,4.56]
export const stem=stations[0][0],stern=stations[stations.length-1][0]
export const sheer=(n:number)=>.00108*n*n+.00318*n
export const deck=(n:number)=>4.56+sheer(n)

function span(row:number,y:number){
  const k=stations[row]
  for(let i=1;i<heights.length;i++)if(y<=heights[i]){
    const t=clamp((y-heights[i-1])/(heights[i]-heights[i-1]),0,1)
    return k[i]+(k[i+1]-k[i])*t
  }
  return k[k.length-1]
}

export function width(n:number,y=4.56){
  const i=Math.max(1,stations.findIndex(s=>s[0]>=Math.min(n,stern)))
  const a=i-1,b=i,l=Math.max(0,a-1),r=Math.min(stations.length-1,b+1)
  const d=stations[b][0]-stations[a][0],t=clamp((n-stations[a][0])/d,0,1)
  const p=span(a,y),q=span(b,y)
  const m=(q-span(l,y))*d/(stations[b][0]-stations[l][0])
  const h=(span(r,y)-p)*d/(stations[r][0]-stations[a][0])
  return Math.max(.057,p+(q-p)*t*t*(3-2*t)+t*(1-t)*((1-t)*m-t*h))
}

// A little camber carries rain towards the scuppers.
export const camber=(x:number,n:number)=>deck(n)+.114*Math.max(0,1-(x/width(n))**2)
export const deckEdge=(n:number)=>width(n)-.359
export const landing=1.538
export const run=11.466,start=17.642,finish=start-run
export const rise=camber(finish,landing)
export const stepCount=27
export const stair=(x:number)=>rise*clamp((start-x)/run,0,1)
