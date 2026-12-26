import type {Wing} from '../courts'
import {house,lot,pt,route} from '../frederiksstad/site'
import {look} from '../gates/site'
import type {P} from '../geometry'

// Retain the survey's street lines. In a few places the gate falls
// close to the end of the house instead of on its axis.
function entry(b:Wing,x:number,span=3.248):Wing{
  return {...b,gate:[x,x,span]}
}

export const birth=[
  entry(house(156.84,10.251,141.118,10.251,11.156),2.581),
  entry(house(179.562,10.251,156.84,10.251,11.156),19.784),
  house(198.128,10.251,179.562,10.251,12.729,3.456),
  entry(house(168.527,49.368,141.183,49.368,7.194),13.716),
  house(197.86,49.368,175.978,49.368,7.194,3.274),
  house(141.163,21.407,141.163,49.341,6.422),
  house(168.543,21.407,168.543,56.562,7.397),
  house(197.864,49.347,197.864,22.996,5.879),
  house(141.176,56.604,141.176,72.114,7.331),
  house(197.864,69.128,197.864,56.604,6.181),
  house(174.98,68.238,162.45,68.238,6.417),
  house(127.157,43.917,127.157,65.547,6.042),
  house(127.259,115.686,127.259,146.26,6.877),
  house(132.46,80.531,150.742,80.531,6.871),
]
export const surgery=[
  house(148.287,174.738,172.618,174.738,16.186),
  house(141.726,174.738,148.287,174.738,4.212,3.612),
  house(172.618,174.738,179.113,174.738,4.212,3.612),
  house(179.116,174.611,197.926,174.611,10.323,3.238),
  house(181.133,139.846,181.133,156.188,13.13),
  house(154.924,153.39,165.965,153.39,5.537),
  house(141.761,125.916,154.873,125.916,6.179),
  house(179.044,133.395,167.674,133.395,6.377)
]
export const wardsAlm=[
  house(137.391,-10.575,148.039,-10.575,18.181),
  house(148.044,-11.074,179.613,-11.074,11.829,3.732),
  house(179.621,-10.208,193.991,-10.208,15.46),
  house(194.003,-11.074,225.571,-11.074,11.829,3.732),
  house(225.578,-10.575,236.091,-10.575,18.181),
  house(236.074,-28.954,236.074,-54.832,7.341),
  house(157.115,-36.328,137.461,-36.328,6.963),
  house(144.684,-41.622,144.684,-68.172,7.241),
  house(200.471,-54.265,173.325,-54.265,11.85),
  house(168.056,-58.768,157.452,-58.768,14.861),
  house(204.767,-71.948,226.212,-71.948,6.711),
  house(117.238,-31.852,117.238,-62.347,8.558)
]
export const library=[
  house(278.831,-10.729,298.103,-10.729,12.776),
  house(261.671,-10.774,278.811,-10.774,12.244,3.477),
  house(236.121,-10.614,261.655,-10.614,11.817),
  house(298.104,-23.549,298.104,-59.251,6.533),
  house(242.794,-22.468,242.794,-53.424,6.661),
  house(298.022,-92.174,277.098,-92.174,10.077),
  house(276.994,-92.174,236.112,-92.174,10.366,3.682),
  house(262.61,-38.927,245.361,-38.927,7.088),
  house(304.24,-39.41,304.24,-65.711,6.041),
]
export const cadets=[
  entry(house(317.616,174.638,341.667,174.638,13.516),3.124,3.628),
  house(342.213,158.792,342.213,141.792,9.186),
  house(318.168,140.871,318.168,157.361,8.681),
  house(319.774,128.531,341.71,128.531,8.947,3.522),
  house(356.594,10.058,317.815,10.058,10.486,3.427),
  house(317.817,20.671,317.817,43.811,8.422),
  house(356.474,45.674,356.474,20.568,6.881),
  house(356.474,101.778,356.474,73.881,7.521)
]
export const tavern:Wing[]=[
  {p:[pt(476.12,9.749),pt(454.379,9.749),pt(454.379,19.719),pt(466.767,19.719)],
    gate:[18.1,8.751,3.257]},
  {p:[pt(453.711,44.446),pt(477.42,12.641),pt(468.262,21.755),pt(448.08,44.435)]},
  {p:[pt(477.42,12.641),pt(476.12,9.749),pt(466.767,19.719),pt(468.262,21.755)]},
  house(408.755,9.879,387.893,9.879,10.649,3.287),
  {p:[pt(395.68,122.056),pt(409.772,103.116),pt(401.521,96.891),pt(387.208,115.482)],gate:[11.799,11.799,3.573]},
  house(357.846,61.751,357.846,93.61,7.314),
  house(366.234,98.368,366.234,122.561,5.117),
  house(375.514,115.732,389.393,104.883,6.279),
  house(373.627,22.347,373.627,45.316,6.878),
  house(418.521,54.835,418.521,22.598,6.576),
  house(420.934,29.178,435.119,29.178,6.632),
  house(387.413,42.823,387.413,22.334,6.197),
  house(416.534,64.673,398.633,88.676,5.361),
  house(441.717,42.373,441.717,22.178,6.574),
  house(359.821,52.763,389.542,52.763,7.37)
]

