import {along,type P} from '../geometry'
import {mid} from '../palace/castlePlan'
import {gallery,point} from '../palace/plan'

export const barouche=along(point(46.13,-57.42),point(54.13,-56.41))
export const exchangeStop=along([245.442,139.761],[253.122,143.116])
const road=(...places:P[])=>places.map(v=>point(...v))
const arch=gallery.x

// Traffic fans out between the bridge and the two entrances. Several
// lines converge under the gate, then separate as the coaches turn.
export const palaceTracks:P[][]=[
  road([-91.36,20.574],[-78.26,14.173],[-59.71,12.321],[-32.61,14.521],[4.12,17.793],
    [33.37,17.128],[46.37,15.51],[53.83,11.46],[56.76,5.31],[mid,-4.58]),
  road([127.933,14.603],[102.93,11.672],[80.81,10.412],[69.26,11.001],
    [60.64,8.225],[57.394,4.12],[mid,-5.413]),
  road([-71.67,15.796],[-49.323,15.837],[-14.64,18.897],[18.8,20.54],[54.13,21.28],
    [82.47,27.773],[95.48,33.673],[107.31,38.104]),
  road([-56.79,11.313],[-37.35,8.477],[-27.81,5.331],[-22.32,.55],[arch,-6.76],
    [arch,-12.629],[-22.37,-28.337],[-29.297,-44.876],[-42.012,-60.576]),
  road([mid,-21],[56.831,-30.33],[53.88,-37.028],[44.11,-42.803],[37.839,-49.223],
    [38.173,-53.516],[42.32,-57.183],[46.13,-57.42],[56.412,-56.293],[68.213,-58.56],
    [73.126,-66.42],[66.723,-76.611],[59.181,-81.64],[mid,-89.039],[mid,-111]),
  road([mid,-23],[57.36,-32.468],[58.271,-46.412],[57.841,-68.341],[56.781,-85.321],
    [mid,-94.057],[mid,-108.56],[55.028,-116.948]),
  // The coach pulls off the through lane by the exchange. A second set
  // of ruts follows Holmens Bro towards the naval church.
  [[194,123],[213,127],[227,133],exchangeStop.point(-7,0),exchangeStop.point(0,0),
    exchangeStop.point(7,0),[269,153],[279,163],[296,174]],
  [[194,137],[206,123],[215,110],[221,102],[225,97]],
  [[240,78],[247,71],[263,65],[276,61],[294,52],[310,41],[329,29]]
]
