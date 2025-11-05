import axios from 'axios'

const BACKEND = 'http://localhost:8080' // expected backend location

const api = axios.create({
  baseURL: BACKEND,
  timeout: 3000
})

// Generic wrapper: try real backend, if fails, use localStorage mock
async function safeRequest(resource, method='get', data=null){
  try{
    if(method === 'get') {
      const res = await api.get(resource)
      return res.data
    } else if(method === 'post'){
      const res = await api.post(resource, data)
      return res.data
    } else if(method === 'put'){
      const res = await api.put(resource, data)
      return res.data
    } else if(method === 'delete'){
      const res = await api.delete(resource)
      return res.data
    }
  } catch(err){
    // fallback to mock stored in localStorage
    console.warn('Backend request failed, using local mock for', resource, err.message)
    return localMock(resource, method, data)
  }
}

// localStorage-based mock supporting /meta, /gastos, /contas
function localMock(resource, method, data){
  const collections = {
    '/meta': 'fintech_meta',
    '/gastos': 'fintech_gastos',
    '/contas': 'fintech_contas'
  }
  const key = collections[resource]
  if(!key) throw new Error('No mock for resource '+resource)
  const raw = localStorage.getItem(key) || '[]'
  const arr = JSON.parse(raw)

  if(method === 'get') return arr
  if(method === 'post'){
    const id = Date.now()
    const item = Object.assign({ id }, data)
    arr.push(item)
    localStorage.setItem(key, JSON.stringify(arr))
    return item
  }
  if(method === 'put'){
    if(!data.id) throw new Error('PUT requires id in body')
    const idx = arr.findIndex(a=>a.id===data.id)
    if(idx === -1) throw new Error('Not found')
    arr[idx] = data
    localStorage.setItem(key, JSON.stringify(arr))
    return data
  }
  if(method === 'delete'){
    // data is id
    const id = data
    const idx = arr.findIndex(a=>a.id===id)
    if(idx === -1) throw new Error('Not found')
    const removed = arr.splice(idx,1)[0]
    localStorage.setItem(key, JSON.stringify(arr))
    return removed
  }
}

export default {
  list: (resource) => safeRequest(resource, 'get'),
  create: (resource, body) => safeRequest(resource, 'post', body),
  update: (resource, body) => safeRequest(resource, 'put', body),
  remove: (resource, id) => safeRequest(resource, 'delete', id)
}
