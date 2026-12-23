import {errands} from '../../errands'
import {onDuty} from '../../holmen/yard/exterior'
import {theatre} from './plan'

export function theatregoers(){
  const q=theatre.point
  onDuty(q(9.651,4.562),q(10.646,3.966),2,'talk')
  onDuty(q(10.729,3.893),q(9.443,4.711),10,'talk')
  onDuty(q(10.851,4.914),q(9.249,4.688),19,'watch')
  onDuty(q(-5.539,12.363),q(-4.818,11.599),14,'talk')
  onDuty(q(-4.779,11.503),q(-5.62,12.294),2,'wait')
  // Porters can follow the old bank of Holmens Kanal to the back
  // of the theatre, and pass between the coach and the front doors.
  errands([
    q(-19.1,-54.113),q(-16.937,-47.245),q(-16.802,-32.12),q(-17.038,-13.216),
    q(-16.421,-1.62),q(-12.841,4.553),q(-6.984,8.243),q(-1.013,9.043),
    q(5.326,8.779),q(12.306,6.136),q(19.821,9.014),q(23.731,14.971),
    q(22.604,20.894),q(15.137,21.413),q(4.611,19.112),q(-5.138,20.077),
    q(-14.647,19.547),q(-21.412,13.376),q(-23.819,1.24),
    q(-23.196,-17.214),q(-22.211,-36.451),q(-22.946,-48.339)
  ],[3,8,2,5,6,9,1,7,10,5,3,2,11],1.158,[0])
}
