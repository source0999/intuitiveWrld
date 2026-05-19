import { expect, test, type Page } from '@playwright/test'
import {
  calculateDailyAlignment,
} from '../../src/lib/archetype/calculateDailyAlignment'
import {
  calculateMoonPhase,
  getMoonPhaseDirection,
  getMoonPhaseName,
  getMoonPhaseVisualKey,
} from '../../src/lib/archetype/calculateMoonPhase'

const homewoodUrl =
  '/?birthPlace=Homewood%2C+Alabama%2C+United+States&birthPlaceId=homewood-al-us&birthTime=05%3A57&birthDate=1999-05-28'

const homewoodAspectsUrl = `${homewoodUrl}&dashboardTab=astrology&birthChartSection=aspects`

const responsiveProfileUrl =
  '/?birthDate=1990-01-15&birthTime=12%3A30&birthPlace=New%20York%2C%20NY%2C%20USA&birthPlaceLat=40.7128&birthPlaceLng=-74.0060&birthPlaceTimezone=America%2FNew_York'

const responsiveWidths = [360, 375, 390, 414, 430, 768, 1024, 1440]

const responsiveDesignRoutes = [
  {
    label: 'Daily Overview',
    url: `${responsiveProfileUrl}&dailyDate=2026-05-19`,
    expectedText: 'Waxing Crescent',
  },
  {
    label: 'Birth Chart',
    url: `${responsiveProfileUrl}&dashboardTab=astrology&birthChartSection=metrics`,
    expectedText: 'Your Chart Pattern',
  },
  {
    label: 'Human Design',
    url: `${responsiveProfileUrl}&dashboardTab=human-design`,
    expectedText: 'MVP Boundary',
  },
  {
    label: 'Life Path',
    url: `${responsiveProfileUrl}&dashboardTab=life-path`,
    expectedText: 'Life Path',
  },
]

const mexicoUrl =
  '/?birthPlace=Mexico+City%2C+Distrito+Federal%2C+Mexico&birthTime=14%3A30&birthDate=2001-11-12'

async function expectNoHorizontalOverflow(page: Page) {
  const layoutStatus = await page.evaluate(() => {
    const rightOverflow = Array.from(document.querySelectorAll('body *'))
      .filter((element) => {
        const rect = element.getBoundingClientRect()
        return rect.width > 0 && rect.right > window.innerWidth + 1
      })
      .slice(0, 5)
      .map((element) => ({
        className: element.className?.toString?.() || element.tagName,
        right: Math.round(element.getBoundingClientRect().right),
        width: Math.round(element.getBoundingClientRect().width),
      }))

    return {
      hasHorizontalOverflow:
        document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      rightOverflow,
    }
  })

  expect(layoutStatus).toEqual({
    hasHorizontalOverflow: false,
    rightOverflow: [],
  })
}

async function expectComfortableVisibleControls(page: Page) {
  const shortControls = await page.evaluate(() =>
    Array.from(document.querySelectorAll('button, input'))
      .filter((element) => {
        const rect = element.getBoundingClientRect()
        return rect.width > 0 && rect.height > 0 && rect.height < 36
      })
      .map((element) => ({
        tagName: element.tagName,
        label:
          element.textContent?.trim() ||
          element.getAttribute('aria-label') ||
          element.getAttribute('placeholder') ||
          '',
        height: Math.round(element.getBoundingClientRect().height),
      }))
      .slice(0, 5),
  )

  expect(shortControls).toEqual([])
}

const humanDesignVariationUrls = [
  homewoodUrl,
  '/?birthPlace=Homewood%2C+Alabama%2C+United+States&birthPlaceId=homewood-al-us&birthTime=06%3A02&birthDate=1999-05-28',
  '/?birthPlace=Tokyo%2C+Tokyo%2C+Japan&birthPlaceLat=35.6762&birthPlaceLng=139.6503&birthPlaceTimezone=Asia%2FTokyo&birthTime=23%3A45&birthDate=1988-01-03',
  '/?birthPlace=London%2C+England%2C+United+Kingdom&birthPlaceLat=51.5072&birthPlaceLng=-0.1276&birthPlaceTimezone=Europe%2FLondon&birthTime=08%3A15&birthDate=1977-07-21',
  '/?birthPlace=Toronto%2C+Ontario%2C+Canada&birthPlaceLat=43.6532&birthPlaceLng=-79.3832&birthPlaceTimezone=America%2FToronto&birthTime=11%3A11&birthDate=2020-08-08',
]

