import {marketAxis} from '../ulfeldt'
import type {District} from '../district'
import {box} from '../faelled/site'
import {dist,frame,type P,type V} from '../geometry'
import {look} from '../gates/site'
import {floor,instrument,point,pos} from '../kongens/study/site'

export type Location={
  name:string
  file:string
  reference?:'faber'|'neubourg'
  label?:string
  station:P
  floor:number
  lens:V
  target:V
  field:number
}

const x=instrument.x+.301
export const school:Location={
  name:'Kongens Nytorv',file:'Kongens-Nytorv',
  station:point(x,instrument.d+.41),floor,
  lens:pos(x,1.736,instrument.d-.186),
  target:pos(x-.567,3.126,-105),
  field:Math.tan(20.81*Math.PI/360)
}

// Fit the corners and the obelisk in the surviving view. The camera
// faces up the square from the mouth of Gråbrødrestræde.
const yaw=.7235
export const rise=.102
export const glass=frame([-210.796,-208.134],Math.cos(yaw),Math.sin(yaw))
export const market:Location={
  name:'Ulfeldts Plads',file:'Ulfeldts-Plads',reference:'faber',label:'Summer 1840 · attributed to Peter Faber',
  station:glass.point(0,-.641),floor:0,
  lens:glass.pos(0,1.62,0),
  target:glass.pos(0,1.62+50*Math.tan(rise),50),
  field:Math.tan(35.032*Math.PI/360)*.75
}

const cameras=[school,market]
export function station(p:P,h:number){
  return cameras.find(c=>Math.abs(h-c.floor)<.13&&dist(p,c.station)<1.956)
}

const view=glass.point(-.712,-2.047)
const name='Cameraet paa Torvet'
export const faber:District={
  sites:[{name,x:glass.x,z:glass.z,omit:[],footprints:[
    box(glass,0,-.392,.915,.873),box(glass,1.171,-.52,.724,.511)
  ]}],
  visits:[look(name,view,glass.point(.263,.66),1.558,
    'Press E to frame the 1840 view towards Løvstræde. Space exposes a plate. Press C afterwards to compare it with the surviving photograph. Peter Faber lived behind you at No. 101. The photograph is attributed to him. Its exact date and the camera here are conjectural.'),
    look('Ved Skamstøtten',marketAxis.point(-.22,-4.06),marketAxis.point(-.74,-1.09),.58,
      'Look for a man stretched out on the step of the obelisk. In the early photograph of this square, he held still long enough to register on the plate. Was he asleep or had someone asked him to pose? His identity and the colour of his clothes are unknown.')],
  passages:[[glass.point(-2.044,3.655),glass.point(-1.781,-.517),view]]
}
