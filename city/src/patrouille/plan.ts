import type {District} from '../district'
import {pt as kiln} from '../frelsers/site'
import {look} from '../gates/site'
import {along,dist,type P} from '../geometry'
import {court,level,patrol} from '../kastellet/banks'
import {box} from '../kastellet/plan'
import {pt} from '../rosenborg/site'
import {voldLevel} from '../vestervold/site'
import {countRails,crossing,curtains,queenRails} from './site'

function yard(name:string,at:P,rails:P[][]){
  const footprints=rails.flatMap(line=>line.slice(1).map((b,i)=>{
    const f=along(line[i],b),d=dist(line[i],b)
    return box(f,d/2,0,d,.151)
  }))
  return {name,x:at[0],z:at[1],omit:[],footprints}
}
function hill(name:string,p:P,to:P,height:number,detail:string){
  return look(name,p,to,height,detail,level(p))
}
export const patrouille:District={
  sites:[
    yard('Dronningens Bastion',court(-40,-176),queenRails),
    yard('Grevens Bastion',court(169,-114),countRails),
  ],
  visits:[
    hill('Dronningens Bastion',[926,-1396],court(-39,-176),4.193,
      'The low red building below was a powder magazine. When a fire destroyed the prison on Christianshavn in 1817, men were confined here and in the matching hollow beyond the gate.'),
    look('Krudttaarnets Port',court(-15.409,-176.932),court(-28.601,-176.334),3.019,
      'A second floor of timber divided the tower into twenty cells. Little daylight penetrated the heavy masonry. The temporary prison stayed in use for thirty years.'),
    hill('Grevens Bastion',[1083,-1565],court(169,-114),4.472,
      'Follow the bank above the Sound to the taller prison tower. Four great buttresses on each side stand on ground reclaimed from the sea. The tower vanished when the railway came.'),
    look('Grevens Krudttaarn',court(170.488,-90.832),court(169,-111),4.572,
      'The towers were emptied of powder after the explosion on Østervold in 1779. A guarded doorway faces this yard. The position of its fence and the morning deliveries are imagined.'),
    look('Værk til Skibene',court(172.813,-93.658),court(175.481,-98.622),1.457,
      'Inside, prisoners forced to work by hand pulled worn rope apart. Shipwrights used the fibres to seal the seams of wooden hulls. Here a clerk checks the returned oakum.'),
    hill('Prinsessens Bastion',curtains[10].f.point(12.063,1.176),curtains[10].f.point(23.507,7.743),7.215,
      'Across the water lies Sixtus, where the flag of the realm has flown since 1788. The earlier flag station stood here. The battery shown on this bank is an interpretation.'),
    hill('Voldskildvagten',curtains[2].f.point(37.827,-.093),curtains[2].f.point(27.234,-1.778),6.877,
      'The men on relief follow a narrow lane below the crest. Look past the sentry and the mill towards the city. Both gate tunnels have a crossing overhead.'),
    hill('Skraanen ved Kongens Bastion',[774,-1526],curtains[23].f.point(27.471,10.113),5.233,
      'Willow hurdles, brush and bits of stone brace the earth below the patrol. This working party shows how easily a grass rampart could slip away at the water’s edge.'),
    hill('Voldgraven ved Prinsens Bastion',[815,-1687],curtains[2].f.point(10.646,11.925),4.691,
      'Look up from the foot of the bank. This side of the rampart is steep enough to hide a whole file of men marching along the covered path above.'),
    look('Tømmerslæden',[-493,378],[-500.842,373.653],5.618,
      'A crew tries out a hauling drum above the ditch. Follow the rope from the sled on runners to the men at the summit. The temporary works are imagined.',voldLevel([-493,378])),
    look('Afløsningen ved Rosenborg',[-189,-875],pt(-34.191,-45.523),1.793,
      'The guard assembles between the castle and the parade ground. Turn away from the castle to follow the men marching and presenting arms. Their movements here are imagined.'),
    look('Fodgardens Exercits',pt(-33.657,-58.72),pt(-29.273,-69.75),1.69,
      'Watch for the six soldiers to halt, present arms together and turn back along the same line. A second party waits by the old orangery.'),
    look('Løvhytten ved Exercérpladsen',[-144,-758],pt(85.43,-137.483),1.933,
      'An artist sketches the guard from the shelter of the garden. The planting and this little trellis are imagined along the winding walk.'),
    look('Porcellainsværkets Gaard',[1095,516],kiln(32.764,-111.376),1.829,
      'Past the little burial ground, the porcelain factory had a branch here on Christianshavn. This imagined yard brings clay, the potter’s wheel and shelves of finished pieces into the open.'),
    look('Høslæt i Prinsens Bastion',court(-36.269,143.607),court(-53.11,154.911),2.081,
      'In the hollow behind the wall, grass dries in small cocks and rows. This mowing party and the date of the first cut are imagined. A path leads back towards the mill.'),
  ],
  passages:[
    [kiln(23,-103),kiln(25.638,-112.394),kiln(26,-119.881),kiln(44.735,-122.282),kiln(58.951,-119.059),kiln(59.916,-109.123),kiln(45.481,-104.271)],
    crossing([-53,110],[-52,136],[-59.744,146.826],[-61.138,164.459],[-62.975,175.437]),
    patrol.slice(8,18),[...patrol.slice(18),...patrol.slice(1,8)],
    crossing([-53,-147],[-53.119,-159.059],[-23.161,-159.457],[-22.483,-167.602],[-23.17,-175.841],[-28.237,-175.926]),
    crossing([-53,-147],[-63.684,-158.427],[-62.116,-168.151],[-52.124,-167.886],[-53.212,-178.684],[-53.19,-184.738],[-42.344,-184.862]),
    crossing([111,-80],[119,-82],[137,-86],[157,-93],[169,-97.411],[169,-107]),
    crossing([169,-105],[162.12,-106.673],[155.457,-106.617],[154.165,-117.227],[157.741,-121.006],[157.836,-128.455],[146.271,-137]),
    crossing([169,-105],[180.417,-105.887],[186.048,-108.172],[185.611,-120.312],[180.171,-124.763],[160.491,-124.129],[157.741,-121.006]),
  ]
}
