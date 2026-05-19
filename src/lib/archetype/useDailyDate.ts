import { useEffect, useState } from 'react'

const dailyDateParam = 'dailyDate'
const dailyDatePattern = /^\d{4}-\d{2}-\d{2}$/

type DailyDateState = {
  date: Date
  key: string | null
}

function parseDailyDate(value: string | null): DailyDateState {
  if (!value || !dailyDatePattern.test(value)) return { date: new Date(), key: null }

  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day, 12)

  return {
    date: Number.isNaN(date.getTime()) ? new Date() : date,
    key: value,
  }
}

function readUrlDailyDate() {
  if (typeof window === 'undefined') return { date: new Date(), key: null }

  return parseDailyDate(new URLSearchParams(window.location.search).get(dailyDateParam))
}

export function useDailyDate() {
  const [dailyDate, setDailyDate] = useState(readUrlDailyDate)

  useEffect(() => {
    const handlePopState = () => {
      const nextDailyDate = readUrlDailyDate()

      setDailyDate((currentDailyDate) => {
        if (currentDailyDate.key === null && nextDailyDate.key === null) return currentDailyDate
        if (currentDailyDate.key === nextDailyDate.key) return currentDailyDate

        return nextDailyDate
      })
    }

    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  return dailyDate.date
}
