import { useEffect, useState } from 'react'
import type { BirthPlaceDetails } from '../../lib/archetype/birthData'
import {
  findBirthPlaceOption,
  searchBirthPlaces,
  searchLocalBirthPlaces,
} from '../../lib/archetype/placeSuggestions'

type BirthPlaceInputProps = {
  value: string
  placeDetails: BirthPlaceDetails | null
  onChange: (value: string, placeDetails: BirthPlaceDetails | null) => void
}

function BirthPlaceInput({ value, placeDetails, onChange }: BirthPlaceInputProps) {
  const [searchResults, setSearchResults] = useState<BirthPlaceDetails[]>(() =>
    searchLocalBirthPlaces(value),
  )
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    let isActive = true
    const localResults = searchLocalBirthPlaces(value)
    setSearchResults(localResults)

    if (value.trim().length < 2) {
      setIsSearching(false)
      return () => {
        isActive = false
      }
    }

    setIsSearching(true)
    const searchTimer = window.setTimeout(() => {
      searchBirthPlaces(value)
        .then((results) => {
          if (!isActive) return

          setSearchResults(results)

          const exactMatch = results.find(
            (place) => place.label.toLowerCase() === value.trim().toLowerCase(),
          )

          if (exactMatch && placeDetails?.id !== exactMatch.id) {
            onChange(exactMatch.label, exactMatch)
          }
        })
        .finally(() => {
          if (isActive) setIsSearching(false)
        })
    }, 180)

    return () => {
      isActive = false
      window.clearTimeout(searchTimer)
    }
  }, [placeDetails?.id, value])

  const handleChange = (nextValue: string) => {
    onChange(nextValue, findBirthPlaceOption(nextValue))
  }

  const handleSelect = (place: BirthPlaceDetails) => {
    onChange(place.label, place)
  }

  return (
    <div className="place-input-stack">
      <input
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        onInput={(event) => handleChange(event.currentTarget.value)}
        placeholder="City, region"
        list="birth-place-suggestions"
        autoComplete="off"
      />
      <datalist id="birth-place-suggestions">
        {searchResults.map((place) => (
          <option key={place.id} value={place.label} />
        ))}
      </datalist>
      {searchResults.length > 0 && (
        <div className="place-results" aria-label="Birth place search results">
          {searchResults.map((place) => (
            <button key={place.id} type="button" onClick={() => handleSelect(place)}>
              <span>{place.label}</span>
              <small>{place.timezone}</small>
            </button>
          ))}
        </div>
      )}
      <p className={placeDetails ? 'place-resolution resolved' : 'place-resolution'}>
        {placeDetails
          ? `${placeDetails.timezone} | ${placeDetails.latitude.toFixed(4)}, ${placeDetails.longitude.toFixed(4)}`
          : isSearching
            ? 'Searching cities...'
            : 'Search a city, then select a result to lock timezone and coordinates.'}
      </p>
    </div>
  )
}

export default BirthPlaceInput
