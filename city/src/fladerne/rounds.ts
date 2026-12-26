import {errands} from '../errands'
import {grass,marsh,net,path,riders,saddle,sheep,spades,sun,tarps,wheel} from './site'

export function rounds(){
  errands(path(marsh,[-27,-7],[-13,-3],[-8,1],[-1,4],[12,7],[20,5],[17,-3],
    [5,-13],[-8,-11],[-24,-8]),[5,3,7,2],1.118,[1])
  errands([net.point(-35,-9),net.point(-25,-8),net.point(-7,-6),net.point(1,-8),
    tarps.point(-5,9),tarps.point(-10,1),tarps.point(-8,-8),tarps.point(5,-8),
    tarps.point(9,-3),tarps.point(8,4),tarps.point(1,6),net.point(4,-9),net.point(-12,-11)],
    [3,4,11,7,1],1.148,[0,3])
  errands([riders.point(9,-1),riders.point(16,-1.24),riders.point(29,-.18),
    saddle.point(-22,5),saddle.point(-7,6),saddle.point(3,10),saddle.point(11,10),
    saddle.point(12,-7),saddle.point(-6,-10),saddle.point(-24,-5),riders.point(28,-6),
    riders.point(18,-7),riders.point(9,-6)],[2,14,19,3,5],1.131)
  errands(path(spades,[-20,2],[-7,4.27],[4,4],[13,4],[17,-6],[5,-9],[0,-7],[-15,-9]),
    [4,7,3],1.124)
  errands(path(sheep,[-12,23],[-11,10],[-6,6],[0,6],[7,4],[12,7],[14,1],[15,-8],
    [-2,-10],[-17,-9],[-31,-2],[-28,11],[-19,15]),[1,9,7,19,4],1.036,[0])
  errands(path(wheel,[-11,13],[-9,4.131],[1,3.742],[10,3],[15,5],[21,11],[17,17],[2,11],[-4,8]),
    [3,19,7],1.151)
  errands([sun.point(-17,-2),sun.point(-14,4),sun.point(-3,6),sun.point(5,5),
    sun.point(12,4),[1728,966],[1754,949],[1729,972],sun.point(4,8),sun.point(-11,9)],
    [11,3,7],1.163,[2])
  errands(path(grass,[-13,3],[-1,5],[10,4],[19,0],[12,-9],[3,-12],[-12,-11],[-17,-6]),
    [1,4,3],1.181)
}
