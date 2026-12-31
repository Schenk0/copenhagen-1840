import {along,dist,type P} from '../geometry'

// Sterm sets the skew boundaries on Adelgade. The 1887 Berggreen plan
// shows which side held the long range and where the gate pavilions sat.
// Magens's main block measured 98 × 20 alen, with 13½ to the eaves.
export function hospitalSurvey(pt:(x:number,y:number)=>P){
  const alen=.6277
  const west=pt(324,494),north=pt(324,294),back=pt(373.5,473),far=pt(373.5,281)
  const front=along(west,north),depth=dist(west,pt(373.5,494))
  const f=along(front.point(48.88,0),north),p=f.point
  function range(a:P,b:P,d:number){
    const f=along(a,b),width=dist(a,b)
    const p:[P,P,P,P]=[a,b,f.point(width,-d),f.point(0,-d)]
    return {f,width,depth:d,p}
  }
  const span=49*alen,edge=span+7.771
  const y=20*alen-depth
  const main=range(p(-span,y),p(span,y),20*alen)
  const pavilions=[-1,1].flatMap(s=>{
    const a=s<0?-edge:span,b=s<0?-span:edge
    return [range(p(a,0),p(b,0),8.167),range(p(b,-depth),p(a,-depth),7.641)]
  })
  const post=1.871
  const walls=[
    [west,p(-edge,0)],[p(-span,0),p(-post,0)],
    [p(post,0),p(span,0)],[p(edge,0),north],
    [north,far],[far,p(edge,-depth)],[p(-edge,-depth),back],[back,west]
  ].map(([a,b])=>range(a,b,.367))
  const footprints=[main,...pavilions,...walls].map(row=>row.p)
  return {f,main,eaves:13.5*alen,pavilions,walls,footprints,post}
}

export type Hospital=ReturnType<typeof hospitalSurvey>
