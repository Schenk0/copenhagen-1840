import type {Study} from './casts'

type Stand={study:Study;x:number;d:number;w:number;l:number;h:number;angle:number}
const {PI}=Math

// Compare the wide, pale pedestals in Rasmussen’s view with the narrower
// individual stands under the busts in the adjoining cabinets.
export const collection:Stand[]=[
  {study:'KAS838',x:-5.284,d:1.381,w:1.137,l:1.073,h:.913,angle:.253},
  {study:'KAS255',x:-1.951,d:1.363,w:1.193,l:1.069,h:.932,angle:.123},
  {study:'KAS35',x:2.069,d:1.579,w:1.138,l:1.224,h:.829,angle:-.259},
  {study:'KAS199',x:5.342,d:1.497,w:1.176,l:1.015,h:1.024,angle:-.338},
  {study:'KAS2118',x:5.338,d:11.176,w:1.338,l:1.219,h:1.079,angle:PI+.019},
  {study:'KAS518',x:1.933,d:11.31,w:.934,l:.944,h:1.072,angle:PI+.218},
  {study:'KAS1513',x:-1.977,d:11.251,w:.833,l:.876,h:1.349,angle:PI-.713},
  {study:'KAS335',x:-5.339,d:11.39,w:.639,l:.634,h:1.458,angle:PI+.217},
  {study:'KAS275',x:-8.017,d:9.537,w:.641,l:.628,h:1.317,angle:PI*.591},
  {study:'KAS615',x:-8.013,d:3.413,w:.61,l:.626,h:1.416,angle:PI*.464},
  {study:'KAS2120',x:7.827,d:5.773,w:.979,l:1.723,h:1.036,angle:-PI*.5}
]
