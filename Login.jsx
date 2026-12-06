import { useState } from 'react'
import { ROLES } from './store'
import { Logo } from './Sidebar'

export default function Login({ users, onLogin }) {
  const [uid, setUid] = useState(users[0].id)
  return (
    <div className="login">
      <div className="panel">
        <div className="brand"><i><Logo /></i>StockSimple</div>
        <div>
          <h1>Connexion</h1>
          <p className="muted" style={{ margin: '6px 0 0' }}>
            Version de démonstration : choisis un profil pour voir ce que chaque rôle peut faire.
            Les données restent dans ton navigateur.
          </p>
        </div>
        <form
          className="profiles"
          onSubmit={(e) => { e.preventDefault(); onLogin(users.find((u) => u.id === uid)) }}
        >
          {users.map((u) => (
            <label key={u.id}>
              <input type="radio" name="uid" checked={uid === u.id} onChange={() => setUid(u.id)} />
              <span><b>{u.nom}</b> · {ROLES[u.role]}<small>{u.desc}</small></span>
            </label>
          ))}
          <button className="btn primary" type="submit" style={{ marginTop: 6 }}>Entrer</button>
        </form>
      </div>
    </div>
  )
}
