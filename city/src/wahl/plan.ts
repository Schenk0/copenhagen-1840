import type {District} from '../district'
import {look} from '../gates/site'
import {wahl} from '../shopfront'

const {pt,rect,floor,entry,level,blocked,flight,w,depth}=wahl
export const counter={l:4.29,r:10.64,n:-6.17,d:.824,y:floor+.965}
export const reading={x:8.82,n:-1.933,w:2.962,d:1.04,y:floor+.804}
const arrive=[pt(entry.x,1.98),pt(entry.x,-1.427),pt(entry.x,-2.98)]
const orders=pt(5.908,-4.418),binding=pt(3.47,-4.03),books=pt(7.938,-3.703)

export const bookshop:District={
  sites:[],level,flight,blocked,
  visits:[
    look('Wahlske Boghandling',orders,pt(7.327,-6.683),floor+1.285,
      'The lettering above the windows is just visible in a photograph of the square from 1840. The year’s directory puts a bookshop here at Ulfeldts Plads 118. Come round to the counter and meet the clerk. The rooms and the people inside are imagined.',floor),
    look('Hos Bogbinderen',binding,pt(1.571,-2.212),floor+1.253,
      'The owner of the business, Jac. Fr. Milo, was a master bookbinder. A book might leave a shop like this one in a thin paper wrapper. Its owner could choose the boards, the leather and the lettering on the spine.',floor),
    look('Bøger i Vinduet',books,pt(8.621,-2.037),floor+1.042,
      'Before the first sheet came off the press a publisher could take names for a new book. Readers could sign up here for Grundtvig’s history of modern times in 1838. The titles on display are drawn from his notices and printed books.',floor)
  ],
  passages:[
    [...arrive,orders],[...arrive,pt(5.019,-4.018),binding],[...arrive,books],
    [orders,pt(3.234,-5.43),pt(2.187,-6.584)],
    [orders,pt(8.98,-4.595),pt(11.25,-4.93),pt(11.25,-6.966)]
  ]
}

wahl.walls.push(
  rect(.269,.884,-8.501,-3.809),
  rect(2.964,w-.256,-8.501,-depth+.59),
  rect(w-.899,w-.212,-8.51,-1.237),
  rect(counter.l,counter.r,counter.n-counter.d/2,counter.n+counter.d/2),
  rect(reading.x-reading.w/2,reading.x+reading.w/2,reading.n-reading.d/2,reading.n+reading.d/2),
  rect(2.84,4.32,-3.18,-2.31),rect(1.47,2.88,-3.07,-1.34),
  rect(9.985,10.614,-7.988,-6.903)
)
