import { ROLES, TITLES, VIEWS } from './store'

export function Logo() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 8l-9-5-9 5 9 5 9-5z" /><path d="M3 8v8l9 5 9-5V8" /><path d="M12 13v8" />
    </svg>
  )
}

export default function Sidebar({ user, view, alertCount, onNav, onLogout, onReset }) {
  return (
    <aside className="side">
      <div className="brand"><i><Logo /></i>StockSimple</div>
      <nav className="nav" aria-label="Navigation">
        {VIEWS.map((v) => (
          <button key={v} aria-current={v === view ? 'page' : undefined} onClick={() => onNav(v)}>
            {TITLES[v]}
            {v === 'alertes' && alertCount > 0 && <span className="badge">{alertCount}</span>}
          </button>
        ))}
      </nav>
      <div className="me">
        <div><b>{user.nom}</b><span className="muted">{ROLES[user.role]}</span></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' }}>
          <button className="linkbtn" onClick={onLogout}>Changer de profil</button>
          <button className="linkbtn" onClick={onReset}>Réinitialiser la démo</button>
        </div>
      </div>
    </aside>
  )
}