export const fences=[
  route([141.269,73.781],[141.269,56.471]),
  route([141.211,22.891],[141.211,33.557]),
  route([141.293,40.973],[141.293,49.406]),
  route([141.418,80.529],[141.418,120.723]),
  route([154.853,125.768],[157.736,125.768]),
  route([162.536,125.768],[198.232,125.768]),
  route([179.227,125.78],[179.227,139.068]),
  route([179.227,142.81],[179.227,164.592]),
  route([179.227,164.592],[179.227,174.527]),
  route([356.781,20.498],[356.781,57.315]),
  route([356.781,61.284],[356.781,152.391]),
  route([356.781,156.335],[356.781,174.552]),
  route([341.667,174.711],[346.37,174.711]),
  route([350.581,174.711],[356.29,174.711]),
  route([366.589,98.594],[372.562,98.594]),
  route([377.573,98.594],[383.237,98.594]),
  route([389.502,52.883],[395.733,52.883]),
  route([400.103,52.883],[412.237,52.883]),
  route([418.39,52.883],[434.669,52.883]),
  route([236.062,-54.82],[236.062,-63.467]),
  route([236.062,-68.819],[236.062,-81.623]),
  route([298.02,-59.29],[298.02,-66.537]),
  route([298.02,-70.54],[298.02,-82.09])
]

export const complexes=[
  lot('Fødselsstiftelsen',167.172,44.296,[143,144,145],birth,fences.slice(0,6)),
  lot('Kirurgisk Academie',160.435,161.746,[181,182],surgery,fences.slice(6,9)),
  lot('Almindelig Hospital',186.71,-18.761,[128],wardsAlm),
  lot('Det Classenske Bibliothek',288.5,-18.761,[129,130],library,fences.slice(19)),
  lot('Søcadet Academie',329.6,167.92,[183],cadets,fences.slice(9,14)),
  lot('Toldbodbørsen',462.613,17.483,[134,138,288],tavern,fences.slice(14,19))
]

const see=(name:string,at:P,toward:P,y:number,text:string)=>look(name,pt(...at),pt(...toward),y,text)
export const prospects=[
  see('Fødselsstiftelsen',[175.923,-3.641],[163.51,13.291],6.441,
    'The maternity and infant care foundations shared these houses. Behind the street doors are paved courts, stores and an orchard. Go through the paired carriage arches.'),
  see('Stiftelsens Have',[155.41,80.745],[172.824,108.556],2.119,
    'Beyond the kitchens and washing lines the ground opens among fruit trees. The beds, the planting and the route into the next yard are imagined.'),
  see('Kirurgisk Academie',[178.71,187.824],[156.674,173.539],7.375,
    'Academia Chirurgorum Regia. Behind Meyn’s seven bays stands an anatomical theatre. Students training here also saw hospital practice next door.'),
  see('Det catholske Capel',[183.136,129.564],[188.55,139.915],4.179,
    'An Austrian embassy chapel stood behind Bredgade. A replacement has been agreed. This view imagines the older, modest chapel still standing as preparations begin.'),
  see('Almindelig Hospital',[177.57,5.19],[200.935,-10.88],5.716,
    'A second great hospital fills the opposite side of the street. Here the city’s poor received shelter as well as care. Go through either gate towards the working yards.'),
  see('Fattigvæsenets Gaard',[170.182,-32.066],[187.031,-53.967],3.02,
    'Rations, firewood and clean linen had to come through here. One long building housed the poor law administration. The daily work and supplies shown here are reconstructed.'),
  see('Det Classenske Bibliothek',[270.21,6.11],[288.737,-10.729],6.281,
    'Eight columns mark a public library. General Classen left more than twenty thousand books, among them volumes of practical science. The library hall is upstairs.'),
  see('Søcadet Academie',[350.683,187.27],[327.418,175.092],6.818,
    'The naval cadets moved here in 1827. Their tall house and the trees above the wall can be seen in a drawing of the period. Enter by the garden gate.'),
  see('Kadethaven',[347.611,115.731],[328.813,91.494],5.849,
    'In this interpretation of the academy grounds the young men practise on a spar and work out angles ashore. Beyond the trees a gate leads back to Amaliegade.'),
  see('Toldbodbørsen',[454.232,-3.626],[477.414,13.658],7.091,
    'Between the customs house and the city, Hallander’s corner house draws diners as well as those with business at the port. The meal in the yard is imagined.'),
  see('Gjæstgivergaarden',[451.024,34.615],[449.189,24.073],1.813,
    'Horses and travellers could both find refreshment near the customs barrier. Follow the open way between the courtyard tables and the stables.')
]
export const shortcuts=[
  route([154.259,5],[154.259,27],[154.811,45],[154.811,74],[160,85],[160,137],[145,144],[145,180]),
  route([188.831,6],[188.831,31],[186.917,42],[188.171,69.333],[188.8,87.441],[160,97]),
  route([175.847,180.8],[175.847,141],[179.819,141],[179.819,161.951],[188.522,161.951],[188.522,180.77]),
  route([163.83,-7],[163.83,-30],[174,-34],[204.73,-34],[209.76,-28],[209.76,-6]),
  route([209.76,-29],[217.95,-50],[229.87,-66.235],[240,-66.235],[245,-68.914],[256.57,-68.914],[256.57,-97.47]),
  route([270.232,-5],[270.232,-31.293],[270.232,-68.914],[256.57,-68.914]),
  route([348.48,180],[348.48,113],[343.177,100],[343.177,58],[337.246,40.458],[337.246,7]),
  route([320.773,179.42],[320.773,159.353],[330.736,159.341],[330.736,114.471],[343.177,100]),
  route([343.177,58],[375.5,59.333],[398,59.333],[398.25,8.233]),
  route([398,59.333],[392,83],[393.274,105.447],[405.112,114.237]),
  route([458.02,6.253],[458.02,24.842],[457.3,31.266],[451.277,32.848],[444.132,40.033],[444.24,23.353])
]
