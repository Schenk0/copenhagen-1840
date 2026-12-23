import {side} from './site'

export function pitch(x:number,n:number,a:number){
  return side(x,n,Math.cos(a),Math.sin(a))
}

export const birds=[
  {f:pitch(-107.572,24.342,-.294),outfit:15,customer:11,goose:true,raised:false},
  {f:pitch(-103.931,25.284,.155),outfit:18,customer:0,goose:false,raised:true},
  {f:pitch(-100.632,25.556,.029),outfit:14,customer:7,goose:true,raised:true},
  {f:pitch(-96.824,25.432,-.194),outfit:17,customer:0,goose:false,raised:false},
  {f:pitch(-93.021,24.511,-.295),outfit:16,customer:3,goose:true,raised:false},
  {f:pitch(-94.229,.412,.153),outfit:9,customer:8,goose:true,raised:true},
  {f:pitch(-90.611,.892,.184),outfit:14,customer:0,goose:false,raised:false},
  {f:pitch(-86.783,1.594,.247),outfit:18,customer:7,goose:false,raised:true},
]

export const carts=[
  {f:pitch(-116.682,9.43,-1.618),coat:1,load:'wicker'},
  {f:pitch(-113.921,-2.445,-.311),coat:2,load:'bundles'},
  {f:pitch(-103.161,-4.519,.25),coat:4,load:'tubs'},
  {f:pitch(-90.383,32.01,2.966),coat:0,load:'bundles'},
  {f:pitch(-119.096,29.921,-.189),coat:3,load:'wicker'},
] as const

export const pumps=[
  pitch(-103.156,33.755,-1.204),
  pitch(-95.751,-11.073,1.262),
]
