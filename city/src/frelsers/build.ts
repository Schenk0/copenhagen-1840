import {DoubleSide,type Group,MeshBasicMaterial} from 'three'
import {centre} from './site'
import {yard} from './yard'
import {parish} from './parish'
import {Frelsers} from './fabric'
import {brickwork} from './clay'
import {church} from './church'
import {sleepingPlaces} from './watch'
import {lantern} from './lantern'
import {joinery} from './joinery'
import {porch} from './porch'
import {roofs} from './roof'
import {clockwork} from './clockwork'
import {peal} from './bells'
import {belfry} from './belfry'
import {drum} from './drum'
import {spiral} from './spiral'
import {sculpture} from './sculpture'

export function buildFrelsersChurch(parent:Group){
  const w=new Frelsers()
  church(w)
  roofs(w)
  porch(w)
  joinery(w)
  lantern(w)
  sleepingPlaces(w)
  belfry(w)
  peal(w)
  clockwork(w)
  drum(w)
  spiral(w)
  sculpture(w)
  w.gilding()
  const light=w.windows.mesh(w.body.group,new MeshBasicMaterial({side:DoubleSide,vertexColors:true}),false)
  if(light){
    light.visible=false
    light.name='Vor Frelsers window'
  }
  w.body.finish(parent,'Vor Frelsers · mur',centre,1137)
  w.roof.finish(parent,'Vor Frelsers · tag',centre,1137)
  w.dress.finish(parent,'Vor Frelsers · gesims',centre,266)
  w.close.finish(parent,'Vor Frelsers · portaler',centre,113)
  w.steeple.finish(parent,'Vor Frelsers · taarn',centre,1736)
  w.high.finish(parent,'Vor Frelsers · gesimser og guld',centre,221)
  w.room.finish(parent,'Vor Frelsers · trappe',centre,98)
  w.fittings.finish(parent,'Vor Frelsers · indretning',centre,68)
  brickwork(w.body.group)
}

export function buildFrelsers(parent:Group){
  buildFrelsersChurch(parent)
  yard(parent)
  parish()
}
