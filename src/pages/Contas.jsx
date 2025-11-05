import { useEffect, useState } from 'react'
import api from '../api/api'

export default function Contas(){
  const [items, setItems] = useState([])
  const [nome, setNome] = useState('')
  const [saldo, setSaldo] = useState('')

  useEffect(()=>{ load() }, [])

  async function load(){
    const data = await api.list('/contas')
    setItems(data)
  }

  async function add(e){
    e.preventDefault()
    if(!nome || !saldo) return alert('preencha os campos')
    const created = await api.create('/contas',{ nome, saldo })
    setItems([...items, created])
    setNome(''); setSaldo('')
  }

  async function remove(id){
    if(!confirm('Remover conta?')) return
    await api.remove('/contas', id)
    setItems(items.filter(i=>i.id!==id))
  }

  return (
    <div className="app-container">
      <div className="card">
        <h3>Contas</h3>
        <form onSubmit={add}>
          <div className="form-row">
            <input placeholder="Nome da conta" value={nome} onChange={e=>setNome(e.target.value)} />
            <input placeholder="Saldo" value={saldo} onChange={e=>setSaldo(e.target.value)} />
            <button className="primary" type="submit">Adicionar</button>
          </div>
        </form>

        <div className="list">
          {items.length===0 ? <p className="small-muted">Nenhuma conta registrada.</p> : items.map(it=>(
            <div className="list-item" key={it.id}>
              <div>
                <strong>{it.nome}</strong>
                <div className="small-muted">R$ {it.saldo}</div>
              </div>
              <div>
                <button onClick={()=>remove(it.id)}>Remover</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
