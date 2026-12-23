import type {District} from '../district'
import {pt,path} from '../frelsers/site'
import {look} from '../gates/site'
import {sites} from './site'

export const christian:District={
  sites,
  visits:[
    look('Søkvæsthuset',pt(178.26,145.587),pt(158.478,100.237),5.233,
      'Across the water stands the former naval hospital. By 1840 the sick had moved to Nyboder. Families, pensioners and prisoners shared the old establishment on the canal.'),
    look('Baadsmandsstræde',pt(104.815,18.066),pt(113.1,70.73),3.985,
      'The long red wing of the naval establishment faces the street. Beyond its garden wall, the sentry at the newly built barracks looks out over the open ground.'),
    look('Søkvæsthusets Have',pt(200.792,71.5),pt(216.14,3),2.91,
      'Sterm’s plan divides these grounds into rectangular garden plots. Walk between the beds to the gap in the fence. The crops and the spacing of the trees are imagined.'),
    look('Ny Artillerikaserne',pt(130.928,-122.49),pt(150.913,-144.612),5.961,
      'Much of this land was undeveloped. The artillery moved here only a few years ago. Horses occupy the ground floor of the yellow brick barracks.'),
    look('Hambros Plads',pt(305.63,31.261),pt(292.534,75.226),4.399,
      'The chimneys belong to Joseph Hambro’s steam mill. The works here on the former Bodenhoffs Plads processed rice brought into Copenhagen by sea.')
  ],
  passages:[
    path([96.4,109.06],[123.24,109.74],[123.44,90.227],[130.21,65.66],[181.293,64.341]),
    path([100.504,87.173],[105.47,12.473],[113.626,-66.312],[120.352,-143.636],
      [132.805,-142.87],[164.138,-127.539],[170.697,-99.779]),
    path([116.046,-33.219],[228.172,-32.477],[272.102,-32.461])
  ]
}
