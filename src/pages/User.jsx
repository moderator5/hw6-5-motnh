import { useParams } from 'react-router-dom'

export default function User() {
  const { id } = useParams()

  return (
    <div className="page">
      <h1>User</h1>
      <p>ID пользователя: <b>{id}</b></p>
    </div>
  )
}
