import { useState } from 'react'
import { TYPES, findProduct } from './store'
import { Modal, Pill } from './Ui'

const Err = ({ text }) => (text ? <div className="err" role="alert">{text}</div> : null)

/* ---------- Nouveau mouvement ---------- */
export function MoveModal({ data, initialPid, initialType, onSubmit, onClose }) {
  const [pid, setPid] = useState(String(initialPid || data.products[0].id))
  const [type, setType] = useState(initialType || 'sortie')
  const [value, setValue] = useState('')
  const [sid, setSid] = useState(String(data.suppliers[0].id))
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')
  const p = findProduct(data, pid)
  const label = { entree: 'Quantité reçue', sortie: `Quantité sortie (max ${p.qty})`, ajust: 'Quantité comptée (stock réel)' }[type]

  const submit = (e) => {
    e.preventDefault()
    const err = onSubmit({ pid, type, value, sid, comment })
    if (err) setError(err)
  }
  return (
    <Modal onClose={onClose}>
      <h2>Nouveau mouvement</h2>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <label className="fld"><span className="label">Produit</span>
          <select value={pid} onChange={(e) => setPid(e.target.value)} autoFocus>
            {data.products.map((x) => <option key={x.id} value={x.id}>{x.nom} ({x.ref})</option>)}
          </select></label>
        <div className="info num">Stock actuel : <b>{p.qty}</b> · seuil d'alerte : {p.seuil} · <Pill p={p} /></div>
        <div className="types" role="radiogroup" aria-label="Type de mouvement">
          {Object.keys(TYPES).map((t) => (
            <label key={t}>
              <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} />
              {TYPES[t]}
            </label>
          ))}
        </div>
        <label className="fld"><span className="label">{label}</span>
          <input type="number" step="1" inputMode="numeric" min={type === 'ajust' ? 0 : 1} required
            value={value} onChange={(e) => setValue(e.target.value)} /></label>
        {type === 'entree' && (
          <label className="fld"><span className="label">Fournisseur</span>
            <select value={sid} onChange={(e) => setSid(e.target.value)}>
              {data.suppliers.map((s) => <option key={s.id} value={s.id}>{s.nom}</option>)}
            </select></label>
        )}
        <label className="fld">
          <span className="label">{type === 'ajust' ? "Motif de l'ajustement (obligatoire)" : 'Commentaire (facultatif)'}</span>
          <input maxLength={120} placeholder="Ex. livraison du 06/12, vente comptoir"
            value={comment} onChange={(e) => setComment(e.target.value)} /></label>
        <Err text={error} />
        <div className="mfoot">
          <button type="button" className="btn" onClick={onClose}>Annuler</button>
          <button className="btn primary" type="submit">Enregistrer</button>
        </div>
      </form>
    </Modal>
  )
}

/* ---------- Produit (création / modification) ---------- */
export function ProductModal({ data, productId, onSubmit, onClose }) {
  const existing = productId ? findProduct(data, productId) : null
  const [f, setF] = useState(existing || { ref: '', nom: '', cat: '', pa: '', pv: '', seuil: 10 })
  const [error, setError] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const cats = [...new Set(data.products.map((x) => x.cat))]
  const submit = (e) => {
    e.preventDefault()
    const err = onSubmit(productId, f)
    if (err) setError(err)
  }
  return (
    <Modal onClose={onClose}>
      <h2>{existing ? 'Modifier le produit' : 'Nouveau produit'}</h2>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="fgrid">
          <label className="fld"><span className="label">Référence</span>
            <input value={f.ref} onChange={set('ref')} required maxLength={20} autoFocus /></label>
          <label className="fld"><span className="label">Catégorie</span>
            <input list="cats" value={f.cat} onChange={set('cat')} required maxLength={30} />
            <datalist id="cats">{cats.map((c) => <option key={c} value={c} />)}</datalist></label>
        </div>
        <label className="fld"><span className="label">Nom</span>
          <input value={f.nom} onChange={set('nom')} required maxLength={60} /></label>
        <div className="fgrid">
          <label className="fld"><span className="label">Prix d'achat (DA)</span>
            <input type="number" min="0" step="1" value={f.pa} onChange={set('pa')} required /></label>
          <label className="fld"><span className="label">Prix de vente (DA)</span>
            <input type="number" min="0" step="1" value={f.pv} onChange={set('pv')} required /></label>
        </div>
        <label className="fld"><span className="label">Seuil d'alerte</span>
          <input type="number" min="0" step="1" value={f.seuil} onChange={set('seuil')} required /></label>
        <p className="muted" style={{ margin: 0 }}>
          {existing ? 'La quantité en stock ne se modifie que par un mouvement.'
            : 'Le produit démarre à 0. Enregistre une entrée pour ajouter du stock.'}
        </p>
        <Err text={error} />
        <div className="mfoot">
          <button type="button" className="btn" onClick={onClose}>Annuler</button>
          <button className="btn primary" type="submit">Enregistrer</button>
        </div>
      </form>
    </Modal>
  )
}

/* ---------- Fournisseur ---------- */
export function SupplierModal({ data, supplierId, onSubmit, onClose }) {
  const existing = supplierId ? data.suppliers.find((s) => s.id === +supplierId) : null
  const [f, setF] = useState(existing || { nom: '', tel: '', email: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  return (
    <Modal onClose={onClose}>
      <h2>{existing ? 'Modifier le fournisseur' : 'Nouveau fournisseur'}</h2>
      <form onSubmit={(e) => { e.preventDefault(); onSubmit(supplierId, f) }} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <label className="fld"><span className="label">Nom</span>
          <input value={f.nom} onChange={set('nom')} required maxLength={60} autoFocus /></label>
        <div className="fgrid">
          <label className="fld"><span className="label">Téléphone</span>
            <input value={f.tel} onChange={set('tel')} maxLength={30} /></label>
          <label className="fld"><span className="label">E-mail</span>
            <input type="email" value={f.email} onChange={set('email')} maxLength={80} /></label>
        </div>
        <div className="mfoot">
          <button type="button" className="btn" onClick={onClose}>Annuler</button>
          <button className="btn primary" type="submit">Enregistrer</button>
        </div>
      </form>
    </Modal>
  )
}

/* ---------- Export CSV (copier / coller dans Excel) ---------- */
const cell = (v) => {
  v = String(v ?? '')
  return /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v
}
export function CsvModal({ rows, onCopied, onClose }) {
  const csv = rows.map((r) => r.map(cell).join(';')).join('\n')
  const copy = async () => {
    try { await navigator.clipboard.writeText(csv); onCopied('CSV copié.') }
    catch { onCopied('Sélectionne le texte et copie-le avec Ctrl+C.') }
  }
  return (
    <Modal onClose={onClose}>
      <h2>Export CSV</h2>
      <p className="muted" style={{ margin: 0 }}>
        {rows.length - 1} ligne(s), selon les filtres actifs. Copie le texte puis colle-le dans Excel
        (séparateur point-virgule). Dans le vrai projet, l'API génère les fichiers Excel et PDF.
      </p>
      <textarea className="csv" readOnly value={csv} onFocus={(e) => e.target.select()} />
      <div className="mfoot">
        <button className="btn" onClick={onClose}>Fermer</button>
        <button className="btn primary" onClick={copy}>Copier</button>
      </div>
    </Modal>
  )
}
