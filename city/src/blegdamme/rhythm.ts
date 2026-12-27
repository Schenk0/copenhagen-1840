import {at,strikeN,strikeX} from './site'

export const sheetAt=at(0,0)
export const strikeAt=at(strikeX,strikeN)
export const cycle=10.681
// Two tosses, a pause to ease out the creases and a lighter last shake.
export const snaps=[2.943,4.742,8.527] as const
export const blows=[.683,1.416,2.109,3.892,4.581,5.209,7.283,8.011,8.772,9.43] as const
