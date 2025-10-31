import { getOrgs } from '../../../lib/api'

export default async function OrgsPage() {
  const orgs = await getOrgs()
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Organizations</h1>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {orgs.map((o:any) => (
          <li key={o.id} className="border p-3 rounded">
            <div className="font-semibold">{o.name}</div>
            <div className="text-sm text-gray-600">{o.scope} · {o.type}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
