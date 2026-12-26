import type {District} from '../district'
import type {P} from '../geometry'
import {look} from '../gates/site'
import {base,benches,bent,depth,door,drillBays,drillEnd,drillHeight,drillStart,entry,high,lab,
  left,loc,low,opens,outer,pass,path,plot,pt,pumpBay,rise,right,rooms,screen,signs,surgery,
  annexe,roses,tea,wing} from './site'

function face(from:number,to:number,v:number,centres:number[],half:number){
  const walls:P[][]=[]
  let x=from
  for(const u of centres){
    walls.push(plot(x,u-half,v-.115,v+.115))
    x=u+half
  }
  walls.push(plot(x,to,v-.115,v+.115))
  return walls
}

const exercise=[
  plot(drillStart,drillEnd,low-.144,low+.144),
  ...face(drillStart,drillEnd,high,drillBays.map(bent),1.482),
  ...[drillStart,drillEnd].flatMap(x=>[plot(x-.143,x+.143,low,5.575),plot(x-.143,x+.143,8.845,high)])
]
const porch=[plot(183.414,186.431,.115,.536),plot(192.734,195.811,.115,.536)]
const station=[
  lab.p,wing.p,rooms.p,surgery.p,annexe.p,screen,
  ...[0,entry].flatMap(v=>face(right,outer,v,[door],1.111)),
  plot(left,right,0,.224),...face(left,right,depth,opens,.949),
  plot(right-.091,right+.117,0,pass-1.279),plot(right-.091,right+.117,pass+1.279,entry),
  ...tea.map(([x,v])=>plot(x-.962,x+.962,v-.522,v+.522)),
  ...tea.map(([x,v],i)=>plot(x-.584,x-.095,i===3?v+.599:v-1.09,i===3?v+1.09:v-.599)),
  ...roses.map(x=>plot(x-.333,x+.333,8.031,8.52)),
  plot(251.685,252.263,.29,.637),plot(258.213,258.743,8.765,9.089),
  ...benches.map(([x,v])=>plot(x-3.348,x+3.348,v-.197,v+.197)),
  ...porch,plot(185.973,186.055,.671,3.766),plot(193.12,193.203,.671,3.766)
]
const shed=[
  plot(287.223,pumpBay-2.125,.112,10.338),plot(pumpBay+2.125,328.815,.112,10.338),
  plot(pumpBay-2.125,pumpBay+2.125,6.759,10.338),plot(pumpBay-1.082,pumpBay+1.082,-1.401,3.546)
]
const visit=(name:string,a:P,b:P,h:number,detail:string)=>look(name,pt(...a),pt(...b),h,detail)
const [x,z]=pt(237,5)
export const broend:District={
  level(p){
    if(p[0]< -203||p[0]>35||p[1]< -768||p[1]> -604)return
    const [u,v]=loc(p)
    if(u>=left&&u<=outer&&v>0&&v<(u<right?depth:entry))return base
    if(u>=drillStart&&u<=drillEnd&&v>low&&v<high)return .027
  },
  blocked(p,y){
    if(y<2.744||p[0]< -203||p[0]>35||p[1]< -768||p[1]> -604)return
    const [u,v]=loc(p)
    if(u>=drillStart&&u<=drillEnd&&v>low&&v<high){
      if(Math.min(u-drillStart,drillEnd-u)<.388)return y>3.417
      return y>drillHeight-.3||v>high-.36&&y>3.427
    }
    if(u<left||u>outer||v<0||v>entry)return
    if(Math.abs(u-right)<.222)return y>3.089
    if(u>right)return Math.min(v,entry-v)<.346?y>2.997:y>3.813
    return v>=depth-.264?y>2.857:y>rise-.31
  },
  sites:[
    {name:'Rosenborg Brøndanstalt',x,z,omit:[],footprints:station},
    {name:'Eksercerhuset',x:pt(116,7)[0],z:pt(116,7)[1],omit:['Sankt Annæ Vester:494'],footprints:exercise},
    {name:'Sprøjtehuset',x:pt(308,5)[0],z:pt(308,5)[1],omit:['Sankt Annæ Vester:495'],footprints:shed}
  ],
  visits:[
    visit('Rosenborg Brøndanstalt',[261.637,31.455],[247.214,7.46],3.686,
      'The mineral water establishment opened on 15 May 1834. Its two pavilions frame a 38 metre glazed gallery overlooking Kongens Have.'),
    visit('Brøndsalen',[249.178,4.809],[222,5.846],2.386,
      'Walk into the gallery from the entrance pavilion. In spring and summer the visitors came very early, drank the prepared waters and took a turn in the garden.'),
    visit('De elleve Haner',[224.699,6.837],[216.28,4.121],1.418,
      'Eleven taps stood along the wall facing the laboratory and cellar. The names recalled well-known European springs. The waters were made here in Copenhagen.'),
    visit('Motionsbænkene',[245.816,23.743],[220.644,9.731],2.683,
      'Visitors who preferred to stay near the hall could bounce on long springy planks outside. Others walked for ten or fifteen minutes between glasses.'),
    visit('Gothersgade',[247.726,-9.613],[257.86,.832],3.862,
      'A street entrance led to the pavilion below the physician’s rooms. The establishment also sold bottled waters to take home.'),
    visit('Slippen',[187.461,-7.72],[190.823,15],2.262,
      'Opposite the end of Landemærket a gap in the long frontage gives onto the paths between the exercise house and the mineral water works.'),
    visit('Eksercerhuset',[139.512,36.891],[108.451,13.714],4.21,
      'The Guard’s exercise house of 1787 took a whole avenue out of the public garden. It stretched for 136 metres along Gothersgade.'),
    visit('Vagtparaden',[171.692,6.544],[121.223,8.347],2.355,
      'The garrison practised here before assembling to relieve the city watches. High street windows and the much larger garden windows lit the drill floor.'),
    visit('Sprøjtehuset',[312.38,-8.166],[307.536,1.56],2.252,
      'The city fire service had a storehouse here from 1806. A hand pump and its long handles suggest the manpower needed to supply a jet of water.')
  ],
  passages:[
    path([door,-6],[door,3.65],[door,12.76],[256,24]),
    path([door,pass],[249,pass],[221,4.677],[opens[0],6.843],[opens[0],19.373]),
    path([opens[1],3.75],[opens[1],19.872],[239,21.98],[215,20],[189.7,21],[189.7,-6]),
    path([39,7.212],[49,7.212],[176,7.212],[195,7.212-1.161]),
    ...drillBays.map(i=>path([bent(i),7.212],[bent(i),21.247])),
    ...signs.map(s=>path([pumpBay+s*1.633,-5],[pumpBay+s*1.633,5.216]))
  ]
}