const tropicalAstrologyMatrix = [
  {
    label: 'homewood natal',
    place: 'Homewood, Alabama, United States',
    date: '1999-05-28',
    time: '05:57',
    lat: 33.4718,
    lng: -86.8008,
    timezone: 'America/Chicago',
    expected: {
      sun: 'Gemini',
      moon: 'Scorpio',
      ascendant: 'Gemini',
      houseOne: 'Gemini',
      mercury: 'Gemini',
      venus: 'Cancer',
      mars: 'Libra',
      jupiter: 'Aries',
      saturn: 'Taurus',
    },
  },
  {
    label: 'homewood five minutes later',
    place: 'Homewood, Alabama, United States',
    date: '1999-05-28',
    time: '06:02',
    lat: 33.4718,
    lng: -86.8008,
    timezone: 'America/Chicago',
    expected: {
      sun: 'Gemini',
      moon: 'Scorpio',
      ascendant: 'Gemini',
      houseOne: 'Gemini',
      mercury: 'Gemini',
      venus: 'Cancer',
      mars: 'Libra',
      jupiter: 'Aries',
      saturn: 'Taurus',
    },
  },
  {
    label: 'homewood next day',
    place: 'Homewood, Alabama, United States',
    date: '1999-05-29',
    time: '05:57',
    lat: 33.4718,
    lng: -86.8008,
    timezone: 'America/Chicago',
    expected: {
      sun: 'Gemini',
      moon: 'Scorpio',
      ascendant: 'Gemini',
      houseOne: 'Gemini',
      mercury: 'Gemini',
      venus: 'Cancer',
      mars: 'Libra',
      jupiter: 'Aries',
      saturn: 'Taurus',
    },
  },
  {
    label: 'homewood next month',
    place: 'Homewood, Alabama, United States',
    date: '1999-06-28',
    time: '05:57',
    lat: 33.4718,
    lng: -86.8008,
    timezone: 'America/Chicago',
    expected: {
      sun: 'Cancer',
      moon: 'Capricorn',
      ascendant: 'Cancer',
      houseOne: 'Cancer',
      mercury: 'Leo',
      venus: 'Leo',
      mars: 'Libra',
      jupiter: 'Taurus',
      saturn: 'Taurus',
    },
  },
  {
    label: 'mexico city',
    place: 'Mexico City, Distrito Federal, Mexico',
    date: '2001-11-12',
    time: '14:30',
    lat: 19.4326,
    lng: -99.1332,
    timezone: 'America/Mexico_City',
    expected: {
      sun: 'Scorpio',
      moon: 'Libra',
      ascendant: 'Pisces',
      houseOne: 'Pisces',
      mercury: 'Scorpio',
      venus: 'Scorpio',
      mars: 'Aquarius',
      jupiter: 'Cancer',
      saturn: 'Gemini',
    },
  },
  {
    label: 'tokyo',
    place: 'Tokyo, Tokyo, Japan',
    date: '1988-01-03',
    time: '23:45',
    lat: 35.6762,
    lng: 139.6503,
    timezone: 'Asia/Tokyo',
    expected: {
      sun: 'Capricorn',
      moon: 'Cancer',
      ascendant: 'Libra',
      houseOne: 'Libra',
      mercury: 'Capricorn',
      venus: 'Aquarius',
      mars: 'Scorpio',
      jupiter: 'Aries',
      saturn: 'Sagittarius',
    },
  },
  {
    label: 'london',
    place: 'London, England, United Kingdom',
    date: '1977-07-21',
    time: '08:15',
    lat: 51.5072,
    lng: -0.1276,
    timezone: 'Europe/London',
    expected: {
      sun: 'Cancer',
      moon: 'Virgo',
      ascendant: 'Virgo',
      houseOne: 'Virgo',
      mercury: 'Leo',
      venus: 'Gemini',
      mars: 'Gemini',
      jupiter: 'Gemini',
      saturn: 'Leo',
    },
  },
  {
    label: 'toronto',
    place: 'Toronto, Ontario, Canada',
    date: '2020-08-08',
    time: '11:11',
    lat: 43.6532,
    lng: -79.3832,
    timezone: 'America/Toronto',
    expected: {
      sun: 'Leo',
      moon: 'Aries',
      ascendant: 'Libra',
      houseOne: 'Libra',
      mercury: 'Leo',
      venus: 'Cancer',
      mars: 'Aries',
      jupiter: 'Capricorn',
      saturn: 'Capricorn',
    },
  },
  {
    label: 'sydney',
    place: 'Sydney, New South Wales, Australia',
    date: '1969-12-31',
    time: '23:59',
    lat: -33.8688,
    lng: 151.2093,
    timezone: 'Australia/Sydney',
    expected: {
      sun: 'Capricorn',
      moon: 'Libra',
      ascendant: 'Libra',
      houseOne: 'Libra',
      mercury: 'Capricorn',
      venus: 'Capricorn',
      mars: 'Pisces',
      jupiter: 'Scorpio',
      saturn: 'Taurus',
    },
  },
  {
    label: 'new york leap day',
    place: 'New York, New York, United States',
    date: '1984-02-29',
    time: '12:00',
    lat: 40.7128,
    lng: -74.006,
    timezone: 'America/New_York',
    expected: {
      sun: 'Pisces',
      moon: 'Aquarius',
      ascendant: 'Cancer',
      houseOne: 'Cancer',
      mercury: 'Pisces',
      venus: 'Aquarius',
      mars: 'Scorpio',
      jupiter: 'Capricorn',
      saturn: 'Scorpio',
    },
  },
  {
    label: 'los angeles',
    place: 'Los Angeles, California, United States',
    date: '1995-10-03',
    time: '04:44',
    lat: 34.0522,
    lng: -118.2437,
    timezone: 'America/Los_Angeles',
    expected: {
      sun: 'Libra',
      moon: 'Aquarius',
      ascendant: 'Virgo',
      houseOne: 'Virgo',
      mercury: 'Libra',
      venus: 'Libra',
      mars: 'Scorpio',
      jupiter: 'Sagittarius',
      saturn: 'Pisces',
    },
  },
  {
    label: 'paris',
    place: 'Paris, Ile-de-France, France',
    date: '2005-04-17',
    time: '18:20',
    lat: 48.8566,
    lng: 2.3522,
    timezone: 'Europe/Paris',
    expected: {
      sun: 'Aries',
      moon: 'Leo',
      ascendant: 'Libra',
      houseOne: 'Libra',
      mercury: 'Aries',
      venus: 'Taurus',
      mars: 'Aquarius',
      jupiter: 'Libra',
      saturn: 'Cancer',
    },
  },
  {
    label: 'cape town',
    place: 'Cape Town, Western Cape, South Africa',
    date: '1972-06-06',
    time: '06:06',
    lat: -33.9249,
    lng: 18.4241,
    timezone: 'Africa/Johannesburg',
    expected: {
      sun: 'Gemini',
      moon: 'Aries',
      ascendant: 'Taurus',
      houseOne: 'Taurus',
      mercury: 'Gemini',
      venus: 'Cancer',
      mars: 'Cancer',
      jupiter: 'Capricorn',
      saturn: 'Gemini',
    },
  },
  {
    label: 'reykjavik',
    place: 'Reykjavik, Capital Region, Iceland',
    date: '2012-12-21',
    time: '21:12',
    lat: 64.1466,
    lng: -21.9426,
    timezone: 'Atlantic/Reykjavik',
    expected: {
      sun: 'Capricorn',
      moon: 'Aries',
      ascendant: 'Leo',
      houseOne: 'Leo',
      mercury: 'Sagittarius',
      venus: 'Sagittarius',
      mars: 'Capricorn',
      jupiter: 'Gemini',
      saturn: 'Scorpio',
    },
  },
  {
    label: 'honolulu',
    place: 'Honolulu, Hawaii, United States',
    date: '1990-01-15',
    time: '03:30',
    lat: 21.3069,
    lng: -157.8583,
    timezone: 'Pacific/Honolulu',
    expected: {
      sun: 'Capricorn',
      moon: 'Virgo',
      ascendant: 'Sagittarius',
      houseOne: 'Sagittarius',
      mercury: 'Capricorn',
      venus: 'Aquarius',
      mars: 'Sagittarius',
      jupiter: 'Cancer',
      saturn: 'Capricorn',
    },
  },
  {
    label: 'anchorage',
    place: 'Anchorage, Alaska, United States',
    date: '1980-09-09',
    time: '09:09',
    lat: 61.2181,
    lng: -149.9003,
    timezone: 'America/Anchorage',
    expected: {
      sun: 'Virgo',
      moon: 'Virgo',
      ascendant: 'Libra',
      houseOne: 'Libra',
      mercury: 'Virgo',
      venus: 'Leo',
      mars: 'Scorpio',
      jupiter: 'Virgo',
      saturn: 'Virgo',
    },
  },
  {
    label: 'delhi millennium',
    place: 'Delhi, Delhi, India',
    date: '2000-01-01',
    time: '00:01',
    lat: 28.6139,
    lng: 77.209,
    timezone: 'Asia/Kolkata',
    expected: {
      sun: 'Capricorn',
      moon: 'Scorpio',
      ascendant: 'Libra',
      houseOne: 'Libra',
      mercury: 'Capricorn',
      venus: 'Sagittarius',
      mars: 'Aquarius',
      jupiter: 'Aries',
      saturn: 'Taurus',
    },
  },
  {
    label: 'sao paulo',
    place: 'Sao Paulo, Sao Paulo, Brazil',
    date: '1992-07-14',
    time: '16:45',
    lat: -23.5558,
    lng: -46.6396,
    timezone: 'America/Sao_Paulo',
    expected: {
      sun: 'Cancer',
      moon: 'Capricorn',
      ascendant: 'Capricorn',
      houseOne: 'Capricorn',
      mercury: 'Leo',
      venus: 'Leo',
      mars: 'Taurus',
      jupiter: 'Virgo',
      saturn: 'Aquarius',
    },
  },
  {
    label: 'cairo equinox edge',
    place: 'Cairo, Cairo Governorate, Egypt',
    date: '1960-03-20',
    time: '05:30',
    lat: 30.0444,
    lng: 31.2357,
    timezone: 'Africa/Cairo',
    expected: {
      sun: 'Pisces',
      moon: 'Sagittarius',
      ascendant: 'Pisces',
      houseOne: 'Pisces',
      mercury: 'Pisces',
      venus: 'Pisces',
      mars: 'Aquarius',
      jupiter: 'Capricorn',
      saturn: 'Capricorn',
    },
  },
  {
    label: 'auckland same month day',
    place: 'Auckland, Auckland, New Zealand',
    date: '2015-05-28',
    time: '05:57',
    lat: -36.8509,
    lng: 174.7645,
    timezone: 'Pacific/Auckland',
    expected: {
      sun: 'Gemini',
      moon: 'Virgo',
      ascendant: 'Taurus',
      houseOne: 'Taurus',
      mercury: 'Gemini',
      venus: 'Cancer',
      mars: 'Gemini',
      jupiter: 'Leo',
      saturn: 'Sagittarius',
    },
  },
]

