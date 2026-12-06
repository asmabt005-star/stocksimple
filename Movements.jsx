import { useState } from 'react'
import { TYPES, can, dt, findProduct, findSupplier, findUser } from './store'
import { MoveRow, PageHead } from './Ui'

export default function Movements({ data, user, openMove, openCsv }) {
  const [f, setF] = useState({ p: '', t: '', u: '', d1: '', d2: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const list = data.movements.filter(
    (m) =>
      (!f.p || m.pid === +f.p) &&
      (!f.t || m.type === f.t) &&
      (!f.u || m.uid === +f.u) &&
      (!f.d1 || m.date.slice(0, 10) >= f.d1) &&
      (!f.d2 || m.date.slice(0, 10) <= f.d2)
  )

  const exportCsv = () =>
    openCsv(
      [['Date', 'Référence', 'Produit', 'Type', 'Quantité', 'Stock après', 'Fournisseur', 'Commentaire', 'Auteur']].concat(
        list.map((m) => {
          const p = findProduct(data, m.pid)
          return [dt(m.date), p.ref, p.nom, TYPES[m.type], m.delta, m.after,
            m.sid ? findSupplier(data, m.sid).nom : '', m.comment, findUser(data, m.uid).nom]
        })
      )
    )

  return (
    <>
      <PageHead title="Mouvements">
        <button className="btn" onClick={exportCsv}>Exporter en CSV</button>
        {can(user.role).move && <button className="btn primary" onClick={() => openMove()}>+ Nouveau mouvement</button>}
      </PageHead>
      <div className="filters">
        <label><span className="label">Produit</span>
          <select value={f.p} onChange={set('p')}>
            <option value="">Tous</option>
            {data.products.map((p) => <option key={p.id} value={p.id}>{p.nom}</option>)}
          </select></label>
        <label><span className="label">Type</span>
          <select value={f.t} onChange={set('t')}>
            <option value="">Tous</option>
            {Object.keys(TYPES).map((t) => <option key={t} value={t}>{TYPES[t]}</option>)}
          </select></label>
        <label><span className="label">Utilisateur</span>
          <select value={f.u} onChange={set('u')}>
            <option value="">Tous</option>
            {data.users.map((u) => <option key={u.id} value={u.id}>{u.nom}</option>)}
          </select></label>
        <label><span className="label">Du</span><input type="date" value={f.d1} onChange={set('d1')} /></label>
        <label><span className="label">Au</span><input type="date" value={f.d2} onChange={set('d2')} /></label>
      </div>
      {list.length === 0 ? (
        <div className="panel empty">Aucun mouvement ne correspond à ces filtres.</div>
      ) : (
        <div className="tablewrap">
          <table style={{ minWidth: 760 }}>
            <thead>
              <tr><th>Date</th><th>Produit</th><th>Type</th><th className="r">Quantité</th><th className="r">Stock après</th><th>Détail</th><th>Auteur</th></tr>
            </thead>
            <tbody>{list.map((m) => <MoveRow key={m.id} m={m} data={data} />)}</tbody>
          </table>
        </div>
      )}
      <p className="muted" style={{ margin: 0 }}>
        Un mouvement ne se supprime jamais. Pour corriger une erreur, enregistre un ajustement.
      </p>
    </>
  )
}
