import {face} from '../frelsers/site'
import type {Frame} from '../geometry'

type Rig='skiff'|'tender'|'dipping'|'lighter'|'laid'|'ketch'|'coaster'|'sloop'|'brig'|'bark'|'timber'|'drying'
type Tie=(quay:Frame,u:number,rig:Rig,length:number,ink:number,settings?:{reverse?:boolean,angle?:number,gap?:number})=>void

export function wildersBerths(tie:Tie){
  // The bridges limit this side of the island to lighters and rowing boats.
  const canal=face(145.42,139.59,253.22,149.02)
  tie(canal,9.78,'lighter',11.52,5,{angle:.021})
  tie(canal,51.63,'lighter',11.124,7,{angle:-.043,reverse:true,gap:3.71})
  tie(canal,96.45,'lighter',13.28,1,{reverse:true,angle:.026})
  const sheds=face(253.22,149.02,480.24,166.92)
  tie(sheds,58.21,'skiff',6.82,1,{angle:.07})
  tie(sheds,94.53,'lighter',12.22,6,{reverse:true})
  tie(sheds,105.14,'skiff',5.92,4,{angle:-.042})
  tie(sheds,166.17,'lighter',12.77,3,{angle:.02})
  tie(sheds,212.72,'skiff',6.24,5,{reverse:true})
  const skins=face(480.24,166.92,571.36,174.11)
  tie(skins,14.261,'lighter',11.93,2,{angle:-.022})
  tie(skins,39.789,'skiff',6.37,7,{reverse:true,angle:.078})
  tie(skins,58.371,'lighter',13.24,0,{reverse:true})
  const sailLoft=face(160.39,285.65,144.03,181.97)
  tie(sailLoft,8.429,'skiff',5.53,7,{angle:-.041})
  tie(sailLoft,32.313,'lighter',10.43,4,{reverse:true})
  tie(sailLoft,47.671,'skiff',6.12,3,{angle:.043})

  // Keep the mouths of the two ways clear for launching and hauling.
  const yard=face(173.95,366.59,160.39,285.65)
  tie(yard,12.12,'coaster',14.2,0,{angle:.021})
  tie(yard,33.18,'tender',6.84,5,{angle:-.042})
  tie(yard,69.43,'skiff',6.52,3,{angle:.04})
  tie(face(200.51,369.6,178.68,373.27),11.35,'sloop',15.74,2,{reverse:true})
  tie(face(262.02,360.15,235.79,364.67),13.75,'brig',19.12,0,{angle:.024})
  const careen=face(254.22,287.47,262.02,360.15)
  tie(careen,17.35,'laid',13.88,1,{reverse:true,angle:-.016})
  tie(careen,49.12,'ketch',17.24,4,{reverse:true})
  const factor=face(317.33,350.06,304.36,275.64)
  tie(factor,16.62,'brig',22.94,2,{angle:.019})
  tie(factor,42.33,'lighter',14.67,1,{reverse:true})
  tie(factor,66.31,'dipping',6.88,6,{angle:.039})

  // Two bows to the open harbour, square rigs alongside in the inner ports.
  const wilder=face(363.65,340.04,327.75,347.25)
  tie(wilder,8.32,'timber',28.644,6,{angle:-.037})
  tie(wilder,25.39,'bark',29.78,0,{angle:.013})
  tie(face(400.8,331.93,363.67,340.16),19.71,'brig',23.28,3,{reverse:true})
  const kroyer=face(392.94,268.59,400.8,331.93)
  tie(kroyer,10.48,'lighter',13.05,1)
  tie(kroyer,27.56,'drying',7.51,0,{reverse:true})
  tie(kroyer,46.94,'ketch',17.76,3,{angle:.031})
  tie(face(388.72,234.58,392.94,268.59),10.08,'skiff',6.412,5)
  const company=face(477.18,319.79,463.82,217.98)
  tie(company,20.44,'brig',23.83,6,{reverse:true,angle:.017})
  tie(company,43,'tender',7.64,5,{angle:-.12,gap:2.85})
  tie(company,65.6,'coaster',16.12,2,{angle:.027})
  tie(company,89.43,'lighter',14.44,1,{reverse:true})
  tie(face(509.71,313.51,477.18,319.79),16.31,'bark',27.41,4,{angle:-.044})
  const whalers=face(507.19,243.42,509.71,313.51)
  tie(whalers,14.17,'sloop',16.71,5,{reverse:true,gap:4.15})
  tie(whalers,42.86,'brig',20.91,2)
  tie(face(520.05,308.83,527.06,244.98),34.98,'lighter',11.11,4,{angle:-.025})
  tie(face(583.23,175.6,551.72,302.87),52.14,'ketch',14.46,6,{angle:.021})
}
