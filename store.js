// Données de démonstration + règles métier.
// Dans le vrai projet, les règles (stock jamais négatif, rôles) sont appliquées par l'API FastAPI.
// Ici elles tournent côté navigateur pour pouvoir montrer l'interface sans base de données.

export const ROLES = { admin: 'Administrateur', mag: 'Magasinier', lect: 'Consultation' }
export const TYPES = { entree: 'Entrée', sortie: 'Sortie', ajust: 'Ajustement' }
export const VIEWS = ['tableau', 'produits', 'mouvements', 'fournisseurs', 'alertes']
export const TITLES = {
  tableau: 'Tableau de bord',
  produits: 'Produits',
  mouvements: 'Mouvements',
  fournisseurs: 'Fournisseurs',
  alertes: 'À réapprovisionner',
}

const KEY = 'stocksimple-react-demo-v1'

export const money = (n) => Math.round(n).toLocaleString('fr-FR') + ' DA'
export const dt = (iso) =>
  new Date(iso).toLocaleString('fr-FR', {
    day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
  })

export function seed() {
  const now = Date.now()
  const D = 864e5
  const users = [
    { id: 1, nom: 'Karim Bensalem', role: 'admin', desc: 'Gère tout : produits, fournisseurs, mouvements.' },
    { id: 2, nom: 'Samira Merabet', role: 'mag', desc: 'Saisit les entrées, sorties et ajustements.' },
    { id: 3, nom: 'Yacine Louali', role: 'lect', desc: 'Consulte le stock, sans rien modifier.' },
  ]
  const suppliers = [
    { id: 1, nom: 'Quincaillerie Atlas', tel: '0550 12 34 56', email: 'commandes@atlas.example' },
    { id: 2, nom: 'ÉlecPro Distribution', tel: '0661 22 33 44', email: 'ventes@elecpro.example' },
    { id: 3, nom: 'Peintures du Sahel', tel: '0770 55 66 77', email: 'contact@sahel-peintures.example' },
    { id: 4, nom: 'SécuriChantier', tel: '0555 98 76 54', email: 'info@securichantier.example' },
  ]
  // [ref, nom, catégorie, prix achat, prix vente, seuil, entrée initiale, sorties, fournisseur]
  const defs = [
    ['VIS-001', 'Vis à bois 4x40 (boîte de 200)', 'Visserie', 250, 350, 20, 120, [20, 25, 30, 18], 1],
    ['PEI-010', 'Peinture blanche mate 10 L', 'Peinture', 4200, 5500, 8, 30, [6, 5, 7, 5], 3],
    ['GAN-002', 'Gants de protection (paire)', 'EPI', 180, 300, 30, 100, [25, 30, 20, 25], 4],
    ['CLO-005', 'Clous 70 mm (kg)', 'Visserie', 220, 320, 15, 60, [10, 12], 1],
    ['PER-020', 'Perceuse sans fil 18 V', 'Outillage', 14500, 18900, 3, 10, [2, 2, 1], 1],
    ['COL-003', 'Colle polyuréthane 750 g', 'Consommables', 650, 900, 10, 40, [8, 9, 6, 5], 1],
    ['CAB-015', 'Câble 2,5 mm² (rouleau 100 m)', 'Électricité', 9800, 12500, 4, 12, [3, 2, 2], 2],
    ['AMP-007', 'Ampoule LED 9 W', 'Électricité', 120, 200, 50, 150, [40, 35, 30], 2],
    ['MAR-004', 'Marteau 500 g', 'Outillage', 900, 1300, 5, 15, [3, 2], 1],
    ['RUB-009', 'Ruban adhésif 50 mm', 'Consommables', 90, 150, 25, 80, [15, 20, 10], 1],
    ['CAS-011', 'Casque de chantier', 'EPI', 700, 1100, 6, 20, [5, 4, 3, 3], 4],
    ['DIS-012', 'Disque à tronçonner 125 mm', 'Consommables', 150, 250, 30, 90, [12, 10, 8], 1],
  ]
  const products = []
  const mv = []
  defs.forEach((d, i) => {
    const p = { id: i + 1, ref: d[0], nom: d[1], cat: d[2], pa: d[3], pv: d[4], seuil: d[5], qty: 0 }
    products.push(p)
    mv.push({ pid: p.id, type: 'entree', delta: d[6], date: now - (45 + (i % 3)) * D - i * 37e5, uid: i % 2 ? 1 : 2, sid: d[8], comment: 'Stock initial' })
    d[7].forEach((q, k) =>
      mv.push({ pid: p.id, type: 'sortie', delta: -q, date: now - (36 - k * 8 - (i % 5)) * D - i * 21e5, uid: (i + k) % 2 ? 2 : 1, sid: null, comment: k % 2 ? 'Vente comptoir' : 'Consommation atelier' })
    )
  })
  mv.push({ pid: 4, type: 'ajust', delta: -2, date: now - 5 * D, uid: 1, sid: null, comment: "Casse constatée à l'inventaire" })
  mv.push({ pid: 6, type: 'entree', delta: 6, date: now - 9 * D, uid: 2, sid: 1, comment: 'Livraison complémentaire' })
  mv.push({ pid: 9, type: 'entree', delta: 5, date: now - 3 * D, uid: 2, sid: 1, comment: 'Réassort' })
  mv.sort((a, b) => a.date - b.date)
  const byId = {}
  products.forEach((p) => (byId[p.id] = p))
  mv.forEach((m, i) => {
    const p = byId[m.pid]
    p.qty += m.delta
    m.after = p.qty
    m.id = i + 1
    m.date = new Date(m.date).toISOString()
  })
  mv.reverse()
  return {
    users, suppliers, products, movements: mv,
    nextP: products.length + 1, nextS: suppliers.length + 1, nextM: mv.length + 1,
  }
}

