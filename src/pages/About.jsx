import { useSearchParams } from 'react-router-dom'

const users = ['Askat', 'Aliya', 'Erbol', 'Ali', 'Emir']

export default function About() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('search') || ''

  const filteredUsers = users.filter(user =>
    user.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="page">
      <h1>About</h1>

      <input
        className="input"
        placeholder="Поиск по имени"
        value={query}
        onChange={(e) =>
          setSearchParams({ search: e.target.value })
        }
      />

      <ul>
        {filteredUsers.map(user => (
          <li key={user}>{user}</li>
        ))}
      </ul>
    </div>
  )
}
