import {CatmullRomCurve3,type Group,Vector3} from 'three'
import {roadbed} from '../roadbed'
import {random,type Frame,type P} from '../geometry'
import {corner,stores} from './site'

// Leave the sett paving exposed in islands. The green channel of the
// existing yard shader cuts through to it, blue carries the worn wheel marks.
export function street(parent:Group,f:Frame,edge:P[],seed:number){
  const outside=edge.map(p=>f.point(...p))
  const cobbles='#c6ff32',r=random(seed)
  const {g,lay}=roadbed(f,[outside],cobbles,5)
  function stroke(colour:string,d:number){
    g.strokeStyle=colour
    g.lineWidth=d
    g.stroke()
  }
  function patch(u:number,n:number,a:number,b:number,turn:number,colour:string){
    g.beginPath()
    g.ellipse(u,n,a,b,turn,0,Math.PI*2)
    g.fillStyle=colour
    g.fill()
  }
  function road(width:number,...route:P[]){
    const curve=new CatmullRomCurve3(route.map(([u,n])=>new Vector3(u,n,0)))
    const steps=Math.ceil(curve.getLength()/.78),path=curve.getSpacedPoints(steps)
    g.beginPath()
    for(const {x,y} of path)g.lineTo(x,y)
    stroke('#d86938',width+3.26)
    stroke('#d03b4c',width+1.16)
    stroke('#de181f',width)
    for(let i=1;i<steps;i++){
      const a=path[i],b=path[i-1]
      const angle=Math.atan2(a.y-b.y,a.x-b.x),side=(r()-.5)*(width+4.41)
      patch(a.x-side*Math.sin(angle),a.y+side*Math.cos(angle),.74+1.83*r(),.14+.68*r(),
        angle+.446*(r()-.5),r()<.19?'#cf7031':i%3?'#d33525':'#df145a')
    }
    for(const offset of width>4?[-1.147,.875]:[0]){
      for(const wheel of [-.769,.769]){
        g.beginPath()
        for(const [i,p] of path.entries()){
          const a=path[Math.max(0,i-1)],b=path[Math.min(steps,i+1)]
          const turn=Math.atan2(b.y-a.y,b.x-a.x)
          const d=offset+wheel+.163*Math.sin(i*.196+offset)+.048*r()
          g.lineTo(p.x-d*Math.sin(turn),p.y+d*Math.cos(turn))
        }
        stroke('#c71874',.478)
        stroke('#cb0edb',.199)
      }
    }
  }
  function finish(name:string){
    g.beginPath()
    for(const p of edge)g.lineTo(...p)
    g.closePath()
    stroke('#c79157',4.831)
    stroke(cobbles,3.126)
    return lay(parent,name)
  }
  return {patch,road,finish}
}

export function approachRoads(parent:Group){
  const east=street(parent,stores,[[-57,-17],[-62,30],[-38,35],[-5,31],[24,28],[69,18],[89,-10],
    [158,-26],[178,-19],[193,-9],[201,-26],[185,-48],[133,-53],[102,-49],[76,-36],
    [41,-20],[28,-27],[14,-14],[-16,-24]],1841)
  east.patch(21.3,9.3,16.9,6.12,.071,'#cf443a')
  east.patch(46,4.311,13.8,5.73,-.112,'#c75238')
  east.road(4.89,[-17,2.1],[-6,.81],[8,-.52],[23,.02],[34,.26],[48,-1.8],
    [59,-5.51],[74,-9.41],[92,-15.73])
  east.road(2.84,[-11,14.7],[5,7.89],[16,3.816],[27,-.78],[39,-8.42],[74,-35])
  east.road(3.42,[26,-26],[22,-15.2],[22,-7.03],[26,1],[32.6,6.4],[45,9],[56,12],[72,21])
  east.road(2.38,[1,31],[17,22],[34,19],[53,15],[64,9])
  // Continue the path from the sailcloth works through the fork. The
  // dust thins by the gables and gives way to stone at the gate itself.
  east.patch(-42.1,13.2,12.6,6.3,.169,'#c74344')
  east.patch(-22.8,25.9,19.5,4.41,-.236,'#c85b41')
  east.road(5.1,[-66,21],[-48,22],[-33,18.3],[-15,12.1],[-3,6.81],[12,.42])
  east.road(3.2,[-60,3.8],[-44,3.3],[-33,9.3],[-20,17.1],[2,22.4],[32,19])
  east.road(2.67,[-36,-19],[-39,-4.43],[-35,3.3],[-25,3.1],[-11,1.31])
  east.road(3.1,[-18,-23],[-22,-11],[-20,-1.47],[-23,13.18],[-18,23],[-8,33])
  east.road(2.31,[-57,35],[-47,25.03],[-37,18.8],[-22.3,15.44],[-1.42,14.01])
  east.patch(96.4,-30.33,9.13,4.47,-.529,'#c15435')
  east.patch(161,-38.7,14.1,6.273,.015,'#cf453e')
  east.road(4.63,[64,-6.8],[78,-13],[92,-20.3],[121,-31],[145,-39.4],
    [170,-41.3],[186,-37.4],[196,-27.1],[202,-19])
  east.road(2.411,[77,-40],[79,-29.22],[88,-25.1],[109,-21],[116,-15.92])
  east.road(2.941,[121,-54],[137,-41.67],[144,-37.8],[161,-34.53],[175,-31.6],[196,-2.61])
  east.road(2.36,[87,-41.02],[96,-36],[112,-31.27],[149,-46.91],[161,-50.19],[194,-39])
  const storesRoad=east.finish('Grønlands Gade · hjulspor')

  const south=street(parent,corner,[[-17,-10],[-8,10],[28,29],[46,26],
    [64,-4],[91,-26],[87,-40],[24,-21]],1749)
  south.patch(29,3.3,13.79,6.622,.27,'#ca3b50')
  south.patch(45,-8,13.97,5.787,-.321,'#d14534')
  south.road(4.67,[-18,2.412],[-4,.811],[9,-.35],[24,-2.613],[38,-5.688],
    [49,-8.324],[54,-15.473],[62,-23.842],[74,-27.938],[91,-33.5])
  south.road(3.431,[-8,-7.78],[9,-12],[21,-16.1],[47,-23],[70,-31.2],[87,-36])
  south.road(2.91,[-7,-1.028],[4,4.806],[15,10.629],[27,16.813],[48,28.357])
  south.road(3.38,[34,31],[42,18],[49,8],[54,-.728],[63,-6.523],[78,-.127])
  south.road(2.263,[40,20],[37.72,10.35],[37,1.71],[39.86,-8.41],[46,-17.83])
  const postRoad=south.finish('Ved Leopardlængen · ved vandposten')
  return (p:P)=>storesRoad(p)||postRoad(p)
}
