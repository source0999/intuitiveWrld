import { type ReactNode, useEffect, useMemo, useState } from 'react'
import BirthDataForm from './BirthDataForm'
import type { BirthData } from '../../lib/archetype/birthData'

export type ArchetypeTabId = 'overview' | 'astrology' | 'human-design' | 'life-path'

export type ArchetypeTab = {
  id: ArchetypeTabId
  label: string
  eyebrow: string
  title: string
  render: () => ReactNode
}

type ArchetypeDashboardShellProps = {
  birthData: BirthData
  onBirthDataChange: (birthData: BirthData) => void
  tabs: ArchetypeTab[]
}

const dashboardTabParam = 'dashboardTab'

function getTabFromUrl(tabs: ArchetypeTab[]) {
  if (typeof window === 'undefined') return tabs[0]?.id ?? 'overview'

  const tabParam = new URLSearchParams(window.location.search).get(dashboardTabParam)
  const matchedTab = tabs.find((tab) => tab.id === tabParam)

  return matchedTab?.id ?? tabs[0]?.id ?? 'overview'
}

function syncTabToUrl(tabId: ArchetypeTabId) {
  if (typeof window === 'undefined') return

  const url = new URL(window.location.href)
  url.searchParams.set(dashboardTabParam, tabId)

  if (url.toString() !== window.location.href) {
    window.history.pushState({}, '', url)
  }
}

function ArchetypeDashboardShell({
  birthData,
  onBirthDataChange,
  tabs,
}: ArchetypeDashboardShellProps) {
  const [activeTabId, setActiveTabId] = useState<ArchetypeTabId>(() => getTabFromUrl(tabs))
  const activeTab = useMemo(
    () => tabs.find((tab) => tab.id === activeTabId) ?? tabs[0],
    [activeTabId, tabs],
  )

  useEffect(() => {
    const handlePopState = () => {
      setActiveTabId(getTabFromUrl(tabs))
    }

    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [tabs])

  function activateTab(tabId: ArchetypeTabId) {
    setActiveTabId(tabId)
    syncTabToUrl(tabId)
  }

  return (
    <main className="dashboard-shell">
      <section className="workspace-header" aria-labelledby="app-title">
        <div>
          <p className="eyebrow">Archetype Dashboard</p>
          <h1 id="app-title">Intuitive Wrld</h1>
          <p className="lede">
            A quiet command center for birth data, daily synthesis, chart language, Human Design,
            and life path work.
          </p>
        </div>
        <div className="status-panel" aria-label="Project status">
          <span>Phase 2.1</span>
          <strong>Dashboard shell active</strong>
        </div>
      </section>

      <section className="dashboard-grid">
        <BirthDataForm birthData={birthData} onChange={onBirthDataChange} />

        <section className="dashboard-panel" aria-label="Archetype dashboard tabs">
          <div className="tabs" role="tablist" aria-label="Dashboard sections">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={tab.id === activeTabId ? 'active' : ''}
                onClick={() => activateTab(tab.id)}
                role="tab"
                aria-controls={`panel-${tab.id}`}
                aria-selected={tab.id === activeTabId}
                id={`tab-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab && (
            <article
              className="tab-content"
              id={`panel-${activeTab.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeTab.id}`}
            >
              <p className="eyebrow">{activeTab.eyebrow}</p>
              <h2>{activeTab.title}</h2>
              {activeTab.render()}
            </article>
          )}
        </section>
      </section>
    </main>
  )
}

export default ArchetypeDashboardShell
