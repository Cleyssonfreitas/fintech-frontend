import { Link } from 'react-router-dom'
export default function NotFound(){
  return (
    <div className="app-container">
      <div className="card">
        <h2>Página não encontrada (404)</h2>
        <p className="small-muted">Voltar para a <Link to='/'>página inicial</Link>.</p>
      </div>
    </div>
  )
}
