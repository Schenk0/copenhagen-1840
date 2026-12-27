import {avenue} from '../enghave/site'
import {line} from '../faelled/site'
import {random,type P} from '../geometry'
import {elevation,grade} from '../glacis/site'
import type {Bed} from '../rosenborg/thicket'
import {local,type Grove} from '../rosenborg/walks'
import {at,beds,bough,ditch,green,into,out,party,shade,swing} from './site'

export function kalvebodstiGround(g:CanvasRenderingContext2D,trees:Grove[],plants:Bed[]){
  const r=random(10061840)
  g.save()
  g.globalCompositeOperation='lighten'
  g.lineJoin=g.lineCap='round'
  function mark(way:P[],width:number,tone:string){
    g.beginPath()
    for(const p of way)g.lineTo(...p)
    g.lineWidth=width
    g.strokeStyle=tone
    g.stroke()
  }
  for(const way of [into,green,out,shade.slice(0,5)]){
    mark(way,4.24,'#340012')
    mark(way,2.677,'#580011')
    mark(way,1.638,'#b4001e')
  }
  mark(shade.slice(3),3.537,'#34000c')
  mark(shade.slice(3),1.497,'#630013')
  mark(line(avenue,[122.4,ditch],[266.426,ditch]),1.372,'#4e008a')

  // Trampled turf under the returning feet and in front of the table.
  mark(line(avenue,[181,-17.29],[197.447,-15.733]),7.561,'#43001d')
  mark(line(avenue,[183,-17.481],[195.166,-15.342]),4.918,'#6a001e')
  mark(line(party,[-1.53,0],[1.482,0]),2.792,'#830053')
  mark(line(swing,[0,3.124],[0,-4.032]),2.524,'#830034')
  mark(line(swing,[.107,.861],[.059,-1.167]),1.523,'#c80048')
  for(let i=0;i<62;i++){
    const x=182.856+r()*12.664,n=-19.683+r()*6.571
    mark([at(x,n),at(x+.381+r()*1.387,n-.512+r())],.248+.671*r(),i%4?'#860023':'#d80037')
  }
  g.restore()

  function bush(x:number,v:number,w:number,h:number){
    const p=at(x,v),[u,n]=local(p)
    plants.push({u,n,w,h,y:grade+elevation(...p),angle:r()*6.283,
      gain:.83+.317*r(),tone:r()>.53?0xa9bb6a:0xb7bf7c})
  }

  // Keep the gooseberries low enough for a child on the field side to
  // see the party. Larger groups form a dark backdrop behind the swing.
  for(const [a,b] of beds){
    for(let x=a+.57;x<b-.456;x+=.792+.645*r()){
      const low=x>181&&x<198
      bush(x,ditch-.682+.206*r(),.813+.421*r(),(low?.281:.39)+.193*r())
    }
  }
  for(const [x,n,w]of [
    [123,-13,4],[131,-22,5],[153,-14,4],[161,-23,6],[171.5,-25,7],
    [175,-13,3],[181,-25,5],[198,-26,5],[205,-16,3],[213,-27,4],
    [224,-26,3],[236,-14,4],[252,-26,4],[258,-14,3],[273,-23,5]
  ])for(let i=0;i<w;i++){
    bush(x+i*.991,n+.974*r(),1.294+r()*.753,.737+r()*.685)
  }

  trees.push({at:bough,scale:2.536,height:2.197})
  for(const [x,n,scale,height] of [
    [123.6,-14.5,1.28,1.417],[127.94,-16.31,1.071,.912],[134.45,-21.6,1.654,1.595],
    [139.86,-14.36,1.916,1.733],[149.41,-18.54,1.322,1.196],[154.94,-13.21,1.74,1.712],
    [159.76,-22.58,1.477,1.436],[162.18,-15.31,2.013,1.963],[167.04,-23.53,1.574,1.481],
    [172.48,-25.72,1.339,1.218],[174.12,-12.843,2.148,2.024],
    [181.73,-15.73,1.716,1.86],[184.49,-26.34,2.326,1.991],
    [194.836,-27.16,2.119,2.321],[196.951,-16.836,2.008,2.22],
    [199.442,-14.065,1.65,1.713],[201.737,-24.172,2.12,2.216],[205.113,-15.43,1.772,1.916],
    [210.62,-24.331,1.689,1.441],[216.923,-25.225,2.158,1.987],
    [273.24,-13.76,1.562,1.38],[276.293,-22.019,1.312,1.256]
  ])trees.push({at:at(x,n),scale,height})

  // Stagger the pairs so the crowns just meet, leaving room for light.
  for(let i=0;i<6;i++)for(const s of [-1,1]){
    const x=222.565+i*8.824+s*.387+r()*.36
    const scale=1.677+.367*r()
    trees.push({at:at(x,-20.4+s*(3.174+.262*r())),scale,height:scale*(.704+.182*r())})
  }
}
