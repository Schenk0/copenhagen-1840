import {errands} from '../../errands'
import {onDuty} from '../../holmen/yard/exterior'
import {dress} from '../../models'
import {stand} from '../../placement'
import type {YardWork} from '../../wing'
import {north} from '../fronts'
import {at} from '../garden/plan'
import {easel} from './easel'
import {students} from './students'

export function pupils(work:YardWork){
  students()
  const first=easel(work,at(-38.724,82.48),at(-36.36,74.59))
  const place=stand(first)
  place('stool',1.031,-.292,.31)
  dress(first)('books',1.031,.438,-.292,.23,.816)
  onDuty(at(-39.917,82.922),at(-38.536,81.934),6,'watch')
  onDuty(at(-35.047,72.382),at(-42.316,69.331),12,'sentry')
  onDuty(at(-39.612,55.161),at(-39.949,56.238),5,'talk')
  onDuty(at(-39.949,56.238),at(-39.612,55.161),2,'talk')
  onDuty(at(-35.474,62.871),at(-35.383,63.594),19,'watch')
  onDuty(at(-35.383,63.594),at(-35.474,62.871),8,'talk')

  easel(work,at(-2.238,100.319),at(-8.19,98.01),true)
  stand(north)('chest',-4.654,-102.092,1.428,.844)
  dress(north)('books',-4.436,.394,-102.138,.274,.884)

  // A line of students turns in from the square. Others leave by
  // the canal, where it is still possible to follow one to the gate.
  errands([
    at(-41.974,47.176),at(-35.763,42.885),at(-25.124,41.152),
    at(-9.633,40.923),at(-5.016,42.15),at(-4.182,46.337),at(-4.087,52.623),
    at(-3.991,60.227),at(-1.252,65.374),at(-2.871,69.721),
    at(-11.177,70.013),at(-21.378,70.186),at(-28.488,70.025),at(-35.982,69.844),
    at(-40.759,69.231),at(-43.611,66.129),at(-43.017,54.947)
  ],[5,3,2,10,5,4,19,3,5],1.035)
  errands([
    at(-17.481,59.633),at(-12.293,57.092),at(.332,57.319),at(7.637,58.239),
    at(9.522,61.039),at(9.791,70.527),at(8.899,80.341),at(5.769,82.793),
    at(-10.221,82.615),at(-17.447,80.412),at(-18.865,76.117),at(-19.244,68.811)
  ],[3,5,2,3],.899)
}
