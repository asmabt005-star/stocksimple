import { alerts, can } from './store'
import { PageHead, Pill, StockBar } from './Ui'

export default function Alerts({ data, user, openMove }) {
  const A = alerts(data)
  const canMove = can(user.role).move
  return (
    <>
      <PageHead title="À réapprovisionner" />
      {A.length === 0 ? (
        <div className="panel empty">Tout est au-dessus du seuil. Rien à commander.</div>
      ) : (
        <>
          <div className="tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Produit</th><th>État</th><th>Niveau</th><th className="r">Stock</th><th className="r">Seuil</th>
                  <th className="r">À commander (suggestion)</th>{canMove && <th></th>}
                </tr>
              </thead>
              <tbody>
                {A.map((p) => (
                  <tr key={p.id}>
                    <td><b>{p.nom}</b><div className="ref">{p.ref}</div></td>
                    <td><Pill p={p} /></td>
                    <td><StockBar p={p} /></td>
                    <td className="r num">{p.qty}</td>
                    <td className="r num">{p.seuil}</td>
                    <td className="r num">{p.seuil * 2 - p.qty}</td>
                    {canMove && (
                      <td className="r">
                        <button className="btn small" onClick={() => openMove(p.id, 'entree')}>Enregistrer une entrée</button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ margin: 0 }}>La suggestion remet le stock au double du seuil d'alerte.</p>
        </>
      )}
    </>
  )
}
