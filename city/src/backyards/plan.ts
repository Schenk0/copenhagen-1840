import type {District,Visit} from '../district'
import type {P} from '../geometry'

// These are reconstructed occupations. The map uses the actual shop
// positions, without assigning a biographical name or a historical address.
function scene(name:string,pos:P,angle:number,detail:string,pitch=.146):Visit{
  return {name,pos,angle,pitch,detail}
}

export const backyards:District={
  sites:[],passages:[],
  visits:[
    scene('Fuglehandleren',[-591.196,-26.647],-1.4706,
      'The first thing to catch your attention in this yard may be the birdsong. Look for the round cage behind the flower pots. The bird dealer is an imagined tenant.'),
    scene('Drejerens Værksted',[-638.051,92.217],-1.4106,
      'Follow the shavings along the ground to the lathe. The turner is working a short length of timber between two centres.'),
    scene('Pottemageren',[-336.579,-718.627],2.9708,
      'A lump of clay turns on the wheel. The pots resting on the shelves behind it are in different stages of drying.'),
    scene('Bogbinderen',[955.839,414.068],-.0408,
      'Peer past the screw of the press into the yard. Folded paper, a sewn book and a cover all pass across the binder’s bench.'),
    scene('Blaafarverens Gaard',[-237.738,-38.345],-1.3538,
      'Blue cloth hangs in the air behind two wooden vats. The yard gives the dyer somewhere to drain the fabric and hang it clear of the street.'),
    scene('Violinmageren',[710.507,710.071],-1.6616,
      'Cross the canal quarter to find an instrument maker’s bench. Compare the shape of the open body on the work surface with the finished instrument.'),
    scene('I Smedjen',[905.651,-314.371],-1.835,
      'Look for the fuel stored beside the forge. Here the smith has drawn a piece of iron from the coals and works at the anvil.'),
    scene('Uhrmageren',[413.782,-887.785],-1.8435,
      'Tall painted cases and a clock without a cabinet stand out in the morning light. These clocks have been brought out for the maker to inspect.'),
    scene('Vaskedag',[395.845,-851.453],-.3455,
      'A tub, a board and a line of shirts turn a shared courtyard into a wash house. The space in front of the line is needed to work and wring the linen.'),
    scene('Hønsegaarden',[308.279,-971.593],-1.9858,
      'A small pen sits against the wall of the back house. Watch the hens peck in the dirt beside the raised coop.',.264),
    scene('Ved Spinderokken',[-378.558,-539.385],-1.5458,
      'The large wheel drives a much smaller spindle. Beyond the seated spinner, folded lengths of cloth are airing on a wooden frame.',.178),
    scene('Rosenlysthuset',[-348.317,-392.752],-1.6953,
      'Look behind the trellised roses to see how little room lies between this private corner and the next building. The garden and its flower seller are imagined.',.10),
    scene('Hjulmanden',[351.653,-733.739],-2.0671,
      'Two wheels stand ready behind the trestles. A timber axle rests on the cross pieces where its ends can be trimmed to fit.'),
    scene('Bødkeren',[115.703,-207.33],-1.0337,
      'Walk round the open barrel. The curved staves are held in place by temporary hoops. Finished casks stand against the wall.'),
    scene('Vandposten i Gaarden',[363.249,-813.34],-1.8439,
      'Here the neighbours share a pump. Follow the little channel at its foot to see where the water runs onto the stones.'),
    scene('Pakhusets Regnskab',[323.255,-658.219],-.5011,
      'The top of a travelling chest serves as a desk while a consignment is checked. The space under the roof keeps the ledger out of the rain.'),
    scene('Snedkerens Bænke',[-720.872,-45.764],-1.3168,
      'Planks from the timber yard wait on two cross trestles. Walk between the bench and the shop windows and look for the pile of shavings.'),
    scene('Skriverens Bord',[-555.54,-52.273],.2488,
      'The clerk has set an ink well, quill and ledger on a board facing into the light. Writing and keeping accounts take place close to the goods.'),
    scene('Ved Vægten',[-14.748,-177.266],-.9488,
      'Food from the morning market is weighed and divided in the yard. The balance is small enough to fit on the end of the table.'),
    scene('Garnbøderen',[768.288,456.015],3.0479,
      'Steps away from the street, a net is stretched between stakes to find the broken meshes. A coil of line and a tub lie beside the mender.'),
    scene('Kurvemageren',[66.923,-497.225],3.0277,
      'Look at the contrast between the upright rods on the workbench and the woven baskets at its side. A visitor waits to speak to the maker.'),
    scene('Lærredshandelen',[-462.996,-433.965],-1.3531,
      'The colours of folded fabrics are easier to compare out in daylight. Here a length of cloth is measured along a narrow wooden rule.'),
    scene('Tønderne under Tag',[-631.963,-305.585],-.61322,
      'Look for a man bent over a barrel by the rear wall. Look back for a way between the sheds to the road. The workshop is imagined.',.038),
    scene('Ved Farvekarrene',[261.926,-608.038],1.27729,
      'Here the street is almost out of earshot. Cloth hangs above the wooden dye vats. Walk back along the length of the plot to hear the traffic again.',.038),
    scene('Pumpen bag Vimmelskaftet',[-269.836,-152.339],-1.24404,
      'A neighbour fills a bucket in front of a timber frame house. Cross from the cobbles into the passage and compare its width with the street outside.',.038),
    scene('Lærred i Amaliegade',[823.525,-510.875],-.80599,
      'A bolt of cloth lies across the table, with more folded on the shelves. We have imagined a way through the gardens from the prince’s household to this working yard.',.038),
    scene('Blomsterkonen paa Christianshavn',[638.093,615.459],-.57087,
      'Cut flowers and pots stand together in the sun, sheltered by the back of a tall house. Walk past the trellis to see the little beds between the sheds.',.038),
    scene('Under Tørrestangen',[968.318,616.893],1.92164,
      'Watch the spinner beneath the row of cloth. The treadle drives the wheel while her hands draw out the fibre. This yard is one possible use of the space behind the street.',.038),
    scene('Ved Vaskebaljen',[603.396,-500.232],-.88252,
      'A wash hangs out behind the tub. Notice the patches of shade from the neighbouring fruit trees.',.038),
    scene('Under Hjulmandens Tag',[717.423,806.939],1.03236,
      'A long timber axle rests on two trestles in the wheelwright’s shed. Look through the opening at the left for a way out to the street.',.038)
  ]
}
