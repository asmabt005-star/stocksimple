import { alerts, can, money } from './store'
import { MoveRow, PageHead, Pill } from './Ui'

export default function Dashboard({ data, user, go, openMove }) {
  const P = data.products
  const value = P.reduce((a, p) => a + p.qty * p.pa, 0)
  const A = alerts(data)
  const week = data.movements.filter((m) => Date.now() - new Date(m.date) < 7 * 864e5).length
  return (
    <>
      <PageHead title="Tableau de bord">
        {can(user.role).move && <button className="btn primary" onClick={() => openMove()}>+ Nouveau mouvement</button>}
      </PageHead>
      <div className="tiles">
        <div className="tile"><span className="label">Valeur du stock</span><span className="v num">{money(value)}</span><span className="muted">au prix d'achat</span></div>
        <div className="tile"><span className="label">Produits</span><span className="v num">{P.length}</span><span className="muted">{new Set(P.map((p) => p.cat)).size} catégories</span></div>
        <div className={'tile ' + (A.length ? 'alert' : '')}><span className="label">En alerte</span><span className="v num">{A.length}</span><span className="muted">{P.filter((p) => p.qty === 0).length} en rupture</span></div>
        <div className="tile"><span className="label">Mouvements, 7 jours</span><span className="v num">{week}</span><span className="muted">{data.movements.length} au total</span></div>
      </div>
      <div className="cols">
        <section className="panel">
          <h2>À réapprovisionner</h2>
          <div className="list" style={{ marginTop: 8 }}>
            {A.length === 0 && <div className="empty">Aucun produit sous le seuil.</div>}
            {A.slice(0, 5).map((p) => (
              <div className="row" key={p.id}>
                <div><b>{p.nom}</b><div className="muted num">{p.qty} en stock · seuil {p.seuil}</div></div>
                <Pill p={p} />
              </div>
            ))}
          </div>
          {A.length > 5 && (
            <p style={{ margin: '10px 0 0' }}>
              <button className="linkbtn" onClick={() => go('alertes')}>Voir les {A.length} alertes</button>
            </p>
          )}
        </section>
        <section className="panel">
          <h2>Derniers mouvements</h2>
          <div className="list" style={{ marginTop: 8 }}>
            {data.movements.slice(0, 6).map((m) => <MoveRow key={m.id} m={m} data={data} compact />)}
          </div>
          <p style={{ margin: '10px 0 0' }}>
            <button className="linkbtn" onClick={() => go('mouvements')}>Voir tout l'historique</button>
          </p>
        </section>
      </div>
    </>
  )
}