function getProfileUrl(profile: (typeof tropicalAstrologyMatrix)[number]) {
  const params = new URLSearchParams({
    birthPlace: profile.place,
    birthDate: profile.date,
    birthTime: profile.time,
    birthPlaceLat: String(profile.lat),
    birthPlaceLng: String(profile.lng),
    birthPlaceTimezone: profile.timezone,
    dashboardTab: 'astrology',
    birthChartSection: 'core',
  })

  return `/?${params.toString()}`
}

test('moon phase utility maps controlled phase angles into stable buckets', () => {
  const controlledPhaseAngles = [
    { angle: 0, name: 'New Moon', direction: 'turning', visualKey: 'new-moon' },
    { angle: 45, name: 'Waxing Crescent', direction: 'waxing', visualKey: 'waxing-crescent' },
    { angle: 90, name: 'First Quarter', direction: 'turning', visualKey: 'first-quarter' },
    { angle: 135, name: 'Waxing Gibbous', direction: 'waxing', visualKey: 'waxing-gibbous' },
    { angle: 180, name: 'Full Moon', direction: 'turning', visualKey: 'full-moon' },
    { angle: 225, name: 'Waning Gibbous', direction: 'waning', visualKey: 'waning-gibbous' },
    { angle: 270, name: 'Third Quarter', direction: 'turning', visualKey: 'third-quarter' },
    { angle: 315, name: 'Waning Crescent', direction: 'waning', visualKey: 'waning-crescent' },
    { angle: 360, name: 'New Moon', direction: 'turning', visualKey: 'new-moon' },
  ] as const

  for (const phase of controlledPhaseAngles) {
    const phaseName = getMoonPhaseName(phase.angle)

    expect(phaseName).toBe(phase.name)
    expect(getMoonPhaseDirection(phase.angle)).toBe(phase.direction)
    expect(getMoonPhaseVisualKey(phaseName)).toBe(phase.visualKey)
  }
})

