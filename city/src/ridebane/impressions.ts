import {texture} from '../surfaces'
import relief from '../../assets/details/hovspor.webp'

// Keep the impression the same size in the school, the yard and the
// lunge ring. The blue channel includes shade under the displaced sand.
export const impressions={value:texture(relief)}
export const shoePrints=`
  uniform sampler2D impressions;
  vec3 hoofRelief(vec2 metres){
    return texture2D(impressions,metres/4.8).rgb-.502;
  }
`
