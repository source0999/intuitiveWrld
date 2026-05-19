import { useEffect, useRef, useState } from 'react'

type BirthDateInputProps = {
  value: string
  onChange: (value: string) => void
  ariaLabel?: string
}

function formatIsoDateForDisplay(value: string) {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) return value

  return `${match[2]}/${match[3]}/${match[1]}`
}

function formatDateDigits(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 8)
  const month = digits.slice(0, 2)
  const day = digits.slice(2, 4)
  const year = digits.slice(4, 8)

  if (digits.length <= 2) return month
  if (digits.length <= 4) return `${month}/${day}`
  return `${month}/${day}/${year}`
}

function toIsoDate(value: string) {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
  if (!match) return null

  const [, month, day, year] = match
  const date = new Date(Number(year), Number(month) - 1, Number(day))
  const isValid =
    date.getFullYear() === Number(year) &&
    date.getMonth() === Number(month) - 1 &&
    date.getDate() === Number(day)

  return isValid ? `${year}-${month}-${day}` : null
}

function BirthDateInput({ value, onChange, ariaLabel = 'Birth date' }: BirthDateInputProps) {
  const [displayValue, setDisplayValue] = useState(() => formatIsoDateForDisplay(value))
  const lastSyncedValue = useRef(value)

  useEffect(() => {
    if (value !== lastSyncedValue.current) {
      lastSyncedValue.current = value
      setDisplayValue(formatIsoDateForDisplay(value))
    }
  }, [value])

  const handleChange = (nextValue: string) => {
    const formatted = formatDateDigits(nextValue)
    setDisplayValue(formatted)

    if (!formatted) {
      lastSyncedValue.current = ''
      onChange('')
      return
    }

    const isoDate = toIsoDate(formatted)
    if (isoDate) {
      lastSyncedValue.current = isoDate
      onChange(isoDate)
    }
  }

  return (
    <input
      type="text"
      value={displayValue}
      onChange={(event) => handleChange(event.target.value)}
      inputMode="numeric"
      placeholder="MM/DD/YYYY"
      aria-label={ariaLabel}
      autoComplete="bday"
      maxLength={10}
    />
  )
}

export default BirthDateInput