test('moon phase utility returns deterministic calculated fields for fixed dates', () => {
  const fullMoon = calculateMoonPhase(new Date('2026-05-01T17:30:00Z'))
  const newMoon = calculateMoonPhase(new Date('2026-05-16T20:02:00Z'))

  expect(fullMoon.phaseName).toBe('Full Moon')
  expect(fullMoon.direction).toBe('turning')
  expect(fullMoon.illuminationPercent).toBeGreaterThanOrEqual(99)
  expect(fullMoon.summary).toContain('illuminated')
  expect(fullMoon.selfActualizationCue).toContain('Name what is true')

  expect(newMoon.phaseName).toBe('New Moon')
  expect(newMoon.direction).toBe('turning')
  expect(newMoon.illuminationPercent).toBeLessThanOrEqual(1)
  expect(newMoon.visualKey).toBe('new-moon')
  expect(newMoon.selfActualizationCue).toContain('intention')
})

test('daily alignment utility returns grounded deterministic interpretation', () => {
  const dailyAlignment = calculateDailyAlignment(new Date('2026-05-19T16:00:00Z'))
  const combinedCopy = [
    dailyAlignment.strongestTheme,
    dailyAlignment.energyTone,
    dailyAlignment.agencyCue,
  ].join(' ')

  expect(dailyAlignment.transits.map((transit) => transit.body)).toEqual([
    'Sun',
    'Moon',
    'Mercury',
    'Venus',
    'Mars',
    'Jupiter',
    'Saturn',
  ])
  expect(dailyAlignment.strongestAspects.length).toBeLessThanOrEqual(3)
  expect(dailyAlignment.moonPhase.phaseName).toBeTruthy()
  expect(combinedCopy).toContain('may highlight')
  expect(combinedCopy).toContain('choose your response')
  expect(combinedCopy).not.toMatch(/will happen|must|fate/i)
})

test('loads blank dashboard without prefilled chart content', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Intuitive Wrld' })).toBeVisible()
  await expect(page.getByText('Current Moon Phase')).toBeVisible()
  await expect(page.getByText('Daily Alignment')).toBeVisible()
  await expect(page.getByRole('heading', { name: "Today's Tone" })).toBeVisible()
  await expect(page.locator('.daily-alignment-preview')).toContainText('Main Alignment')
  await expect(page.locator('.daily-alignment-preview')).toContainText('Your Choice Point')
  await expect(page.locator('.daily-alignment-preview')).toContainText('choose your response')
  await expect(page.locator('.moon-phase-visual')).toHaveAttribute(
    'aria-label',
    /New Moon|Waxing Crescent|First Quarter|Waxing Gibbous|Full Moon|Waning Gibbous|Third Quarter|Waning Crescent/,
  )
  await expect(page.locator('.moon-phase-facts')).toContainText(/\d+% illuminated/)
  await page.getByRole('tab', { name: 'Birth Chart' }).click()
  await expect(page.getByText('Birth Chart is waiting for shared birth data.')).toBeVisible()
  await expect(page.getByText('Planetary Drives')).toHaveCount(0)
})

