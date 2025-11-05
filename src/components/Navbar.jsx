import { Link, useNavigate } from 'react-router-dom'

export default function Navbar(){
  const navigate = useNavigate()
  const auth = localStorage.getItem('auth')
  function logout(){
    localStorage.removeItem('auth')
    navigate('/login')
  }
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand">Fintech</Link>
        {auth && <>
          <Link to="/meta">Metas</Link>
          <Link to="/gastos">Gastos</Link>
          <Link to="/contas">Contas</Link>
        </>}
      </div>
      <div className="nav-right">
        {auth ? <button onClick={logout} className="btn">Sair</button> : <Link to="/login" className="btn">Entrar</Link>}
      </div>
    </nav>
  )
}
