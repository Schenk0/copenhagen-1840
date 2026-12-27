import {random} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import {street} from './site'

type Cover='jordan'|'fumars'|'fischer'|'bruguier'|'monod'|'rose'|'rust'|'pale'|'grey'
function slab(x:number,n:number,w:number,d:number,kind:Cover='grey'){
  return {x,n,w,d,kind,foot:rectangle(street,x-w/2,x+w/2,n-d/2,n+d/2)}
}

// The French plan places A3 on Gothersgade. Rows F to O run up
// Rosenborggade, with the numbers increasing away from the church.
// Dimensions below are from the surviving covers. Row spacing is inferred.
export const graves=[
  slab(11.947,-3.515,1.15,1.93,'rust'), // A3, Richebourg
  slab(-2.844,-23.536,.97,1.95,'monod'),slab(-5.557,-23.573,.94,1.45),
  slab(-6.48,-27.963,.95,1.62),
  slab(2.139,-31.37,1.07,1.88,'bruguier'),slab(-3.286,-31.695,1.12,2.16),
  slab(-5.043,-31.37,1.27,1.93,'rose'),slab(-6.48,-31.37,.76,1.67,'jordan'),
  slab(-5.425,-34.147,1.42,2.08,'rose'),slab(-7.108,-34.147,1.14,1.89,'rose'),
  slab(-1.48,-36.832,.52,.84,'pale'),slab(-3.14,-36.832,1.235,1.875),
  slab(-4.33,-39.512,1.57,2.245,'fumars'),
  // The German Urtegaard stones face the other way.
  slab(15.468,-40.701,1.445,2.07,'fischer'),slab(6.498,-40.326,1.25,1.44,'rust'),
]

// Suggest other occupied plots with a mixture of low, worn stones,
// leaving the unmarked ground and footpaths open.
const rnd=random(1797)
const rows:[number,number[]][]=[
  [-3.515,[15.032,13.539,4.42,2.906,1.356,-.092]],
  [-5.788,[10.377,8.243,6.449,4.651,2.796,1.065]],
  [-8.102,[14.736,12.884,10.84,8.983,.074,-1.376]],
  [-10.368,[.754]],[-12.538,[3.411]],
  [-16.96,[-2.462,-.671]],[-23.536,[-1.412,-4.24]],
  [-25.665,[-1.644,-4.762]],[-27.946,[-1.424,-2.945,-4.57]],
  [-34.147,[1.989,-1.665,-3.548]],[-36.832,[-6.392,-7.698]],
  [-39.512,[1.28,-.291,-1.801,-6.047,-7.408]],
  [-4.189,[20.404,23.955,25.89,27.761,29.568]],
  [-6.794,[20.653,22.404,25.746,27.839,30.117]],
  [-9.237,[23.02,24.974,28.76,30.584]],[-11.791,[27.461,29.36,31.315]],
  [-40.597,[4.409,10.554,12.425,13.909,20.581,22.133,26.541]],
]
for(const [n,line] of rows)for(const x of line){
  const dye=rnd()
  graves.push(slab(x,n+.104*(rnd()-.5),.733+rnd()*.41,1.39+rnd()*.49,
    dye<.16?'rust':dye<.349?'pale':'grey'))
}
