import { useState } from 'react'
import { can, money, status } from './store'
import { PageHead, Pill, StockBar } from './Ui'

export default function Products({ data, user, openProduct, openCsv }) {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const [st, setSt] = useState('')
  const perms = can(user.role)
  const cats = [...new Set(data.products.map((p) => p.cat))].sort()
  const needle = q.trim().toLowerCase()
  const list = data.products.filter(
    (p) =>
      (!needle || p.nom.toLowerCase().includes(needle) || p.ref.toLowerCase().includes(needle)) &&
      (!cat || p.cat === cat) &&
      (!st || status(p)[0] === st)
  )

  const exportCsv = () =>
    openCsv(
      [['Référence', 'Nom', 'Catégorie', 'Prix achat', 'Prix vente', 'Quantité', 'Seuil', 'État', 'Valeur du stock']].concat(
        list.map((p) => [p.ref, p.nom, p.cat, p.pa, p.pv, p.qty, p.seuil, status(p)[1], p.qty * p.pa])
      )
    )

  return (
    <>
      <PageHead title="Produits">
        <button className="btn" onClick={exportCsv}>Exporter en CSV</button>
        {perms.products && <button className="btn primary" onClick={() => openProduct()}>+ Nouveau produit</button>}
      </PageHead>
      <div className="filters">
        <label><span className="label">Recherche</span>
          <input type="search" placeholder="Nom ou référence" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <label><span className="label">Catégorie</span>
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="">Toutes</option>
            {cats.map((c) => <option key={c}>{c}</option>)}
          </select></label>
        <label><span className="label">État</span>
          <select value={st} onChange={(e) => setSt(e.target.value)}>
            <option value="">Tous</option>
            <option value="ok">En stock</option>
            <option value="bas">Sous le seuil</option>
            <option value="rupture">Rupture</option>
          </select></label>
      </div>
      {list.length === 0 ? (
        <div className="panel empty">Aucun produit ne correspond à ces filtres.</div>
      ) : (
        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                <th>Produit</th><th>Catégorie</th><th className="r">Prix d'achat</th><th className="r">Prix de vente</th>
                <th>Niveau</th><th className="r">Stock</th><th>État</th>{perms.products && <th></th>}
              </tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr key={p.id}>
                  <td><b>{p.nom}</b><div className="ref">{p.ref}</div></td>
                  <td>{p.cat}</td>
                  <td className="r num">{money(p.pa)}</td>
                  <td className="r num">{money(p.pv)}</td>
                  <td><StockBar p={p} /></td>
                  <td className="r num"><b>{p.qty}</b></td>
                  <td><Pill p={p} /></td>
                  {perms.products && (
                    <td className="r"><button className="btn small" onClick={() => openProduct(p.id)}>Modifier</button></td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
