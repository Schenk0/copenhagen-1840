import {line,turn} from '../faelled/site'
import {frame,type P} from '../geometry'

// The main grass track passes south of this group. Keep both of its
// footways open between the long avenue and the gallops.
export const common=frame([-886,-1778.4],1,0)
export const at=common.point
export const friends=at(-4.347,1.41)
export const rug=turn(common,-9.285,-.564,-.345)
export const trunk=at(-10.376,.564)
export const boy=at(3.564,.193)

export const lunch=at(-9.581,-4.133)
export const track:P=[-888,-1771]
export const close=at(2.317,-2.867)
export const reply=at(1.789,4.039)
export const approach:P[]=[[-912.4,-1746.8],...line(common,[-18.4,-23.8],[-14.093,-18.462],
  [-11.986,-14.327],[-11.217,-10.433],[-9.994,-7.635]),lunch]
export const company:P[]=[lunch,...line(common,[-7.484,-4.754],[-5.48,-5.536],[-3.861,-6.654]),
  track,...line(common,[.422,-6.013],[1.797,-4.194]),close,
  ...line(common,[1.912,-.888],[1.807,1.121]),reply]
export const onward:P[]=[reply,...line(common,[4.791,3.636],[7.86,2.669],[12.325,-.479],[18.344,-2.862]),
  [-862.8,-1773.8],[-806.6,-1799.2]]
