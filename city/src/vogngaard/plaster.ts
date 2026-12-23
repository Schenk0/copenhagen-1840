import {masonry} from '../siding'

// Rain has reached the uncovered wall heads and the old joist sockets.
// The plaster breaks back to the same brickwork used on the other houses.
const limewash=masonry.onBeforeCompile
export const stripped=masonry.clone()
stripped.userData.outdoors=true
stripped.onBeforeCompile=(shader,renderer)=>{
  limewash.call(stripped,shader,renderer)
  shader.fragmentShader=shader.fragmentShader.replace('float abraded=smoothstep',`
      float lifts=abs(height-5.936);
      float eaves=smoothstep(7.97,10.614,height+1.282*flaws+.332*streaks);
      float sockets=1.-smoothstep(.107,.543,lifts+.251*(streaks-.473));
      float crumbled=.338+.128*(1.-leaks)+.201*(.636-pitsAt)+.157*(.411-flaws);
      edge=max(edge+.147*eaves,crumbled+.232*eaves+.146*sockets+.114*damp);
      edge+=.069*sin(p.x*1.471+3.46*patches+height*.347)+.097*(.483-streaks);
      float abraded=smoothstep`)
    .replace('vec3(.883,.539,.385)','vec3(1.256,.786,.491)')
}
