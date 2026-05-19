import { useEffect, useMemo } from 'react'
import ArchetypeDashboardShell, {
  type ArchetypeTab,
} from './components/archetype/ArchetypeDashboardShell'
import AstrologyTab from './components/archetype/AstrologyTab'
import DailyOverviewCard from './components/archetype/DailyOverviewCard'
import HumanDesignTab from './components/archetype/HumanDesignTab'
import LifePathTab from './components/archetype/LifePathTab'
import { calculateLifePath } from './lib/archetype/calculateLifePath'
import { useBirthData } from './lib/archetype/useBirthData'
import { useDailyDate } from './lib/archetype/useDailyDate'

function App() {
  const [birthData, setBirthData] = useBirthData()
  const dailyDate = useDailyDate()

  useEffect(() => {
    if (window.location.hash === '#home') {
      window.scrollTo({ top: 0, left: 0 })
    }
  }, [])

  const lifePath = useMemo(() => calculateLifePath(birthData.date), [birthData.date])
  const tabs = useMemo<ArchetypeTab[]>(
    () => [
      {
        id: 'overview',
        label: 'Daily Overview',
        eyebrow: 'Today',
        title: 'Integrated Signal',
        render: () => (
          <DailyOverviewCard
            birthData={birthData}
            dailyDate={dailyDate}
            lifePath={lifePath}
            onBirthDateChange={(date) => setBirthData({ ...birthData, date })}
          />
        ),
      },
      {
        id: 'astrology',
        label: 'Birth Chart',
        eyebrow: 'Astrology',
        title: 'Birth Chart',
        render: () => <AstrologyTab birthData={birthData} />,
      },
      {
        id: 'human-design',
        label: 'Human Design',
        eyebrow: 'Design',
        title: 'Human Design',
        render: () => <HumanDesignTab birthData={birthData} />,
      },
      {
        id: 'life-path',
        label: 'Life Path',
        eyebrow: 'Numerology',
        title: lifePath ? `Life Path ${lifePath}` : 'Life Path',
        render: () => (
          <LifePathTab
            birthDate={birthData.date}
            lifePath={lifePath}
            onBirthDateChange={(date) => setBirthData({ ...birthData, date })}
          />
        ),
      },
    ],
    [birthData, dailyDate, lifePath, setBirthData],
  )

  return (
    <ArchetypeDashboardShell
      birthData={birthData}
      onBirthDataChange={setBirthData}
      tabs={tabs}
    />
  )
}

export default App
