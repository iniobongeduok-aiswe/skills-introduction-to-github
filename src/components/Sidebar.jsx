const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '▦' },
  { id: 'cases', label: 'All cases', icon: '▤' },
]

export default function Sidebar({ activeView, onNavigate, openCaseCount }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#dashboard" onClick={() => onNavigate('dashboard')}>
        <span className="brand-mark" aria-hidden="true">C</span>
        <span>Care<span className="brand-light">Quential</span></span>
      </a>

      <p className="sidebar-label">WORKSPACE</p>
      <nav className="main-nav" aria-label="Main navigation">
        {navigationItems.map((item) => (
          <button
            className={`nav-link ${activeView === item.id ? 'active' : ''}`}
            key={item.id}
            onClick={() => onNavigate(item.id)}
            type="button"
            aria-current={activeView === item.id ? 'page' : undefined}
          >
            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
            {item.id === 'cases' && <span className="nav-count">{openCaseCount}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="team-card">
          <span className="team-dot" aria-hidden="true" />
          <div>
            <strong>Support team</strong>
            <span>5 members online</span>
          </div>
        </div>
        <div className="profile">
          <span className="avatar avatar-purple" aria-hidden="true">JC</span>
          <span className="profile-copy"><strong>Jamie Chen</strong><small>Support agent</small></span>
          <span className="profile-menu" aria-hidden="true">···</span>
        </div>
      </div>
    </aside>
  )
}