test('daily overview moon phase widget renders with and without birth data', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Current Moon Phase')).toBeVisible()
  await expect(page.locator('.moon-phase-visual')).toHaveAttribute(
    'aria-label',
    /\d+% illuminated/,
  )
  await expect(page.locator('.moon-phase-facts')).toContainText(/Waxing|Waning|Turning point/)
  await expect(page.locator('.daily-alignment-preview')).toContainText(
    'Current sky context, not a personal prediction.',
  )

  await page.goto(homewoodUrl)
  await expect(page.getByRole('tab', { name: 'Daily Overview' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await expect(page.getByText('Current Moon Phase')).toBeVisible()
  await expect(page.locator('.moon-phase-facts')).toContainText(/\d+% illuminated/)
  await expect(page.getByText('Daily Alignment')).toBeVisible()
  await expect(page.locator('.daily-alignment-preview')).toContainText('Your Choice Point')
  await expect(page.getByText('Birth profile ready')).toBeVisible()
})

test('daily overview uses dailyDate URL override for stable sky context', async ({ page }) => {
  await page.goto('/?dailyDate=2026-05-19')

  await expect(page.getByRole('tab', { name: 'Daily Overview' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await expect(page.getByText('Current Moon Phase')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Waxing Crescent' })).toBeVisible()
  await expect(page.locator('.moon-phase-facts')).toContainText('12% illuminated')
  await expect(page.getByText('Daily Alignment')).toBeVisible()
  await expect(page.locator('.daily-alignment-preview')).toContainText('Waxing Crescent')
  await expect(page.locator('.daily-alignment-preview')).toContainText('12% illuminated')
  await expect(page.locator('.daily-alignment-preview')).toContainText('choose your response')

  await page.reload()

  await expect(page.getByRole('heading', { name: 'Waxing Crescent' })).toBeVisible()
  await expect(page.locator('.moon-phase-facts')).toContainText('12% illuminated')

  await page.goto(`${homewoodUrl}&dailyDate=2026-05-19`)

  await expect(page.getByText('Birth profile ready')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Waxing Crescent' })).toBeVisible()
  await expect(page.locator('.moon-phase-facts')).toContainText('12% illuminated')
  await expect(page.locator('.signal-grid')).toContainText('05:57')
})

test('daily overview moon phase widget does not overflow on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/?dailyDate=2026-05-19')

  await expect(page.getByText('Current Moon Phase')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Waxing Crescent' })).toBeVisible()
  await expect(page.locator('.moon-phase-visual')).toHaveAttribute(
    'aria-label',
    'Waxing Crescent, 12% illuminated',
  )
  await expect(page.locator('.daily-alignment-preview')).toContainText('Today')

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  )
  expect(hasHorizontalOverflow).toBe(false)
})

test('ported design stays responsive across primary archetype surfaces', async ({ page }) => {
  for (const width of responsiveWidths) {
    await page.setViewportSize({ width, height: 950 })

    for (const route of responsiveDesignRoutes) {
      await page.goto(route.url)

      await expect(page.getByText(route.expectedText).first()).toBeVisible()
      await expectNoHorizontalOverflow(page)
      await expectComfortableVisibleControls(page)
    }
  }
})

test('calculates variable astrology placements for different profiles', async ({ page }) => {
  await page.goto(homewoodUrl)
  await page.getByRole('tab', { name: 'Birth Chart' }).click()

  await page.getByRole('tab', { name: 'Core Self' }).click()
  await expect(page.getByRole('heading', { name: 'Big Three' })).toBeVisible()
  await expect(page.locator('.placement-card').filter({ hasText: 'Sun' })).toContainText('Gemini')
  await expect(page.locator('.placement-card').filter({ hasText: 'Moon' })).toContainText(
    'Scorpio',
  )
  await expect(page.locator('.placement-card').filter({ hasText: 'Ascendant' })).toContainText(
    'Gemini',
  )
  await page.getByRole('tab', { name: 'Life Areas' }).click()
  await expect(page.getByText('Whole Sign Life Areas')).toBeVisible()
  await page.getByRole('tab', { name: 'Inner Drives' }).click()
  await expect(page.getByText('Planetary Drives')).toBeVisible()

  await page.goto(mexicoUrl)
  await page.getByRole('tab', { name: 'Birth Chart' }).click()
  await expect(page.locator('.place-resolution')).toContainText('America/Mexico_City')
  await page.getByRole('tab', { name: 'Core Self' }).click()
  await expect(page.locator('.placement-card').filter({ hasText: 'Sun' })).toContainText('Scorpio')
  await expect(page.locator('.placement-card').filter({ hasText: 'Ascendant' })).toContainText(
    'Pisces',
  )
  await page.getByRole('tab', { name: 'Inner Dynamics' }).click()
  await expect(page.getByText('Major Inner Dynamics')).toBeVisible()
})

test('birth chart renders plain-language section tabs, pattern labels, and whole reading', async ({
  page,
}) => {
  await page.goto(mexicoUrl)
  await page.getByRole('tab', { name: 'Birth Chart' }).click()

  await expect(page.getByRole('tab', { name: 'Start Here', exact: true })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Chart Pattern', exact: true })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Core Self', exact: true })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Inner Drives', exact: true })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Life Areas', exact: true })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Inner Dynamics', exact: true })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Whole Reading', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'How To Read This Chart' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'How This Chart Was Calculated' })).toBeVisible()
  await expect(page.getByText('Tropical / Western zodiac signs')).toBeVisible()
  await expect(page.getByText('Earth-centered positions')).toBeVisible()
  await expect(page.getByText('Whole Sign houses')).toBeVisible()
  await expect(page.getByText('Technical note: calculations use tropical geocentric')).toBeVisible()
  await expect(page.getByText('no external astrology API is used')).toBeVisible()
  await expect(page.getByText('Read in layers', { exact: true })).toBeVisible()
  await expect(page.getByText('End with practice', { exact: true })).toBeVisible()

  await page.getByRole('button', { name: 'Open Chart Pattern section' }).click()
  await expect(page.getByRole('heading', { name: 'Your Chart Pattern' })).toBeVisible()

  await page.getByRole('tab', { name: 'Start Here', exact: true }).click()
  await page.getByRole('button', { name: 'Open Whole Reading section' }).click()
  await expect(page.getByRole('heading', { name: 'Whole Chart Reading' })).toBeVisible()

  await page.getByRole('tab', { name: 'Chart Pattern' }).click()
  await expect(page.getByRole('heading', { name: 'Your Chart Pattern' })).toBeVisible()
  await expect(page.getByText('Use the dominant pattern', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Element Pattern' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'How Your Energy Moves' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Outward and Inward Flow' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Relationship Patterns' })).toBeVisible()
  await expect(page.getByText('Dominant Element', { exact: true })).toBeVisible()
  await expect(page.getByText('Strongest Relationship Pattern', { exact: true })).toBeVisible()
  await expect(page.locator('.chart-section-intro')).toContainText(
    'The highest pattern is not better',
  )
  await expect(page.locator('.pattern-meaning-grid')).toContainText('Dominant Element:')
  await expect(page.locator('.pattern-meaning-grid')).toContainText('Dominant Movement:')
  await expect(page.locator('.pattern-meaning-grid')).toContainText('Dominant Flow:')
  await expect(page.locator('.pattern-meaning-grid')).toContainText(
    'Dominant Relationship Pattern:',
  )
  await expect(page.locator('.pattern-meaning-grid')).toContainText('the practice')
  await expect(page.locator('.metric-group').filter({ hasText: 'Element Pattern' })).toContainText(
    'When it is strong',
  )

  await page.getByRole('tab', { name: 'Core Self' }).click()
  await expect(page.getByRole('heading', { name: 'Big Three' })).toBeVisible()
  await expect(page.getByText('Compare the anchors', { exact: true })).toBeVisible()
  await expect(page.locator('.astrology-tab .placement-card').filter({ hasText: 'Sun' })).toContainText(
    'Meaning',
  )
  await expect(page.locator('.astrology-tab .placement-card').filter({ hasText: 'Sun' })).toContainText(
    'conscious direction',
  )
  await expect(page.locator('.astrology-tab .placement-card').filter({ hasText: 'Moon' })).toContainText(
    'emotional patterning',
  )

  await page.getByRole('tab', { name: 'Inner Drives' }).click()
  await expect(page.getByRole('heading', { name: 'Planetary Drives' })).toBeVisible()
  await expect(page.getByText('Read each drive as a function', { exact: true })).toBeVisible()
  await expect(page.locator('.astrology-tab .planet-list article').first()).toContainText('Gift')
  await expect(page.locator('.astrology-tab .planet-list article').filter({ hasText: 'Mercury' })).toContainText(
    'gathers signals',
  )

  await page.getByRole('tab', { name: 'Life Areas' }).click()
  await expect(page.getByRole('heading', { name: 'Whole Sign Life Areas' })).toBeVisible()
  await expect(page.getByText('Read houses as arenas', { exact: true })).toBeVisible()
  await expect(page.locator('.astrology-tab .house-card').first()).toContainText('Life area')
  await expect(page.locator('.astrology-tab .house-card').first()).toContainText('Why it matters')
  await expect(page.locator('.astrology-tab .house-card').first()).toContainText(
    'Practice question',
  )

  await page.getByRole('tab', { name: 'Inner Dynamics' }).click()
  await expect(page.getByRole('heading', { name: 'Major Inner Dynamics' })).toBeVisible()
  await expect(page.getByText('Find the skill', { exact: true })).toBeVisible()
  await expect(page.locator('.astrology-tab .aspect-card').first()).toContainText('Integration')
  await expect(page.locator('.astrology-tab .aspect-card').first()).toContainText(
    'Why it matters',
  )
  await expect(page.locator('.astrology-tab .aspect-drive-pair').first()).toBeVisible()
  await expect(page.locator('.astrology-tab .aspect-drive-pair').first()).toContainText(
    /Identity|Emotional needs|First move|Mind|Values|Action|Growth|Limits/,
  )
  await expect(page.getByRole('link', { name: 'Section link: Inner Dynamics' })).toHaveAttribute(
    'href',
    /dashboardTab=astrology/,
  )
  await expect(page.getByRole('link', { name: 'Section link: Inner Dynamics' })).toHaveAttribute(
    'href',
    /birthChartSection=aspects/,
  )
  await expect(page.getByRole('button', { name: 'Copy link' })).toBeVisible()

  await page.getByRole('tab', { name: 'Whole Reading' }).click()
  await expect(page.getByRole('heading', { name: 'Whole Chart Reading' })).toBeVisible()
  await expect(page.getByText('Leave with one practice', { exact: true })).toBeVisible()
  await expect(page.getByText('Your Chart Thesis', { exact: true })).toBeVisible()
  await expect(page.locator('.chart-synthesis')).not.toContainText('A air chart')
  await expect(page.getByText('Full Chart Overview', { exact: true })).toBeVisible()
  await expect(page.getByText('Self-Actualization Path', { exact: true })).toBeVisible()
  await expect(page.getByText('The Gift', { exact: true })).toBeVisible()
  await expect(page.getByText('The Trap', { exact: true })).toBeVisible()
  await expect(page.getByText('Inner Tension', { exact: true })).toBeVisible()
  await expect(page.getByText('Relationship Mirror', { exact: true })).toBeVisible()
  await expect(page.getByText('Final Integration', { exact: true })).toBeVisible()
  await expect(page.locator('.chart-synthesis')).toContainText('does not ask you to worship')
  await expect(page.getByText('Reflection Questions', { exact: true })).toBeVisible()
  await expect(page.locator('.synthesis-prompts li')).toHaveCount(3)
})

test('birth chart mobile internal tabs do not overflow horizontally', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(homewoodUrl)
  await page.getByRole('tab', { name: 'Birth Chart' }).click()

  await expect(page.getByRole('heading', { name: 'How To Read This Chart' })).toBeVisible()
  await page.getByRole('tab', { name: 'Whole Reading' }).click()
  await expect(page.getByRole('heading', { name: 'Whole Chart Reading' })).toBeVisible()

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  )
  expect(hasHorizontalOverflow).toBe(false)
})

