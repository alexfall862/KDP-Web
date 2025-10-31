import { getPeople } from '../../../lib/api'

export default async function PeoplePage() {
  const people = await getPeople()
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 p-4">People</h1>
      <ul className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
        {people.map((p: any) => {
          const roles =
            Array.isArray(p.role) ? p.role :
            typeof p.role === 'string' ? [p.role] :
            []
          return (
            <li key={p.id} className="border p-3 rounded">
              <div className="font-semibold">{p.name}</div>
              <div className="text-sm text-gray-600">
                {roles.length ? roles.join(', ') : '—'}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
