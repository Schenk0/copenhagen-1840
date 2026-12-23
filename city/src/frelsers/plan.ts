import type {District,Visit} from '../district'
import {dist,type P} from '../geometry'
import {centre,limes,path,pt,sacristyPlan} from './site'
import {level,limit,flight} from './climb'
import {blocked} from './clearance'
import {angleAt,heightAt,middleAt} from './helix'
import {clockFloor,shaft} from './landings'
import {gravePlots} from './burials'
import {enclosure,piers,shell} from './perimeter'

export const frelsersTrees=limes
function visit(name:string,pos:P,at:P,y:number,detail:string,height?:number):Visit{
  return {name,pos,angle:Math.atan2(at[0]-pos[0],pos[1]-at[1]),
    pitch:Math.atan2(1.62+(height??0)-y,dist(pos,at)),detail,height}
}

const turn=.829
const bearing=angleAt(turn),radius=middleAt(turn)

export const frelsers:District={
  sites:[
    {name:'Vor Frelsers Kirke',x:centre[0],z:centre[1],omit:['Christianshavns Kvarter:275'],
      footprints:[...shell,...piers,path(...sacristyPlan)]},
    {name:'Vor Frelsers Kirkegaard',x:pt(43,0)[0],z:pt(43,0)[1],omit:[],footprints:[
      ...enclosure,...gravePlots,...limes.map(([x,z]):P[]=>[[x-.313,z],[x,z-.313],[x+.313,z],[x,z+.313]]),
    ]},
  ],
  visits:[
    visit('Vor Frelsers Kirke',pt(-44.058,-95.613),pt(-16.317,1.731),47.436,
      'Follow Sankt Annægade towards the gilded globe, a landmark for sailors. The portal stands behind a pair of tall gateposts crowned by stone vases.'),
    visit('Sankt Annægade',pt(-43.743,-.417),pt(-25.652,-.021),3.616,
      'Christian V’s gilded initials rise above the western entrance. For the tower, turn right inside the porch. The short flight in the wall leads to the wooden stairs.'),
    visit('Taarnuhret',shaft.point(2.981,-.661),shaft.point(-.399,1.692),31.559,
      'Johann Mercki made this clock around 1699. Its two outer dials were added in 1744. Each still has just an hour hand. The works and their placement are reconstructed.',clockFloor),
    {name:'Vor Frelsers Kirkes Spir',pos:shaft.point(radius*Math.cos(bearing),radius*Math.sin(bearing)),
      height:heightAt(turn),angle:-1.741,pitch:.126,
      detail:'Look across the canal and harbour to the spires of Copenhagen. The stair winds four times anticlockwise and narrows as it climbs towards the gilded globe.'},
    visit('Vor Frelsers Kirkegaard',pt(74.249,17.521),pt(2,.128),22.228,
      'Christianshavn still buried its dead around this church in 1840. The gates, timber fences and small fire-engine house follow accounts of the grounds. Individual graves are interpreted.'),
  ],
  level,limit,blocked,flight,
  passages:[
    path([-44.058,-95.613],[-43.58,-82],[-43.1,-71.177],[-43.523,-44.122],[-43.743,-.417],[-38.946,-.183],[-30.013,0]),
    path([0,26.143],[9.993,25.858],[18.715,21.459],[23.537,19.74],[33.713,19.88],[38.214,17.957],[48.482,18.751],[55.288,18.482],[68.158,18.126],[74.249,17.521]),
    path([-41,0],[-35.48,0],[-28.478,0],[-26.412,0],[-23.89,0],[-22.643,0],[-22.643,-1.47]),
    path([-30.113,0],[-30.48,-17.283],[-28.05,-28.76],[-4.3,-28.661],[.04,-29.035],[0,-38.139]),
    path([-30.376,.374],[-29.771,15.913],[-27,25.9],[-6.181,25.996],[0,26.143],[0,33.78]),
    path([0,-29.248],[24.33,-28.599],[36.902,-23.115],[36.956,.186],[51.019,.2],[73.05,.753]),
  ],
}
