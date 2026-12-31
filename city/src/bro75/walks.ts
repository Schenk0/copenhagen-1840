import {promenade} from '../company'
import {along,dist,type P} from '../geometry'
import {bridges} from '../world'
import {centre} from './site'

function crossing(i:number){
  const [x,z,u,v]=bridges[i],a:P=[x,z],b:P=[u,v]
  return {p:along(a,b).point,l:dist(a,b)}
}

// A morning count on Knippelsbro in 1848 found 1,200 to 1,500 people
// an hour. Each party traverses the lift twice in a complete circuit.
export function bridgeTraffic(){
  const {p,l}=crossing(6),m=centre(l)
  const forenoon=[
    p(-15.48,-1.34),p(-11.63,-1.92),p(1,-2.43),p(9,-2.59),p(23,-2.434),p(34,-2.566),
    p(m-10.5,-1.949),p(m-6.94,-1.107),p(m-4,-.997),p(m+4,-.94),p(m+6.84,-1.131),
    p(m+11,-2.151),p(71,-2.524),p(84,-2.413),p(l,-2.48),p(l+6.7,-2.78),
    p(l+10.5,-3.96),p(l+12.65,-3.39),p(l+12.36,-1.94),p(l+9,-.35),p(l+5,1.58),
    p(l,2.38),p(78,2.592),p(67,2.371),p(m+10.86,1.874),p(m+6.78,1.112),
    p(m+4,.986),p(m-4,.963),p(m-6.95,1.114),p(m-11,2.152),p(26,2.58),p(13,2.416),
    p(1,2.564),p(-9.784,2.341),p(-14.65,1.515),p(-16.27,.316)
  ]
  promenade(forenoon,196,[
    {at:3.71,clothes:[3]},{at:8.83,clothes:[8,19]},{at:16.42,clothes:[7]},
    {at:29.46,clothes:[6]},{at:35.81,clothes:[2,11]},{at:41.03,clothes:[4]},
    {at:55.46,clothes:[1]},{at:62.54,clothes:[8]},{at:74.95,clothes:[5,9]},
    {at:91.88,clothes:[4]},{at:97.74,clothes:[3]},{at:101.57,clothes:[7,6]},
    {at:115.12,clothes:[2]},{at:122.39,clothes:[10]},{at:128.15,clothes:[5]},
    {at:141.23,clothes:[8]},{at:150.17,clothes:[3,17]},{at:162.79,clothes:[11]},
    {at:168.56,clothes:[7]},{at:182.49,clothes:[10,19]},{at:187.69,clothes:[4]},
    {at:200.03,clothes:[9]},{at:207.15,clothes:[8]},{at:212.84,clothes:[6,5]},
    {at:225.73,clothes:[11]},{at:229.59,clothes:[2]},{at:236.71,clothes:[7]}
  ])

  // Eckersberg shows groups right across the narrower crossing. They
  // turn on the quays, leaving the raised toll bar free on the east.
  const {p:q,l:end}=crossing(7)
  promenade([
    q(-12,-1),q(-9,-1.527),q(0,-1.322),q(26,-.953),q(48,-1.475),q(75,-1.15),
    q(96,-.95),q(118,-1.54),q(139,-1.373),q(end,-1.218),q(end+1.921,-.814),
    q(end+3.642,.653),q(end+4.01,3.86),q(end+3.718,7.603),q(end+2.446,7.953),
    q(end+1.565,6.294),q(end+1.438,3.234),q(end,1.273),
    q(135,.849),q(117,1.473),q(90,1.367),q(66,1.128),q(40,1.576),q(7,1.253),
    q(0,1.441),q(-8,1.277),q(-11.49,1.042),q(-12.72,.23)
  ],286,[
    {at:8.69,clothes:[5]},{at:30.54,clothes:[19,2]},{at:43.125,clothes:[3]},
    {at:67.41,clothes:[7]},{at:99.67,clothes:[8,11]},{at:141.41,clothes:[4]},
    {at:166.54,clothes:[9]},{at:174.63,clothes:[8]},{at:214.175,clothes:[3,5]},
    {at:234.18,clothes:[7]},{at:262.47,clothes:[6]},{at:298.41,clothes:[11,19]},
    {at:330.623,clothes:[3]}
  ])
}
