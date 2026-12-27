import type {District} from '../district'
import {look} from '../gates/site'
import {axis,buildings,centre,crossing,eastWay,jordanWay,mainWay,portalView,pt,sideWay,yardView} from './site'

export {reformertTrees} from './site'

export const reformert:District={
  sites:[{name:'Reformert Kirke',x:centre[0],z:centre[1],omit:['Rosenborg:249'],footprints:buildings}],
  visits:[
    look('Reformert Kirke',pt(20.06,25.32),centre,17.33,
      'The gilded hand is nearly at nine. The bells in the copper lantern may strike the hour, but the Reformed congregations may not ring them for worship. Cross Gothersgade and follow the paving between the trees.'),
    look('Dronningens Portal',portalView,axis.point(0,8.52),5.171,
      'Queen Charlotte Amalie helped pay for this church. Look up for her initials beside the king’s. The paved walk divides two burial grounds. Turn right towards Rosenborggade for the French graves.'),
    look('Judithe Jordans Grav',jordanWay[2],pt(-6.48,-31.37),.31,
      'Look for XDE JUNY on the curved stone. Judithe Henriette Jordan died in Copenhagen exactly forty-three years ago today. Her inscription is in Danish, here among the French graves.'),
    look('Urtegaarden ved Aabenraa',yardView,pt(12.606,-39.174),1.926,
      'The Fischer family lies under the red limestone by the wicket. Look up at the church wall to your right. The pulpit stands behind the shortened middle window. Go through the wicket for Aabenraa, or straight on for the French graves.')
  ],
  passages:[crossing,mainWay,sideWay,jordanWay,eastWay],
}
