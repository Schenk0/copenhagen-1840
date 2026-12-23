import type {District} from '../district'
import {pt,path} from '../frelsers/site'
import {look} from '../gates/site'
import {sites} from './site'

export const wilders:District={
  sites,
  visits:[
    look('Wilders Bro',pt(143.822,295.017),pt(179.113,284.253),5.617,
      'The bridge from Strandgade reaches a shipyard on reclaimed ground. A little way round the canal, the sailmaker’s half-timbered gable dates back to the days of the yard’s founder, Andreas Bjørn.'),
    look('Wilders Plads',pt(212.641,313.852),pt(202.49,343.492),7.114,
      'Ships left the ways stern first. Two slips cut deep into this quay on the old maps. The ship under construction is an interpretation of the trade here.'),
    look('Wilders Pakhus',pt(295.861,262.117),pt(328.049,303.166),7.237,
      'Between the masts, the tall lifting doors mark the floors of the storehouse that Carl Wilder had built in the 1760s.'),
    look('Grønlandske Handels Plads',pt(443.651,201.44),pt(487.285,245.547),10.251,
      'A warehouse with twenty-three bays stands between the basins. The ships of the Royal Greenland Trade carried supplies north and returned with cargoes including sealskins and oil.'),
  ],
  passages:[
    path([194.719,291.274],[206.746,300.628],[212.641,313.852],[210.471,328.912],[216.671,348.776],[217.312,358.641]),
    path([278.542,266.614],[295.861,262.117],[310.015,265.211],[313.681,282.311],[319.981,315.462],[327.941,339.526]),
    path([143.822,295.017],[165.377,290.614],[182.68,292.234],[217.53,285.532],[239.718,281.334],
      [245.379,305.231],[247.42,347.121]),
    path([166.815,289.744],[168.682,271.431],[179.914,270.185],[184.752,240.419],[182.372,222.514],[172.77,217.841],[162.128,164.025]),
    path([239.718,281.334],[278.542,266.614],[297.517,230.684],[347.038,235.477],
      [372.816,230.482],[429.894,213.119],[443.651,201.44],[456.461,204.245],[462.828,208.549],[542.371,214.953],[574.545,207.282],[577.76,183.38]),
  ],
}
