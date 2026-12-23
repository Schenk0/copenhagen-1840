import type {Group} from 'three'
import {Chapel} from './craft'
import {centre,point} from './site'
import {portico} from './porch'
import {belfry} from './belfry'
import {shell} from './shell'
import {floor} from './pavement'
import {galleries} from './gallery'
import {vault} from './vault'
import {vestibule} from './vestibule'
import {sanctuaryWork} from './altar'
import {fittings} from './furniture'
import {marble} from './sculpture'
import {fronton} from './fronton'

export function buildVorFrue(parent:Group){
  const envelope=new Chapel()
  shell(envelope)
  portico(envelope)
  fronton(envelope)
  belfry(envelope)
  envelope.sources()
  envelope.body.finish(parent,'Vor Frue · kirke',point(centre,0),615)
  envelope.trim.finish(parent,'Vor Frue · sten',point(centre,0),205)
  envelope.fine.finish(parent,'Vor Frue · porte',point(centre,0),119)
  const within=new Chapel()
  floor(within)
  galleries(within)
  vault(within)
  vestibule(within)
  sanctuaryWork(within)
  fittings(within)
  marble(within)
  within.body.finish(parent,'Vor Frue · hovedskib',point(centre,0),123)
  within.trim.finish(parent,'Vor Frue · gallerier',point(centre,0),94)
  within.fine.finish(parent,'Vor Frue · snedkerarbejde',point(centre,0),77)
}
