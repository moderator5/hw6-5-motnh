import { Routes, Route, Link } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import Home from './pages/Home'
import About from './pages/About'

const User = lazy(() => import('./pages/User'))

export default function App() {
  return (
    <>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/user/1">User</Link>
      </nav>

      <Suspense fallback={<p className="loader">Загрузка..</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/user/:id" element={<User />} />
        </Routes>
      </Suspense>
    </>
  )
}
