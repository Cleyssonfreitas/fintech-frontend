import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Login(){
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    // simple fake auth
    if(email === 'teste@fintech.com' && senha === '123456'){
      localStorage.setItem('auth', 'true')
      navigate('/')
    } else {
      alert('Credenciais inválidas. Use teste@fintech.com / 123456')
    }
  }

  return (
    <div className="app-container">
      <div className="card" style={{maxWidth:420, margin:'32px auto'}}>
        <h2>Login - Fintech</h2>
        <p className="small-muted">Use as credenciais de teste no README.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div className="form-row">
            <input type="password" placeholder="Senha" value={senha} onChange={e=>setSenha(e.target.value)} required />
          </div>
          <div style={{display:'flex', justifyContent:'flex-end'}}>
            <button className="primary" type="submit">Entrar</button>
          </div>
        </form>
      </div>
    </div>
  )
}