export function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) { /* stockage indisponible : on repart de la démo */ }
  return seed()
}
export function save(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)) } catch (e) { /* ignoré */ }
}

export const findProduct = (d, id) => d.products.find((p) => p.id === +id)
export const findSupplier = (d, id) => d.suppliers.find((s) => s.id === +id)
export const findUser = (d, id) => d.users.find((u) => u.id === +id)

// Un produit est « sous le seuil » quand sa quantité est strictement inférieure au seuil.
export const status = (p) =>
  p.qty === 0 ? ['rupture', 'Rupture'] : p.qty < p.seuil ? ['bas', 'Sous le seuil'] : ['ok', 'En stock']
export const alerts = (d) =>
  d.products.filter((p) => p.qty < p.seuil).sort((a, b) => a.qty / a.seuil - b.qty / b.seuil)

// Permissions par rôle
export const can = (role) => ({
  products: role === 'admin',
  suppliers: role === 'admin',
  move: role !== 'lect',
})

// Enregistre un mouvement. Retourne { error } si une règle est violée, sinon { data } (nouvel état).
export function addMovement(d, user, { pid, type, value, sid, comment }) {
  const p = findProduct(d, pid)
  if (!p) return { error: 'Choisis un produit.' }
  if (!can(user.role).move) return { error: 'Ton rôle ne permet pas de saisir des mouvements.' }
  const v = Number(value)
  if (!Number.isInteger(v)) return { error: 'La quantité doit être un nombre entier.' }
  let delta
  if (type === 'entree') {
    if (v < 1) return { error: 'La quantité reçue doit être au moins 1.' }
    if (!sid) return { error: 'Choisis le fournisseur de cette livraison.' }
    delta = v
  } else if (type === 'sortie') {
    if (v < 1) return { error: 'La quantité sortie doit être au moins 1.' }
    if (v > p.qty) return { error: `Sortie refusée : il ne reste que ${p.qty} en stock pour « ${p.nom} ».` }
    delta = -v
  } else {
    if (v < 0) return { error: 'Le stock compté ne peut pas être négatif.' }
    delta = v - p.qty
    if (delta === 0) return { error: 'Le stock compté est identique au stock du système : aucun ajustement nécessaire.' }
    if (!String(comment || '').trim()) return { error: "Explique l'ajustement dans le commentaire (casse, erreur de saisie, inventaire…)." }
  }
  const after = p.qty + delta
  const movement = {
    id: d.nextM, pid: p.id, type, delta,
    date: new Date().toISOString(), uid: user.id,
    sid: type === 'entree' ? +sid : null,
    comment: String(comment || '').trim(), after,
  }
  return {
    data: {
      ...d,
      nextM: d.nextM + 1,
      products: d.products.map((x) => (x.id === p.id ? { ...x, qty: after } : x)),
      movements: [movement, ...d.movements],
    },
  }
}
