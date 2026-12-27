import type {Batch,Frame,V} from '../geometry'
import {sides} from '../mason'

// Sweep the chisel along the silhouette. The last coordinate of each
// cut is its half-width, so a fetlock can taper into a tiny cloven hoof.
export function stags(b:Batch,f:Frame,centre:number,base:number){
  const at=(x:number,y:number,n:number)=>f.pos(centre+x,base+y,n)
  const hart=0xb88a54,light=0xd4ac70,shadow=0x785337,curl=0x957353
  function cut(colour:number,n:number,side:number,...path:V[]){
    const strips=path.map(([x,y,w],i)=>{
      const a=path[Math.max(0,i-1)],e=path[Math.min(path.length-1,i+1)]
      const d=Math.hypot(e[0]-a[0],e[1]-a[1])
      const u=(a[1]-e[1])*w/d,v=(e[0]-a[0])*w/d
      const edge=(q:number,z:number)=>at(side*(x+u*q),y+v*q,z)
      const rise=Math.min(.056,w*.89)
      return [edge(-1,.015),edge(-1,n),edge(-.32,n+rise),edge(.45,n+rise*.91),edge(1,n),edge(1,.015)]
    })
    for(let i=1;i<strips.length;i++){
      const p=strips[i-1],q=strips[i]
      for(let j=1;j<p.length;j++)b.quad(colour,p[j-1],q[j-1],q[j],p[j])
    }
    for(const row of [strips[0],strips[strips.length-1]]){
      b.quad(colour,row[0],row[1],row[4],row[5])
      b.quad(colour,row[1],row[2],row[3],row[4])
    }
  }

  function head(x:number,y:number,s:number){
    const stroke=(c:number,n:number,...p:V[])=>cut(c,n,s,...p.map(([u,h,r]):V=>[x+u,y+h,r]))
    stroke(hart,.143,[-.061,-.052,.051],[0,0,.074],[.064,-.016,.057],[.135,-.051,.026])
    stroke(shadow,.185,[.112,-.056,.016],[.143,-.052,.012])
    stroke(shadow,.212,[.029,.006,.009],[.046,.008,.008])
    stroke(light,.159,[-.019,.028,.009],[-.061,.049,.021],[-.107,.08,.002])
    stroke(hart,.134,[-.006,.045,.02],[-.053,.116,.014],[-.121,.194,.009],[-.126,.238,.002])
    stroke(hart,.135,[-.059,.118,.008],[-.071,.177,.009],[-.055,.231,.002])
    stroke(light,.136,[.013,.044,.014],[.037,.117,.012],[.035,.162,.01],[.011,.221,.002])
    stroke(light,.136,[.037,.126,.01],[.068,.174,.008],[.072,.199,.002])
  }

  for(const s of sides){
    // Outward springing deer, with their haunches caught in the scrolls.
    cut(shadow,.073,s,[.72,.224,.042],[.563,.094,.035],[.381,.152,.014],[.301,.178,.018])
    cut(hart,.093,s,[.643,.264,.009],[.715,.281,.101],[.826,.252,.078],[.916,.263,.103],
      [.963,.32,.068],[.952,.421,.048],[.976,.477,.042])
    cut(light,.135,s,[.785,.25,.056],[.735,.148,.037],[.607,.058,.021],[.419,.08,.012],[.369,.102,.018])
    cut(hart,.115,s,[.907,.229,.048],[1.013,.2,.028],[1.116,.186,.018],[1.224,.073,.01],[1.247,.039,.014])
    cut(shadow,.085,s,[.933,.255,.031],[1.112,.229,.019],[1.25,.134,.009],[1.293,.089,.017])
    head(.973,.485,s)
    const spiral:V[]=[]
    for(let i=0;i<=28;i++){
      const a=4.465+7.82*i/28,r=.374-.331*i/28
      spiral.push([.647+r*Math.cos(a),.324+r*Math.sin(a),.009+.036*(1-i/30)])
    }
    cut(curl,.166,s,...spiral)
    cut(light,.119,s,[.312,.36,.013],[.363,.506,.016],[.491,.585,.023],[.618,.601,.015],[.723,.628,.006])
    cut(curl,.134,s,[.531,.038,.028],[.697,-.019,.039],[.858,-.016,.034],[1.014,-.167,.025],
      [1.124,-.18,.022],[1.174,-.11,.019],[1.151,-.035,.022],[1.08,-.013,.017],[1.04,-.058,.012],[1.072,-.092,.007])
    cut(curl,.117,s,[1.145,-.169,.031],[1.22,-.147,.025],[1.298,-.172,.019],[1.38,-.278,.005])
  }
  // Scallop below the middle stag and the two pairs of splayed legs.
  for(let i=-4;i<=4;i++)cut(curl,.157,1,[i*.038,-.012,.018],[i*.068,.094-.001*i*i,.043],[i*.086,.17-.004*i*i,.007])
  cut(shadow,.131,1,[-.17,.302,.044],[-.289,.191,.026],[-.423,.159,.012],[-.457,.114,.016])
  cut(shadow,.117,1,[.091,.275,.032],[.158,.213,.019],[.298,.228,.012],[.364,.216,.016])
  cut(hart,.152,1,[-.26,.388,.004],[-.201,.33,.079],[-.132,.311,.106],[.001,.302,.082],[.111,.33,.104],
    [.132,.408,.073],[.091,.491,.049],[.053,.516,.052])
  cut(light,.177,1,[-.167,.325,.061],[-.214,.239,.045],[-.313,.192,.019],[-.375,.092,.01],[-.419,.058,.017])
  cut(light,.19,1,[.092,.315,.041],[.151,.249,.029],[.287,.188,.021],[.406,.156,.013],[.451,.125,.02])
  head(-.054,.519,-1)
}
