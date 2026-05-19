import type { BirthData } from './birthData'

export const staticReferenceProfile = {
  date: '1999-05-28',
  label: 'May 28, 1999',
}

export function isStaticReferenceProfile(birthData: BirthData) {
  return birthData.date === staticReferenceProfile.date
}
