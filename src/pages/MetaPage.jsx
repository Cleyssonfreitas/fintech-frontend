import { useEffect, useState } from 'react'
import api from '../api/api'

export default function MetaPage(){
  const [items, setItems] = useState([])
  const [titulo, setTitulo] = useState('')
  const [valor, setValor] = useState('')

  useEffect(()=>{ load() }, [])

  async function load(){
    try{
      const data = await api.list('/meta')
      setItems(data)
    }catch(e){ console.error(e) }
  }

  async function add(e){
    e.preventDefault()
    if(!titulo || !valor) return alert('preencha os campos')
    const created = await api.create('/meta',{ titulo, valor })
    setItems([...items, created])
    setTitulo(''); setValor('')
  }

  async function remove(id){
    if(!confirm('Remover item?')) return
    await api.remove('/meta', id)
    setItems(items.filter(i=>i.id!==id))
  }

  return (
    <div className="app-container">
      <div className="card">
        <h3>Metas</h3>
        <form onSubmit={add}>
          <div className="form-row">
            <input placeholder="Título" value={titulo} onChange={e=>setTitulo(e.target.value)} />
            <input placeholder="Valor" value={valor} onChange={e=>setValor(e.target.value)} />
            <button className="primary" type="submit">Adicionar</button>
          </div>
        </form>

        <div className="list">
          {items.length===0 ? <p className="small-muted">Nenhuma meta encontrada.</p> : items.map(it=>(
            <div className="list-item" key={it.id}>
              <div>
                <strong>{it.titulo}</strong>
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
