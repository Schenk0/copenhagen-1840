import type {District} from '../district'
import {look} from '../gates/site'
import {path,pt,sites} from './site'

export const borgergade:District={
  sites,
  visits:[
    look('Fra Dronningens Tværgade',pt(27.217,51.555),pt(48.183,52.557),2.011,
      'Long plots reach from Store Kongensgade almost to the opposite street. Step through this little gate to follow a possible route among their side houses.'),
    look('I Haven',pt(47.479,38.896),pt(44.132,26.313),1.346,
      'The city still had room for gardens between its houses. These fruit trees, hotbeds and lean-to are an interpretation of a sheltered corner.'),
    look('Karetmagerens Port',pt(82.782,107.338),pt(85.267,94.494),4.101,
      'Two houses, each five bays wide, front a deep property. There are two yards behind them. Look for the wheels beyond the second arch.'),
    look('Hos Karetmageren',pt(87.055,65.942),pt(92.375,75.951),1.884,
      'Peter Vilhelm Eckert owned these premises. Wheelwrights, apprentices and their neighbours lived remarkably close to the work of making carriages.'),
    look('I Hjulmagerens Gaard',pt(81.974,42.446),pt(71.582,38.488),1.741,
      'A wheel, even early in its making, took more than one wood. In this imagined rear shop the smith is preparing ironwork beside the turner.'),
    look('Mellem Vasketøjet',pt(121.313,32.126),pt(108.19,40.213),1.764,
      'Beyond the arch the shared yard has become the washroom. Across the lane the upper stories still catch the morning sun.'),
    look('Haandværkerfrisen',pt(151.617,105.456),pt(149.913,97.177),5.231,
      'Theophilus Hansen drew the frieze of this new house in 1837. Eight figures with tools recall the trades of Peter Johannes Kretz. Try the gateway below.'),
    look('Mecanicus Kretz’ Gaard',pt(156.644,51.712),pt(151.139,44.216),1.653,
      'Kretz was a joiner, machine builder and water master. Come close to see a pump tried out. The machine is an interpretation, and its trial is imagined.'),
    look('Borgersiden',pt(161.183,15.419),pt(146.582,21.061),1.571,
      'These cottages and working plots stand behind the narrow Borgergade houses. The low gate opposite the timber leads back to the machine shop.'),
    look('Ved Hedemanns Huse',pt(214.585,80.847),pt(212.598,55.614),4.561,
      'Sugar refiner C. Hedemann built two fine houses on the street in the 1830s. The stores and cooperage here suggest the business behind that wealth.'),
    look('Ved Fustagerne',pt(189.286,23.01),pt(191.784,18.447),2.163,
      'The deep lot narrowed behind the street houses. Casks like these carried raw sugar from Caribbean plantations worked by enslaved people.'),
    look('Trøstens Bolig',pt(274.914,21.099),pt(270.791,19.408),3.222,
      'Admiral Winterfeldt helped found this house in Hoppenslænge in 1805. Craftspeople and labourers could rent rooms here at a modest rate.'),
    look('Gaarden i Hoppenslænge',pt(250.672,19.608),pt(236.385,18.188),1.567,
      'Winterfeldt’s first building stood on a former garden plot. Its appearance and the adjoining household courts are reconstructed by analogy.'),
    look('Mellem Lindene',pt(241.574,51.196),pt(246.611,72.171),2.34,
      'Leave the workshops for the garden path. The other end leads through a carriage arch back onto Store Kongensgade.')
  ],
  passages:[
    path([7,51.62],[27.87,51.62],[35.683,51.671],[48.132,53.561],[49.154,51.181],[49.154,42.664],
      [48.067,37.99],[48.017,20.584],[56.81,19.034],[56.81,-7]),
    path([50.8,102],[50.8,82.272],[51.328,64.77],[48.132,53.561]),
    path([83.665,102],[83.665,79.18],[86.669,61.171],[86.669,43.727],[83.524,34.565],[79.981,24.471],
      [79.981,12.266],[92.169,11.917],[92.169,-6.736]),
    path([121.434,102],[121.434,78.118],[118.974,57.112],[111.533,54.465],[111.454,33.559],
      [124.921,32.443],[125.103,19.779],[135.161,12.276],[135.161,-6]),
    path([149.944,104],[149.944,66],[149.784,55.615],[157.374,53.174],[157.602,33.05],
      [157.602,23.613],[158.453,10.448],[158.453,-6]),
    path([212.844,103],[212.844,80.277],[212.462,56.937],[212.462,45.782],[212.608,38.873],
      [218.607,35.812],[218.409,26.421],[204.188,25.741],[187.651,26.818],[187.651,39.979]),
    path([187.578,-6.76],[187.651,12.61],[187.651,26.818]),
    path([242.871,102],[242.871,84.112],[242.871,56.731],[248.572,50.282],[253.718,46.116],
      [256.97,40.358],[257.224,23.133],[258.243,19.268],[275.772,19.268]),
    path([258.243,19.268],[247.219,19.196],[228.464,21.876],[228.749,32.792],[227.959,34.775],[218.607,35.812])
  ]
}
