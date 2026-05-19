import { useEffect, useState } from 'react'
import { type BirthData, defaultBirthData, normalizeBirthData } from './birthData'
import { birthPlaceOptions, findBirthPlaceOption } from './placeSuggestions'

const birthDataParamMap = {
  date: 'birthDate',
  time: 'birthTime',
  place: 'birthPlace',
  placeId: 'birthPlaceId',
  placeLat: 'birthPlaceLat',
  placeLng: 'birthPlaceLng',
  placeTimezone: 'birthPlaceTimezone',
} as const

function readUrlPlaceDetails(searchParams: URLSearchParams) {
  const localPlace =
    birthPlaceOptions.find(
      (place) => place.id === searchParams.get(birthDataParamMap.placeId),
    ) ?? findBirthPlaceOption(searchParams.get(birthDataParamMap.place) || '')

  if (localPlace) return localPlace

  const label = searchParams.get(birthDataParamMap.place)
  const latitude = Number(searchParams.get(birthDataParamMap.placeLat))
  const longitude = Number(searchParams.get(birthDataParamMap.placeLng))
  const timezone = searchParams.get(birthDataParamMap.placeTimezone)

  if (!label || !Number.isFinite(latitude) || !Number.isFinite(longitude) || !timezone) {
    return null
  }

  const [city = label, region = '', country = ''] = label.split(',').map((part) => part.trim())

  return {
    id: searchParams.get(birthDataParamMap.placeId) || label.toLowerCase(),
    label,
    city,
    region,
    country,
    latitude,
    longitude,
    timezone,
  }
}

function readUrlBirthData() {
  const searchParams = new URLSearchParams(window.location.search)

  return normalizeBirthData({
    date: searchParams.get(birthDataParamMap.date) || undefined,
    time: searchParams.get(birthDataParamMap.time) || undefined,
    place: searchParams.get(birthDataParamMap.place) || undefined,
    placeDetails: readUrlPlaceDetails(searchParams),
  })
}

function getInitialBirthData() {
  if (typeof window === 'undefined') return defaultBirthData

  const urlBirthData = readUrlBirthData()
  const hasUrlBirthData = Object.values(birthDataParamMap).some((param) =>
    new URLSearchParams(window.location.search).has(param),
  )

  return hasUrlBirthData ? urlBirthData : defaultBirthData
}

function syncBirthDataToUrl(birthData: BirthData) {
  const url = new URL(window.location.href)

  Object.entries(birthDataParamMap).forEach(([key, param]) => {
    if (
      key === 'placeId' ||
      key === 'placeLat' ||
      key === 'placeLng' ||
      key === 'placeTimezone'
    ) {
      return
    }
    const value = birthData[key as 'date' | 'time' | 'place']
    if (value) {
      url.searchParams.set(param, value)
    } else {
      url.searchParams.delete(param)
    }
  })

  if (birthData.placeDetails) {
    url.searchParams.set(birthDataParamMap.placeId, birthData.placeDetails.id)
    url.searchParams.set(birthDataParamMap.placeLat, String(birthData.placeDetails.latitude))
    url.searchParams.set(birthDataParamMap.placeLng, String(birthData.placeDetails.longitude))
    url.searchParams.set(birthDataParamMap.placeTimezone, birthData.placeDetails.timezone)
  } else {
    url.searchParams.delete(birthDataParamMap.placeId)
    url.searchParams.delete(birthDataParamMap.placeLat)
    url.searchParams.delete(birthDataParamMap.placeLng)
    url.searchParams.delete(birthDataParamMap.placeTimezone)
  }

  window.history.replaceState({}, '', url)
}

export function useBirthData() {
  const [birthData, setBirthData] = useState<BirthData>(getInitialBirthData)

  useEffect(() => {
    syncBirthDataToUrl(birthData)
  }, [birthData])

  return [birthData, setBirthData] as const
}
