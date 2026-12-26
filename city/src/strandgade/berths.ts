import {face} from '../frelsers/site'
import type {Frame} from '../geometry'
type Rig='skiff'|'tender'|'dipping'|'lighter'|'drying'
type Tie=(quay:Frame,u:number,rig:Rig,length:number,ink:number,settings?:{reverse?:boolean,angle?:number,gap?:number})=>void
export function strandgadeBerths(tie:Tie){
  // The bridges limit this side to small boats and lighters.
  const quay=face(-28.28,136.03,97.97,136.36)
  tie(quay,25.39,'skiff',6.144,3,{angle:.018})
  tie(quay,44.747,'lighter',11.866,5,{reverse:true})
  tie(quay,63.804,'skiff',5.876,7,{angle:-.089})
  tie(quay,85.26,'lighter',13.141,4)
  tie(quay,99.99,'lighter',11.931,1,{reverse:true,angle:.024})
  tie(quay,115.91,'skiff',5.943,0)
  tie(face(97.97,136.36,122.59,143),13.58,'lighter',12.22,6,{reverse:true})
  const cut=face(125.78,162.46,146.31,287.647)
  tie(cut,15.383,'skiff',5.915,1,{angle:.026})
  tie(cut,39.49,'lighter',11.87,2)
  tie(cut,74.06,'skiff',5.588,0,{reverse:true})
  tie(cut,98.33,'lighter',10.641,3,{reverse:true,angle:.017})

  const hospital=face(256.98,115.66,166.37,115.18)
  tie(hospital,9.52,'lighter',11.79,4,{reverse:true})
  tie(hospital,28.124,'skiff',6.123,2,{angle:-.08})
  tie(hospital,60.381,'skiff',6.613,6)
  tie(hospital,71.051,'skiff',5.728,0,{reverse:true,angle:.06})

  const canal=face(312.1,120.66,284.84,118.08)
  tie(canal,9.778,'lighter',12.917,3,{angle:-.026})
  tie(canal,21.492,'skiff',6.177,1,{reverse:true})
  tie(face(284.84,118.08,256.71,116.81),17.84,'lighter',10.92,0,{reverse:true})
  const east=face(330.91,49.22,312.1,120.66)
  tie(east,15.72,'lighter',12.114,4)
  tie(east,48.271,'lighter',13.824,2,{reverse:true,angle:.025})
  tie(east,63.611,'skiff',6.191,5,{angle:-.018})

  // Beyond the low bridge, skiffs tending the outer bank.
  const basin=face(363.19,-29.68,359.74,32.95)
  tie(basin,10.122,'skiff',6.716,3,{angle:.047})
  tie(basin,42.15,'skiff',5.633,7,{reverse:true})
  tie(face(324.44,-36.89,342.29,-33.54),8.56,'skiff',6.158,1,{reverse:true})
  tie(face(342.64,-32.32,359.9,-30.16),10.613,'dipping',6.477,2)
  tie(face(372.78,34.12,379.42,-26.4),25.526,'skiff',6.098,4,{reverse:true,angle:-.044})
  const south=face(388.8,-45.59,432.61,-38.04)
  tie(south,14.48,'drying',7.388,0)
  tie(south,34.947,'skiff',5.672,1,{reverse:true})
  const outer=face(432.61,-38.04,508.43,-23.94)
  tie(outer,9.336,'skiff',5.426,3,{angle:.04})
  tie(outer,36.75,'tender',7.088,6)
  tie(outer,67.546,'skiff',6.558,7,{reverse:true})
  tie(face(522.35,-1.53,607.98,11.88),35.64,'skiff',6.175,3)
  const office=face(437.35,128.14,382.02,124.75)
  tie(office,11.827,'lighter',12.483,2)
  tie(office,27.315,'skiff',6.177,5,{angle:.042})
  tie(face(445.29,48.87,437.35,128.14),43.786,'lighter',13.178,6,{reverse:true})
  tie(face(508.29,54.17,445.29,48.87),21.663,'lighter',11.964,1)
  tie(face(515.43,125.93,521.18,60.18),30.671,'skiff',6.133,3,{reverse:true})
}
