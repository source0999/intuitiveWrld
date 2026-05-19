export type BirthPlaceDetails = {
  id: string
  label: string
  city: string
  region: string
  country: string
  latitude: number
  longitude: number
  timezone: string
  aliases?: string[]
}

export type BirthData = {
  name: string
  date: string
  time: string
  place: string
  placeDetails: BirthPlaceDetails | null
}

export const defaultBirthData: BirthData = {
  name: '',
  date: '',
  time: '',
  place: '',
  placeDetails: null,
}

export const birthDataStorageKey = 'intuitive-wrld.birth-data'

export function normalizeBirthData(value: Partial<BirthData> | null | undefined): BirthData {
  const birthData = { ...defaultBirthData }

  if (!value) return birthData

  Object.entries(value).forEach(([key, fieldValue]) => {
    if (fieldValue !== undefined) {
      Object.assign(birthData, { [key]: fieldValue })
    }
  })

  return {
    ...birthData,
    placeDetails: birthData.placeDetails ?? null,
  }
}
