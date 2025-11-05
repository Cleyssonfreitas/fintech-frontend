import { Link } from 'react-router-dom'
export default function Home(){
  return (
    <div className="app-container">
      <div className="card">
        <h2>Bem-vindo à Fintech</h2>
        <p className="small-muted">Projeto frontend com 3 entidades: Meta, Gastos e Contas.</p>
        <div style={{display:'flex', gap:12, marginTop:12}}>
          <Link to="/meta"><button className="primary">Gerenciar Metas</button></Link>
          <Link to="/gastos"><button className="primary">Gerenciar Gastos</button></Link>
          <Link to="/contas"><button className="primary">Gerenciar Contas</button></Link>
        </div>
      </div>
    </div>
  )
}
