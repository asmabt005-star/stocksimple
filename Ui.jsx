import { useEffect } from 'react'
import { TYPES, dt, findProduct, findUser, status } from './store'

export function Pill({ p }) {
  const [c, t] = status(p)
  return <span className={'pill ' + c}>{t}</span>
}

// Barre de niveau : le trait noir au milieu marque le seuil d'alerte.
export function StockBar({ p }) {
  const [c] = status(p)
  const w = Math.min(100, (p.qty / Math.max(1, p.seuil)) * 50)
  return (
    <div className={'meter ' + c} title={`Repère noir : seuil d'alerte (${p.seuil})`}>
      <span style={{ width: w + '%' }} />
    </div>
  )
}

export function PageHead({ title, children }) {
  return (
    <div className="head">
      <h1>{title}</h1>
      <div className="actions">{children}</div>
    </div>
  )
}

export function Modal({ onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true">{children}</div>
    </div>
  )
}

// Ligne d'un mouvement : version compacte (tableau de bord) ou ligne de tableau (historique).
export function MoveRow({ m, data, compact }) {
  const p = findProduct(data, m.pid)
  const u = findUser(data, m.uid)
  const s = m.sid ? data.suppliers.find((x) => x.id === m.sid) : null
  const q = (m.delta > 0 ? '+' : '−') + Math.abs(m.delta)
  const cls = m.delta > 0 ? 'pos' : 'neg'
  if (compact) {
    return (
      <div className="row">
        <div>
          <b>{p?.nom}</b>
          <div className="muted">{dt(m.date)} · {u?.nom}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span className={'pill ' + m.type}>{TYPES[m.type]}</span>{' '}
          <span className={'num ' + cls}>{q}</span>
        </div>
      </div>
    )
  }
  return (
    <tr>
      <td className="num" style={{ whiteSpace: 'nowrap' }}>{dt(m.date)}</td>
      <td><b>{p?.nom}</b><div className="ref">{p?.ref}</div></td>
      <td><span className={'pill ' + m.type}>{TYPES[m.type]}</span></td>
      <td className={'r num ' + cls}>{q}</td>
      <td className="r num">{m.after}</td>
      <td>{s && <><b>{s.nom}</b><br /></>}<span className="muted">{m.comment}</span></td>
      <td>{u?.nom}</td>
    </tr>
  )
}
