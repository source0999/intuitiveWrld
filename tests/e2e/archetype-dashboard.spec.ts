import { expect, test } from '@playwright/test'

const homewoodUrl =
  '/?birthPlace=Homewood%2C+Alabama%2C+United+States&birthPlaceId=homewood-al-us&birthTime=05%3A57&birthDate=1999-05-28'

const mexicoUrl =
  '/?birthPlace=Mexico+City%2C+Distrito+Federal%2C+Mexico&birthTime=14%3A30&birthDate=2001-11-12'

const humanDesignVariationUrls = [
  homewoodUrl,
  '/?birthPlace=Homewood%2C+Alabama%2C+United+States&birthPlaceId=homewood-al-us&birthTime=06%3A02&birthDate=1999-05-28',
  '/?birthPlace=Tokyo%2C+Tokyo%2C+Japan&birthPlaceLat=35.6762&birthPlaceLng=139.6503&birthPlaceTimezone=Asia%2FTokyo&birthTime=23%3A45&birthDate=1988-01-03',
  '/?birthPlace=London%2C+England%2C+United+Kingdom&birthPlaceLat=51.5072&birthPlaceLng=-0.1276&birthPlaceTimezone=Europe%2FLondon&birthTime=08%3A15&birthDate=1977-07-21',
  '/?birthPlace=Toronto%2C+Ontario%2C+Canada&birthPlaceLat=43.6532&birthPlaceLng=-79.3832&birthPlaceTimezone=America%2FToronto&birthTime=11%3A11&birthDate=2020-08-08',
]

test('loads blank dashboard without prefilled chart content', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: 'Intuitive Wrld' })).toBeVisible()
  await page.getByRole('tab', { name: 'Birth Chart' }).click()
  await expect(page.getByText('Birth Chart is waiting for shared birth data.')).toBeVisible()
  await expect(page.getByText('Calculated Personal Planets')).toHaveCount(0)
})

test('calculates variable astrology placements for different profiles', async ({ page }) => {
  await page.goto(homewoodUrl)
  await page.getByRole('tab', { name: 'Birth Chart' }).click()

  await page.getByRole('tab', { name: 'Core' }).click()
  await expect(page.getByRole('heading', { name: 'Big Three' })).toBeVisible()
  await expect(page.locator('.placement-card').filter({ hasText: 'Sun' })).toContainText('Gemini')
  await expect(page.locator('.placement-card').filter({ hasText: 'Ascendant' })).toContainText(
    'Gemini',
  )
  await page.getByRole('tab', { name: 'Houses' }).click()
  await expect(page.getByText('Whole Sign House Framework')).toBeVisible()
  await page.getByRole('tab', { name: 'Planets' }).click()
  await expect(page.getByText('Calculated Personal Planets')).toBeVisible()

  await page.goto(mexicoUrl)
  await page.getByRole('tab', { name: 'Birth Chart' }).click()
  await expect(page.locator('.place-resolution')).toContainText('America/Mexico_City')
  await page.getByRole('tab', { name: 'Core' }).click()
  await expect(page.locator('.placement-card').filter({ hasText: 'Sun' })).toContainText('Scorpio')
  await expect(page.locator('.placement-card').filter({ hasText: 'Ascendant' })).toContainText(
    'Pisces',
  )
  await page.getByRole('tab', { name: 'Aspects' }).click()
  await expect(page.getByText('Calculated Aspects')).toBeVisible()
  await expect(page.getByText('Major Aspect Patterns')).toBeVisible()
})

test('birth chart renders internal section tabs, metrics, integration text, and synthesis', async ({
  page,
}) => {
  await page.goto(mexicoUrl)
  await page.getByRole('tab', { name: 'Birth Chart' }).click()

  await expect(page.getByRole('tab', { name: 'Overview', exact: true })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Metrics', exact: true })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Core', exact: true })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Planets', exact: true })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Houses', exact: true })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Aspects', exact: true })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'Synthesis', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'How To Read This Chart' })).toBeVisible()

  await page.getByRole('button', { name: 'Open Metrics section' }).click()
  await expect(page.getByRole('heading', { name: 'Chart Snapshot' })).toBeVisible()

  await page.getByRole('tab', { name: 'Overview', exact: true }).click()
  await page.getByRole('button', { name: 'Open Synthesis section' }).click()
  await expect(page.getByRole('heading', { name: 'Whole-Chart Synthesis' })).toBeVisible()

  await page.getByRole('tab', { name: 'Metrics' }).click()
  await expect(page.getByRole('heading', { name: 'Chart Snapshot' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Element Balance' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Modality Balance' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Polarity Balance' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Aspect Mix' })).toBeVisible()
  await expect(page.getByText('Dominant Element')).toBeVisible()
  await expect(page.getByText('Dominant Aspect Type')).toBeVisible()

  await page.getByRole('tab', { name: 'Core' }).click()
  await expect(page.getByRole('heading', { name: 'Big Three' })).toBeVisible()
  await expect(page.locator('.astrology-tab .placement-card').filter({ hasText: 'Sun' })).toContainText(
    'Function',
  )

  await page.getByRole('tab', { name: 'Planets' }).click()
  await expect(page.getByRole('heading', { name: 'Inner Planet List' })).toBeVisible()
  await expect(page.locator('.astrology-tab .planet-list article').first()).toContainText('Gift')

  await page.getByRole('tab', { name: 'Houses' }).click()
  await expect(page.getByRole('heading', { name: 'Whole Sign House Framework' })).toBeVisible()

  await page.getByRole('tab', { name: 'Aspects' }).click()
  await expect(page.getByRole('heading', { name: 'Major Aspect Patterns' })).toBeVisible()
  await expect(page.locator('.astrology-tab .aspect-card').first()).toContainText('Integration')

  await page.getByRole('tab', { name: 'Synthesis' }).click()
  await expect(page.getByRole('heading', { name: 'Whole-Chart Synthesis' })).toBeVisible()
  await expect(page.getByText('One Sentence Chart Thesis')).toBeVisible()
  await expect(page.locator('.chart-synthesis').getByText('How You Process Life')).toBeVisible()
  await expect(page.locator('.chart-synthesis').getByText('Integration Path').first()).toBeVisible()
  await expect(page.getByText('Reflection Prompts')).toBeVisible()
  await expect(page.locator('.synthesis-prompts li')).toHaveCount(3)
})

test('birth chart mobile internal tabs do not overflow horizontally', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(homewoodUrl)
  await page.getByRole('tab', { name: 'Birth Chart' }).click()

  await expect(page.getByRole('heading', { name: 'How To Read This Chart' })).toBeVisible()
  await page.getByRole('tab', { name: 'Synthesis' }).click()
  await expect(page.getByRole('heading', { name: 'Whole-Chart Synthesis' })).toBeVisible()

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  )
  expect(hasHorizontalOverflow).toBe(false)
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
