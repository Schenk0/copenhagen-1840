import {promenade} from '../company'
import {circuits,errands} from '../errands'
import {onDuty} from '../holmen/yard/exterior'
import {morning,path,pt,pumpBay} from './site'

function cure(){
  onDuty(pt(217.186,3.319),pt(219.426,3.073),1,'tend')
  onDuty(pt(217.289,6.419),pt(219.259,6.38),10,'talk')
  onDuty(pt(219.368,6.371),pt(217.289,6.419),9,'browse')
  onDuty(pt(219.286,2.911),pt(217,3.239),4,'watch')
  onDuty(pt(220.222,2.258),pt(219.486,3),17,'talk')

  onDuty(pt(224.973,2.827),pt(226.302,2.327),15,'browse')
  onDuty(pt(231.979,2.944),pt(234.562,2.57),4,'watch')
  onDuty(pt(234.596,2.517),pt(231.979,2.944),8,'talk')
  onDuty(pt(241.171,1.836),pt(242.364,2.501),3,'tend')
  onDuty(pt(246.599,6.779),pt(246.017,7.916),18,'talk')
  onDuty(pt(245.717,7.562),pt(246.599,6.779),5,'watch')
  onDuty(pt(258.996,5.173),pt(257,5),4,'talk')
  onDuty(pt(258.633,3.969),pt(258.996,5.173),6,'watch')

  // One short turn in the gallery, another on the garden paths.
  promenade(path([220.328,4.234],[225.635,3.983],[240.978,4.027],[250.254,4.012],
    [252.439,4.587],[251.729,5.573],[245.712,5.559],[227.782,5.745],[221.301,5.69]),68,[
    {at:6.11,clothes:[16]},{at:37.66,clothes:[4]},{at:55.16,clothes:[9]}
  ])
  promenade(morning,145,[
    {at:4.6,clothes:[5,9],pause:[53,9.3]},
    {at:26,clothes:[15]},
    {at:39,clothes:[18,4],pause:[128,12.1]},
    {at:61,clothes:[2,5]},
    {at:87,clothes:[6]},
    {at:104.9,clothes:[14,8],pause:[14,7.4]},
    {at:133.6,clothes:[16,3]},
  ])
  onDuty(pt(242.738,13.314),pt(241.988,13.992),5,'watch')
  onDuty(pt(241.38,13.534),pt(242.738,13.314),9,'talk')
  onDuty(pt(228.469,12.508),pt(228.788,13.647),16,'talk')
  onDuty(pt(228.782,13.879),pt(228.429,12.616),10,'watch')
  onDuty(pt(209.81,10.886),pt(208.848,11.413),1,'watch')
  onDuty(pt(208.848,11.413),pt(209.81,10.886),3,'talk')
}

function muster(){
  for(let i=0;i<6;i++)for(const v of [10.569,12.013]){
    const x=149.699+1.412*i
    onDuty(pt(x,v),pt(x,6.773),12,'sentry')
  }
  onDuty(pt(152.528,8.678),pt(153.767,10.436),13,'talk')
  onDuty(pt(147.227,8.861),pt(150.813,11.897),13,'watch')
  onDuty(pt(179.957,11.658),pt(181.983,7.159),12,'sentry')
  onDuty(pt(115.214,11.458),pt(114.737,10.255),13,'talk')
  onDuty(pt(114.737,10.255),pt(115.214,11.458),12,'watch')
  onDuty(pt(53.606,2.78),pt(50.948,7.141),12,'sentry')
  onDuty(pt(191.538,1.83),pt(189.339,-1.685),12,'sentry')
  errands(path([66.168,7.177],[71.524,3.429],[94.361,3.158],[122.377,3.257],[161.815,3.496],
    [166.127,5.897],[162.608,7.411],[150.84,6.993],[137.462,7.163],[105.711,10.289],
    [72.748,10.799]),[12,12,12,12,12,12])
  for(const [i,t] of circuits[circuits.length-1].walkers.entries()){
    t.pace=1.233
    t.offset=1.671*i+18
  }
}

export function morningCall(){
  cure()
  muster()
  onDuty(pt(pumpBay-1.534,.96),pt(pumpBay,.81),3,'tend')
  onDuty(pt(pumpBay+1.603,-1.34),pt(pumpBay+.869,-1.221),1,'tend')
}
