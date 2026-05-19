import type { BirthPlaceDetails } from './birthData'
import type { findFromCityStateProvince as findFromCityStateProvinceType } from 'city-timezones'

type CityTimezoneResult = {
  city: string
  country: string
  province: string
  lat: number
  lng: number
  timezone: string
  pop?: number
  state_ansi?: string
}

export const birthPlaceOptions: BirthPlaceDetails[] = [
  {
    id: 'homewood-al-us',
    label: 'Homewood, Alabama, United States',
    city: 'Homewood',
    region: 'Alabama',
    country: 'United States',
    latitude: 33.4718,
    longitude: -86.8008,
    timezone: 'America/Chicago',
    aliases: ['homewood, alabama', 'homewood alabama', 'homewood, al'],
  },
  {
    id: 'birmingham-al-us',
    label: 'Birmingham, Alabama, United States',
    city: 'Birmingham',
    region: 'Alabama',
    country: 'United States',
    latitude: 33.5186,
    longitude: -86.8104,
    timezone: 'America/Chicago',
    aliases: ['birmingham, alabama', 'birmingham alabama', 'birmingham, al'],
  },
  {
    id: 'montgomery-al-us',
    label: 'Montgomery, Alabama, United States',
    city: 'Montgomery',
    region: 'Alabama',
    country: 'United States',
    latitude: 32.3792,
    longitude: -86.3077,
    timezone: 'America/Chicago',
  },
  {
    id: 'mobile-al-us',
    label: 'Mobile, Alabama, United States',
    city: 'Mobile',
    region: 'Alabama',
    country: 'United States',
    latitude: 30.6954,
    longitude: -88.0399,
    timezone: 'America/Chicago',
  },
  {
    id: 'atlanta-ga-us',
    label: 'Atlanta, Georgia, United States',
    city: 'Atlanta',
    region: 'Georgia',
    country: 'United States',
    latitude: 33.749,
    longitude: -84.388,
    timezone: 'America/New_York',
  },
  {
    id: 'new-york-ny-us',
    label: 'New York, New York, United States',
    city: 'New York',
    region: 'New York',
    country: 'United States',
    latitude: 40.7128,
    longitude: -74.006,
    timezone: 'America/New_York',
  },
  {
    id: 'los-angeles-ca-us',
    label: 'Los Angeles, California, United States',
    city: 'Los Angeles',
    region: 'California',
    country: 'United States',
    latitude: 34.0522,
    longitude: -118.2437,
    timezone: 'America/Los_Angeles',
  },
  {
    id: 'chicago-il-us',
    label: 'Chicago, Illinois, United States',
    city: 'Chicago',
    region: 'Illinois',
    country: 'United States',
    latitude: 41.8781,
    longitude: -87.6298,
    timezone: 'America/Chicago',
  },
  {
    id: 'houston-tx-us',
    label: 'Houston, Texas, United States',
    city: 'Houston',
    region: 'Texas',
    country: 'United States',
    latitude: 29.7604,
    longitude: -95.3698,
    timezone: 'America/Chicago',
  },
  {
    id: 'phoenix-az-us',
    label: 'Phoenix, Arizona, United States',
    city: 'Phoenix',
    region: 'Arizona',
    country: 'United States',
    latitude: 33.4484,
    longitude: -112.074,
    timezone: 'America/Phoenix',
  },
  {
    id: 'london-england-gb',
    label: 'London, England, United Kingdom',
    city: 'London',
    region: 'England',
    country: 'United Kingdom',
    latitude: 51.5072,
    longitude: -0.1276,
    timezone: 'Europe/London',
  },
  {
    id: 'toronto-on-ca',
    label: 'Toronto, Ontario, Canada',
    city: 'Toronto',
    region: 'Ontario',
    country: 'Canada',
    latitude: 43.6532,
    longitude: -79.3832,
    timezone: 'America/Toronto',
  },
  {
    id: 'paris-fr',
    label: 'Paris, France',
    city: 'Paris',
    region: 'Ile-de-France',
    country: 'France',
    latitude: 48.8566,
    longitude: 2.3522,
    timezone: 'Europe/Paris',
  },
  {
    id: 'tokyo-jp',
    label: 'Tokyo, Japan',
    city: 'Tokyo',
    region: 'Tokyo',
    country: 'Japan',
    latitude: 35.6762,
    longitude: 139.6503,
    timezone: 'Asia/Tokyo',
  },
]

export const birthPlaceSuggestions = birthPlaceOptions.map((place) => place.label)

function normalizeSearchValue(value: string) {
  return value.trim().toLowerCase().replace(/\s*,\s*/g, ' ').replace(/\s+/g, ' ')
}

function slugifyPlace(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function cityResultToBirthPlace(result: CityTimezoneResult): BirthPlaceDetails {
  const region = result.province || result.state_ansi || ''
  const labelParts = [result.city, region, result.country].filter(Boolean)
  const label = labelParts.join(', ')

  return {
    id: slugifyPlace(`${result.city}-${region}-${result.country}-${result.lat}-${result.lng}`),
    label,
    city: result.city,
    region,
    country: result.country,
    latitude: result.lat,
    longitude: result.lng,
    timezone: result.timezone,
  }
}

function localPlaceMatches(place: BirthPlaceDetails, normalizedValue: string) {
  const haystack = [
    place.label,
    `${place.city} ${place.region}`,
    `${place.city} ${place.region} ${place.country}`,
    ...(place.aliases ?? []),
  ].map(normalizeSearchValue)

  return haystack.some((candidate) => candidate.includes(normalizedValue))
}

function dedupePlaces(places: BirthPlaceDetails[]) {
  const seen = new Set<string>()

  return places.filter((place) => {
    const key = `${place.city}|${place.region}|${place.country}|${place.timezone}`.toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function searchLocalBirthPlaces(value: string, limit = 8) {
  const normalizedSearch = normalizeSearchValue(value)

  if (normalizedSearch.length < 2) return []

  const localMatches = birthPlaceOptions.filter((place) =>
    localPlaceMatches(place, normalizedSearch),
  )

  return dedupePlaces(localMatches).slice(0, limit)
}

export async function searchBirthPlaces(value: string, limit = 8) {
  const normalizedValue = value.trim().toLowerCase()
  const normalizedSearch = normalizeSearchValue(value)

  if (normalizedSearch.length < 2) return []

  const localMatches = searchLocalBirthPlaces(value, limit)
  const cityTimezones = await import('city-timezones')
  const findFromCityStateProvince =
    cityTimezones.findFromCityStateProvince as typeof findFromCityStateProvinceType
  const cityMatches = findFromCityStateProvince(normalizedValue)
    .slice()
    .sort((first, second) => (second.pop ?? 0) - (first.pop ?? 0))
    .map(cityResultToBirthPlace)

  return dedupePlaces([...localMatches, ...cityMatches]).slice(0, limit)
}

export function findBirthPlaceOption(value: string) {
  const normalizedValue = value.trim().toLowerCase()

  return (
    birthPlaceOptions.find(
      (place) =>
        place.label.toLowerCase() === normalizedValue ||
        place.aliases?.some((alias) => alias.toLowerCase() === normalizedValue),
    ) ?? null
  )
}
