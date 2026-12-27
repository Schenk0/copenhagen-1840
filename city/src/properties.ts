import plots from '../data/plots.json'
import sites from '../data/landmarks.json'
import type {P} from './geometry'

// Number the original houses first so a new site never repaints unrelated streets.
const omit=new Set(sites.flatMap(s=>s.omit))
export const propertyLines=plots as [string,P[]][]
export const numberedHouses=propertyLines.filter(([id])=>!omit.has(id)).map(([key,p],seed)=>[key,p,seed] as const)