test('birth chart dashboard and section deep links preserve chart data', async ({ page }) => {
  await page.goto(homewoodAspectsUrl)

  await expect(page.getByRole('tab', { name: 'Birth Chart' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await expect(page.getByRole('tab', { name: 'Inner Dynamics', exact: true })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await expect(page.getByRole('heading', { name: 'Major Inner Dynamics' })).toBeVisible()
  await expect(page.locator('.place-resolution')).toContainText('America/Chicago')

  await page.getByRole('tab', { name: 'Whole Reading', exact: true }).click()
  await expect(page).toHaveURL(/dashboardTab=astrology/)
  await expect(page).toHaveURL(/birthChartSection=synthesis/)
  await expect(page).toHaveURL(/birthPlaceId=homewood-al-us/)
  await expect(page.getByRole('heading', { name: 'Whole Chart Reading' })).toBeVisible()

  await page.getByRole('tab', { name: 'Life Path' }).click()
  await expect(page).toHaveURL(/dashboardTab=life-path/)
  await expect(page).toHaveURL(/birthDate=1999-05-28/)
})

test('birth chart dashboard and section navigation support browser history', async ({ page }) => {
  await page.goto(homewoodUrl)
  await page.getByRole('tab', { name: 'Birth Chart' }).click()
  await expect(page).toHaveURL(/dashboardTab=astrology/)

  await page.getByRole('tab', { name: 'Inner Dynamics', exact: true }).click()
  await expect(page).toHaveURL(/birthChartSection=aspects/)
  await expect(page.getByRole('heading', { name: 'Major Inner Dynamics' })).toBeVisible()

  await page.goBack()
  await expect(page.getByRole('tab', { name: 'Start Here', exact: true })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await expect(page.getByRole('heading', { name: 'How To Read This Chart' })).toBeVisible()

  await page.goBack()
  await expect(page.getByRole('tab', { name: 'Daily Overview' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await expect(page.getByRole('heading', { name: 'Integrated Signal' })).toBeVisible()
})

test('birth chart tropical geocentric placement matrix stays tuned across 20 routes', async ({
  page,
}) => {
  for (const profile of tropicalAstrologyMatrix) {
    await page.goto(getProfileUrl(profile))

    await expect(page.getByRole('tab', { name: 'Birth Chart' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    await expect(page.getByRole('heading', { name: 'Big Three' })).toBeVisible()
    await expect(page.getByText('Zodiac basis: tropical geocentric')).toBeVisible()
    await expect(page.locator('.placement-card').filter({ hasText: 'Sun' })).toContainText(
      `Sun in ${profile.expected.sun}`,
    )
    await expect(page.locator('.placement-card').filter({ hasText: 'Moon' })).toContainText(
      `Moon in ${profile.expected.moon}`,
    )
    await expect(page.locator('.placement-card').filter({ hasText: 'Ascendant' })).toContainText(
      `Ascendant in ${profile.expected.ascendant}`,
    )

    await page.getByRole('tab', { name: 'Inner Drives', exact: true }).click()
    await expect(page.locator('.planet-list article').filter({ hasText: 'Mercury' })).toContainText(
      `Mercury in ${profile.expected.mercury}`,
    )
    await expect(page.locator('.planet-list article').filter({ hasText: 'Venus' })).toContainText(
      `Venus in ${profile.expected.venus}`,
    )
    await expect(page.locator('.planet-list article').filter({ hasText: 'Mars' })).toContainText(
      `Mars in ${profile.expected.mars}`,
    )
    await expect(page.locator('.planet-list article').filter({ hasText: 'Jupiter' })).toContainText(
      `Jupiter in ${profile.expected.jupiter}`,
    )
    await expect(page.locator('.planet-list article').filter({ hasText: 'Saturn' })).toContainText(
      `Saturn in ${profile.expected.saturn}`,
    )

    await page.getByRole('tab', { name: 'Life Areas', exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Whole Sign Life Areas' })).toBeVisible()
    await expect(page.locator('.house-card').first()).toContainText('House 1')
    await expect(page.locator('.house-card').first()).toContainText(profile.expected.houseOne)
    await expect(page.locator('.house-card').first()).toContainText('Why it matters')
    await expect(page.locator('.house-card')).toHaveCount(12)

    await page.getByRole('tab', { name: 'Chart Pattern', exact: true }).click()
    await expect(page.getByText('House Emphasis')).toBeVisible()
    await expect(page.getByText('Available through whole-sign houses')).toBeVisible()
  }
})

test('life path responds to birth date changes', async ({ page }) => {
  await page.goto('/?birthDate=1999-05-28')
  await expect(page.getByRole('heading', { name: 'Intuitive Wrld' })).toBeVisible()
  await page.getByRole('tab', { name: 'Life Path' }).click()
  await expect(page.getByLabel('Life Path result')).toContainText('Life Path 7')

  await page.goto('/?birthDate=1998-05-28')
  await expect(page.getByRole('heading', { name: 'Intuitive Wrld' })).toBeVisible()
  await page.getByRole('tab', { name: 'Life Path' }).click()
  await expect(page.getByLabel('Life Path result')).toContainText('Life Path 6')
})

test('human design renders live input foundation without sample mechanics', async ({ page }) => {
  await page.goto(homewoodUrl)
  await page.getByRole('tab', { name: 'Human Design' }).click()

  await expect(page.getByText('Human Design Input Layer')).toBeVisible()
  await expect(page.getByText('Ready for Human Design engine')).toBeVisible()
  await expect(page.getByText('MVP Boundary')).toBeVisible()
  await expect(page.getByText('Foundation is live; final mechanics are not.')).toBeVisible()
  await expect(page.getByText('MVP Foundation Snapshot')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Type, Authority, Profile' })).toBeVisible()
  await expect(page.getByText('Type / Strategy')).toBeVisible()
  await expect(page.getByText('Authority / Cue')).toBeVisible()
  await expect(page.getByText('Profile / Lines')).toBeVisible()
  await expect(page.getByText('MVP Gate Mapping')).toBeVisible()
  await expect(page.getByText('Gate Theme Seeds')).toBeVisible()
  await expect(page.getByText('MVP Center Mapping')).toBeVisible()
  await expect(page.getByText('Defined And Open Centers')).toBeVisible()
  await expect(page.getByText('MVP Channel Mapping')).toBeVisible()
  await expect(page.getByText('Channel Bridges')).toBeVisible()
  await expect(page.getByText('Next Design Layer Pending')).toBeVisible()
  await expect(page.getByText('Final chart mechanics are waiting for the Human Design engine.')).toBeVisible()
  await expect(page.getByText('exact planetary activations')).toBeVisible()

  await page.goto(mexicoUrl)
  await page.getByRole('tab', { name: 'Human Design' }).click()
  await expect(page.getByText('Human Design Input Layer')).toBeVisible()
  await expect(page.locator('.place-resolution')).toContainText('America/Mexico_City')
})

test('birth place search resolves wider city metadata', async ({ page }) => {
  await page.goto('/')

  const placeInput = page.getByPlaceholder('City, region')
  await placeInput.fill('springfield mo')
  await page.getByRole('button', { name: /Springfield, Missouri/i }).click()

  await expect(page.locator('.place-resolution')).toContainText('America/Chicago')
  await expect(page).toHaveURL(/birthPlaceTimezone=America%2FChicago/)
  await expect(page).toHaveURL(/birthPlaceLat=/)
  await expect(page).toHaveURL(/birthPlaceLng=/)
})

test('human design foundations vary across birth profiles', async ({ page }) => {
  const signatures = new Set<string>()

  for (const url of humanDesignVariationUrls) {
    await page.goto(url)
    await page.getByRole('tab', { name: 'Human Design' }).click()

    await expect(page.getByText('MVP Foundation Snapshot')).toBeVisible()
    await expect(page.getByText('Type / Strategy')).toBeVisible()
    await expect(page.getByText('Authority / Cue')).toBeVisible()
    await expect(page.getByText('Profile / Lines')).toBeVisible()
    await expect(page.getByText('MVP Gate Mapping')).toBeVisible()
    await expect(page.getByText('MVP Center Mapping')).toBeVisible()
    await expect(page.getByText('MVP Channel Mapping')).toBeVisible()

    const signature = (
      await page
        .locator(
          '.human-design-tab .placement-card h4, .human-design-tab .placement-card span, .human-design-tab .activation-card h4, .human-design-tab .center-card strong',
        )
        .allTextContents()
    ).join('|')

    expect(signature).toMatch(/Manifestor|Generator|Projector|Reflector/)
    expect(signature).toMatch(/[1-6] conscious \/ [1-6] unconscious/)
    signatures.add(signature)
  }

  expect(signatures.size).toBeGreaterThan(3)
})

test('human design mobile scan stays stacked and readable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(homewoodUrl)
  await page.getByRole('tab', { name: 'Human Design' }).click()

  await expect(page.getByText('MVP Boundary')).toBeVisible()
  await expect(page.getByText('MVP Foundation Snapshot')).toBeVisible()
  await expect(page.getByText('Type / Strategy')).toBeVisible()
  await expect(page.getByText('Authority / Cue')).toBeVisible()
  await expect(page.getByText('Profile / Lines')).toBeVisible()

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  )
  expect(hasHorizontalOverflow).toBe(false)

  const firstSnapshotCards = await page
    .locator('.human-design-tab .placement-grid')
    .first()
    .locator('.placement-card')
    .evaluateAll((cards) =>
      cards.map((card) => {
        const rect = card.getBoundingClientRect()
        return { left: rect.left, right: rect.right, width: rect.width }
      }),
    )

  for (const card of firstSnapshotCards) {
    expect(card.left).toBeGreaterThanOrEqual(0)
    expect(card.right).toBeLessThanOrEqual(390)
    expect(card.width).toBeGreaterThan(250)
  }
})
