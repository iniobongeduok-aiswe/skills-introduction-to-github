import { useEffect, useState } from 'react'
import CaseForm from './components/CaseForm.jsx'
import CaseList from './components/CaseList.jsx'
import Sidebar from './components/Sidebar.jsx'
import StatCard from './components/StatCard.jsx'
import { loadCases, saveCases } from './utils/caseStorage.js'

function App() {
  const [cases, setCases] = useState(loadCases)
  const [activeView, setActiveView] = useState('dashboard')
  const [editingCase, setEditingCase] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [priorityFilter, setPriorityFilter] = useState('All priorities')

  // Keep the latest case list in this browser so it is still here next visit.
  useEffect(() => {
    saveCases(cases)
  }, [cases])

  const openCount = cases.filter((supportCase) => supportCase.status === 'Open').length
  const pendingCount = cases.filter((supportCase) => supportCase.status === 'Pending').length
  const resolvedCount = cases.filter((supportCase) => supportCase.status === 'Resolved').length
  const highPriorityCount = cases.filter(
    (supportCase) => supportCase.priority === 'High' && supportCase.status !== 'Resolved',
  ).length

  const filteredCases = cases.filter((supportCase) => {
    const search = searchText.trim().toLowerCase()
    const matchesSearch = [supportCase.subject, supportCase.customer, supportCase.assignee]
      .some((value) => value.toLowerCase().includes(search))
    const matchesStatus = statusFilter === 'All statuses' || supportCase.status === statusFilter
    const matchesPriority = priorityFilter === 'All priorities' || supportCase.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  function saveCase(formData) {
    if (editingCase) {
      setCases((currentCases) => currentCases.map((supportCase) => (
        supportCase.id === editingCase.id ? { ...supportCase, ...formData } : supportCase
      )))
    } else {
      setCases((currentCases) => [
        {
          ...formData,
          id: `case-${Date.now()}`,
          createdAt: new Date().toISOString(),
        },
        ...currentCases,
      ])
    }
    setEditingCase(null)
    setIsFormOpen(false)
  }

  function deleteCase(caseId) {
    const confirmed = window.confirm('Delete this support case? This action cannot be undone.')
    if (confirmed) {
      setCases((currentCases) => currentCases.filter((supportCase) => supportCase.id !== caseId))
    }
  }

  function openNewCase() {
    setEditingCase(null)
    setIsFormOpen(true)
  }

  function openEditCase(supportCase) {
    setEditingCase(supportCase)
    setIsFormOpen(true)
  }

  const isDashboard = activeView === 'dashboard'

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        onNavigate={setActiveView}
        openCaseCount={openCount}
      />
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><span aria-hidden="true">/</span><strong>{isDashboard ? 'Dashboard' : 'All cases'}</strong></div>
          <div className="topbar-right">
            <span className="today-label">{new Date().toLocaleDateString('en', { weekday: 'long', month: 'short', day: 'numeric' })}</span>
            <button className="topbar-avatar" type="button" aria-label="Signed in as Jamie Chen">JC</button>
          </div>
        </header>

        <div className="page-content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">{isDashboard ? 'YOUR SUPPORT OVERVIEW' : 'CUSTOMER SUPPORT'}</p>
              <h1>{isDashboard ? 'Good morning, Jamie' : 'All cases'}</h1>
              <p className="page-description">
                {isDashboard
                  ? 'Here’s what’s happening with your customer cases today.'
                  : 'Find, prioritize, and keep every customer conversation moving.'}
              </p>
            </div>
            <button className="button button-primary new-case-button" onClick={openNewCase} type="button">
              <span aria-hidden="true">＋</span> New case
            </button>
          </div>

          {isDashboard ? (
            <Dashboard
              cases={cases}
              counts={{ openCount, pendingCount, resolvedCount, highPriorityCount }}
              onEdit={openEditCase}
              onDelete={deleteCase}
              onViewAll={() => setActiveView('cases')}
            />
          ) : (
            <section aria-labelledby="case-list-heading" className="panel all-cases-panel">
              <div className="panel-heading">
                <div>
                  <h2 id="case-list-heading">Cases <span className="result-count">{filteredCases.length}</span></h2>
                  <p>Manage your customer requests and follow-ups.</p>
                </div>
              </div>
              <div className="filter-bar">
                <label className="search-field">
                  <span className="search-icon" aria-hidden="true">⌕</span>
                  <span className="visually-hidden">Search cases</span>
                  <input
                    onChange={(event) => setSearchText(event.target.value)}
                    placeholder="Search cases..."
                    type="search"
                    value={searchText}
                  />
                </label>
                <label className="visually-hidden" htmlFor="status-filter">Filter by status</label>
                <select id="status-filter" onChange={(event) => setStatusFilter(event.target.value)} value={statusFilter}>
                  <option>All statuses</option>
                  <option>Open</option>
                  <option>Pending</option>
                  <option>Resolved</option>
                </select>
                <label className="visually-hidden" htmlFor="priority-filter">Filter by priority</label>
                <select id="priority-filter" onChange={(event) => setPriorityFilter(event.target.value)} value={priorityFilter}>
                  <option>All priorities</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              <CaseList
                cases={filteredCases}
                emptyMessage="No cases match your search. Try another keyword or filter."
                onDelete={deleteCase}
                onEdit={openEditCase}
              />
            </section>
          )}
          <footer className="page-footer">CaseQuential <span aria-hidden="true">·</span> A calmer way to care for every case.</footer>
        </div>
      </main>
      {isFormOpen && (
        <CaseForm
          key={editingCase ? editingCase.id : 'new-case'}
          onClose={() => {
            setEditingCase(null)
            setIsFormOpen(false)
          }}
          onSave={saveCase}
          supportCase={editingCase || null}
        />
      )}
    </div>
  )
}

function Dashboard({ cases, counts, onEdit, onDelete, onViewAll }) {
  const recentCases = [...cases]
    .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt))
    .slice(0, 3)

  return (
    <>
      <section aria-label="Case activity summary" className="stats-grid">
        <StatCard
          detail="Needs attention"
          icon="◌"
          label="Open cases"
          tone="stat-blue"
          value={counts.openCount}
        />
        <StatCard
          detail="Waiting on a response"
          icon="◷"
          label="Pending"
          tone="stat-amber"
          value={counts.pendingCount}
        />
        <StatCard
          detail="Successfully closed"
          icon="✓"
          label="Resolved"
          tone="stat-green"
          value={counts.resolvedCount}
        />
        <StatCard
          detail="Across active cases"
          icon="↑"
          label="High priority"
          tone="stat-rose"
          value={counts.highPriorityCount}
        />
      </section>

      <section className="dashboard-lower">
        <div className="panel recent-panel">
          <div className="panel-heading">
            <div>
              <h2>Recent cases</h2>
              <p>Your latest customer conversations.</p>
            </div>
            <button className="text-button view-all-button" onClick={onViewAll} type="button">View all <span aria-hidden="true">→</span></button>
          </div>
          <CaseList
            cases={recentCases}
            emptyMessage="Your cases will show up here once you create one."
            onDelete={onDelete}
            onEdit={onEdit}
          />
        </div>

        <aside className="panel priority-panel">
          <div className="panel-heading">
            <div>
              <h2>Team focus</h2>
              <p>A quick look at what needs care.</p>
            </div>
            <span className="focus-icon" aria-hidden="true">✦</span>
          </div>
          <div className="focus-summary">
            <span className="focus-number">{counts.highPriorityCount}</span>
            <div><strong>high priority</strong><span>active cases to review</span></div>
          </div>
          <div className="focus-meter" aria-label={`${counts.highPriorityCount} high-priority cases`}>
            <span style={{ width: `${cases.length ? Math.min((counts.highPriorityCount / cases.length) * 100, 100) : 0}%` }} />
          </div>
          <div className="focus-footer">
            <span><span className="legend-dot dot-blue" aria-hidden="true" />Open <strong>{counts.openCount}</strong></span>
            <span><span className="legend-dot dot-amber" aria-hidden="true" />Pending <strong>{counts.pendingCount}</strong></span>
          </div>
          <div className="encouragement">
            <span className="encouragement-icon" aria-hidden="true">✳</span>
            <p>Every thoughtful reply makes a difference. You’ve got this!</p>
          </div>
        </aside>
      </section>
    </>
  )
}

export default App
