import { useEffect, useState } from 'react'
import api from '../api/api'

export default function Gastos(){
  const [items, setItems] = useState([])
  const [descricao, setDescricao] = useState('')
  const [valor, setValor] = useState('')

  useEffect(()=>{ load() }, [])

  async function load(){
    const data = await api.list('/gastos')
    setItems(data)
  }

  async function add(e){
    e.preventDefault()
    if(!descricao || !valor) return alert('preencha os campos')
    const created = await api.create('/gastos',{ descricao, valor })
    setItems([...items, created])
    setDescricao(''); setValor('')
  }

  async function remove(id){
    if(!confirm('Remover gasto?')) return
    await api.remove('/gastos', id)
    setItems(items.filter(i=>i.id!==id))
  }

  return (
    <div className="app-container">
      <div className="card">
        <h3>Gastos</h3>
        <form onSubmit={add}>
          <div className="form-row">
            <input placeholder="Descrição" value={descricao} onChange={e=>setDescricao(e.target.value)} />
            <input placeholder="Valor" value={valor} onChange={e=>setValor(e.target.value)} />
            <button className="primary" type="submit">Adicionar</button>
          </div>
        </form>

        <div className="list">
          {items.length===0 ? <p className="small-muted">Nenhum gasto registrado.</p> : items.map(it=>(
            <div className="list-item" key={it.id}>
              <div>
                <strong>{it.descricao}</strong>
                <div className="small-muted">R$ {it.valor}</div>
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
