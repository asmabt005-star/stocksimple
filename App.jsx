import { useEffect, useState } from 'react'
import { VIEWS, addMovement, alerts, findProduct, load, save, seed } from './store'
import Login from './Login'
import Sidebar from './Sidebar'
import Dashboard from './Dashboard'
import Products from './Products'
import Movements from './Movements'
import Suppliers from './Suppliers'
import Alerts from './Alerts'
import { CsvModal, MoveModal, ProductModal, SupplierModal } from './Modals'

const hashView = () => {
  const v = location.hash.slice(1)
  return VIEWS.includes(v) ? v : 'tableau'
}

export default function App() {
  const [data, setData] = useState(load)        // produits, mouvements, fournisseurs, utilisateurs
  const [user, setUser] = useState(null)         // utilisateur connecté (null = écran de connexion)
  const [view, setView] = useState(hashView)     // page affichée
  const [modal, setModal] = useState(null)       // fenêtre ouverte : { kind, ... }
  const [toast, setToast] = useState('')

  useEffect(() => save(data), [data])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2800)
    return () => clearTimeout(t)
  }, [toast])
  useEffect(() => {
    const onHash = () => setView(hashView())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = (v) => {
    setView(v)
    try { history.replaceState(null, '', '#' + v) } catch { /* ignoré */ }
    window.scrollTo(0, 0)
  }
  const close = () => setModal(null)

  /* ----- actions ----- */
  const submitMove = (payload) => {
    const res = addMovement(data, user, payload)
    if (res.error) return res.error
    setData(res.data)
    close()
    setToast('Mouvement enregistré.')
    return null
  }
  const submitProduct = (id, f) => {
    const ref = f.ref.trim().toUpperCase()
    if (data.products.some((p) => p.ref === ref && String(p.id) !== String(id))) {
      return 'Cette référence existe déjà. Choisis-en une autre.'
    }
    const vals = { ref, nom: f.nom.trim(), cat: f.cat.trim(), pa: +f.pa, pv: +f.pv, seuil: +f.seuil }
    setData(
      id
        ? { ...data, products: data.products.map((p) => (p.id === +id ? { ...p, ...vals } : p)) }
        : { ...data, nextP: data.nextP + 1, products: [...data.products, { id: data.nextP, qty: 0, ...vals }] }
    )
    close()
    setToast(id ? 'Produit modifié.' : 'Produit créé.')
    return null
  }
  const submitSupplier = (id, f) => {
    const vals = { nom: f.nom.trim(), tel: f.tel.trim(), email: f.email.trim() }
    setData(
      id
        ? { ...data, suppliers: data.suppliers.map((s) => (s.id === +id ? { ...s, ...vals } : s)) }
        : { ...data, nextS: data.nextS + 1, suppliers: [...data.suppliers, { id: data.nextS, ...vals }] }
    )
    close()
    setToast(id ? 'Fournisseur modifié.' : 'Fournisseur ajouté.')
  }
  const reset = () => {
    setData(seed())
    setToast('Données de démonstration réinitialisées.')
  }

  const openMove = (pid, type) => setModal({ kind: 'move', pid, type })
  const openProduct = (id) => setModal({ kind: 'product', id })
  const openSupplier = (id) => setModal({ kind: 'supplier', id })
  const openCsv = (rows) => setModal({ kind: 'csv', rows })

  if (!user) return <Login users={data.users} onLogin={(u) => { setUser(u); setView(hashView()) }} />

  const pages = {
    tableau: <Dashboard data={data} user={user} go={go} openMove={openMove} />,
    produits: <Products data={data} user={user} openProduct={openProduct} openCsv={openCsv} />,
    mouvements: <Movements data={data} user={user} openMove={openMove} openCsv={openCsv} />,
    fournisseurs: <Suppliers data={data} user={user} openSupplier={openSupplier} />,
    alertes: <Alerts data={data} user={user} openMove={openMove} />,
  }

  return (
    <>
      <div className="shell">
        <Sidebar user={user} view={view} alertCount={alerts(data).length}
          onNav={go} onLogout={() => setUser(null)} onReset={reset} />
        <main>{pages[view]}</main>
      </div>

      {modal?.kind === 'move' && (
        <MoveModal data={data} initialPid={modal.pid} initialType={modal.type} onSubmit={submitMove} onClose={close} />
      )}
      {modal?.kind === 'product' && (
        <ProductModal data={data} productId={modal.id} onSubmit={submitProduct} onClose={close} />
      )}
      {modal?.kind === 'supplier' && (
        <SupplierModal data={data} supplierId={modal.id} onSubmit={submitSupplier} onClose={close} />
      )}
      {modal?.kind === 'csv' && <CsvModal rows={modal.rows} onCopied={setToast} onClose={close} />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
