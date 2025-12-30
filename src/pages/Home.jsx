import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="page">
      <h1>Home</h1>
      <button onClick={() => navigate('/user/5')}>
        Перейти к пользователю 5
      </button>
    </div>
  )
}
