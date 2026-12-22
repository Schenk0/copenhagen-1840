import {along} from './geometry'

// Sommerfeldt's 1839 soundings define the edges. U runs towards the open
// square, N towards the warehouse. Individual berths are conjectural.
export const woodQuay=along([411,208],[304,169])
export const eastQuay=along([502,240.33],[423,214])
export const timberBerths=[
  {u:12.48,length:17.44,ink:6,angle:-.029},
  {u:21.05,length:16.71,ink:1,angle:-.056},
  {u:38.26,length:21.54,ink:5,angle:.034},
  {u:50.19,length:19.97,ink:3,angle:.021},
  {u:61.89,length:18.44,ink:1,angle:-.032},
  {u:76.19,length:22.31,ink:4,angle:-.018},
  {u:88.91,length:17.86,ink:7,angle:.04},
  {u:103.75,length:19.88,ink:1,angle:.006}
]

export const nyboersBerths=[
  {u:16.3,length:20.5,ink:1,angle:-.026},
  {u:35.6,length:19.74,ink:2,angle:.041},
  {u:52.26,length:17.91,ink:4,angle:.078},
  {u:70.15,length:22.48,ink:5,angle:.027}
]
export const approachBank=along([310,152],[241.09,101.97])
