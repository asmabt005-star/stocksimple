import { can } from './store'
import { PageHead } from './Ui'

export default function Suppliers({ data, user, openSupplier }) {
  const perms = can(user.role)
  return (
    <>
      <PageHead title="Fournisseurs">
        {perms.suppliers && <button className="btn primary" onClick={() => openSupplier()}>+ Nouveau fournisseur</button>}
      </PageHead>
      <div className="tablewrap">
        <table>
          <thead>
            <tr><th>Nom</th><th>Téléphone</th><th>E-mail</th><th className="r">Entrées liées</th>{perms.suppliers && <th></th>}</tr>
          </thead>
          <tbody>
            {data.suppliers.map((s) => (
              <tr key={s.id}>
                <td><b>{s.nom}</b></td>
                <td className="num">{s.tel}</td>
                <td>{s.email}</td>
                <td className="r num">{data.movements.filter((m) => m.sid === s.id).length}</td>
                {perms.suppliers && (
                  <td className="r"><button className="btn small" onClick={() => openSupplier(s.id)}>Modifier</button></td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
