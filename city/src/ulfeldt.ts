import { frame } from './geometry'

// Approximate sightline through the square, fitted to the cadastral corners
// in Berner pp. 151–153. The pillar falls left of centre on the 1840 plate.
export const marketAngle = 0.724
export const marketAxis = frame([-188.73, -241.05], Math.cos(marketAngle), Math.sin(marketAngle))

// Position the dealer and the inspection point on the same board.
export const dealerStall=[2.91,-2.36,95,3.8,2.4] as const
const [east,north,degrees,,depth]=dealerStall
const angle=marketAngle+degrees*Math.PI/180
const counter=frame(marketAxis.point(east,north),Math.cos(angle),Math.sin(angle))
export const picture=frame(counter.point(0,depth/2),counter.dx,counter.dz)

// Bay counts and rebuilding dates follow the property records and the
// view, using 1806 plot numbers. Dimensions and colours are estimates.
// Heights here end at the eaves. Attic rooms are built into the roof.
export type House = [
  bays: number, floors: number, eaves: number, plinth: number,
  paint: number, tile: number, door: number, roof: 'hip' | 'gable' | 'plain' | 'dormers' | 'pediment',
  rise: number
]

const square: Record<number, House> = {
  97: [6, 4, 14.28, 1.10, 0xdbcba7, 0x8c4026, 0, 'dormers', 4.54],
  98: [7, 4, 14.13, 1.17, 0xb5b7a3, 0x9c5035, 6, 'dormers', 4.84],
  99: [4, 3, 11.74, 1.23, 0xddaa5b, 0x634637, 0, 'hip', 4.65],
  100: [4, 3, 10.77, .97, 0xcee0d1, 0x924531, 3, 'dormers', 4.06],
  101: [2, 5, 15.95, 1.19, 0xf0deb1, 0x8b3c23, 0, 'plain', 3.78],
  102: [4, 5, 15.95, 1.19, 0xf0deb1, 0x8b3c23, 3, 'dormers', 3.78],
  103: [4, 4, 13.42, 1.02, 0xc49953, 0x724436, 0, 'dormers', 4.36],
  104: [6, 2, 8.67, 1.12, 0xe9c177, 0x984427, 4, 'gable', 5.19],
  105: [4, 4, 12.70, .92, 0xd8b387, 0x914932, 3, 'pediment', 4.29],
  106: [5, 3, 11.31, .88, 0xd7945a, 0xa44626, 4, 'gable', 5.29],
  107: [4, 4, 12.49, .85, 0xe0b961, 0x86422e, 3, 'gable', 4.14],
  108: [4, 3, 10.15, .95, 0xbb623e, 0x7d3824, 0, 'gable', 4.68],
  109: [4, 3, 10.82, 1.23, 0xd4c19e, 0x914e31, 0, 'plain', 5.2],
  110: [4, 3, 10.11, 1.03, 0x994634, 0x973b23, 3, 'gable', 4.57],
  111: [4, 3, 10.32, 1.04, 0xd2a05d, 0x984522, 0, 'gable', 4.93],
  112: [7, 3, 10.67, 1.18, 0xe5c284, 0x904629, 0, 'gable', 5.38],
  // The loft over the two storeys of No. 113 did not become a full
  // third floor until 1852. Its gable and red ochre are conjectural.
  113: [9, 2, 8.94, 1.14, 0xb76e47, 0x75392a, 7, 'gable', 5.54],
  114: [6, 3, 11.37, 1.21, 0xf1dfbf, 0x603a30, 1, 'hip', 4.74],
  117: [11, 3, 10.88, 1.08, 0xc0ad8e, 0x795044, 2, 'dormers', 4.59],
  118: [8, 3, 12.21, 1.035, 0xd3a05b, 0x823822, 3, 'gable', 4.54],
  119: [5, 4, 13.45, 1.13, 0xf1ecdc, 0x46322d, -1, 'hip', 4.74],
}

// Two of the wider plots return into a side street and two others have
// a second house facing the next street. Keep those frontages distinct.
export function ulfeldtHouse(key: string, x: number, z: number) {
  if (!key.startsWith('Frimands:')) return
  const lot = Number(key.slice(9))
  if (lot === 103 && z > -190 || lot === 107 && z > -220 || lot === 106 && x > -165) return
  const row = square[lot]
  if (!row) return
  const [bays, floors, h, base, color, tile, door, roof, rise] = row
  if (lot === 119 && x > -148) return {lot, bays, floors, h, base, color, tile, door: 3, roof: 'plain' as const, rise:4.19}
  if (lot === 99 && x < -220) return {lot, bays: 7, floors, h, base, color, tile, door: 5, roof, rise}
  if (lot === 112 && x < -220) return {lot, bays: 6, floors, h, base, color, tile, door, roof: 'dormers' as const, rise}
  return {lot, bays, floors, h, base, color, tile, door, roof, rise}
}
