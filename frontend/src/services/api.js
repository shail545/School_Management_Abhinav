const base = import.meta.env.VITE_API_BASE || 'http://localhost:8080'

async function request(path, method='GET', body){
  const headers = { 'Content-Type': 'application/json' }
  const token = localStorage.getItem('token')
  if(token){ headers['Authorization'] = `Bearer ${token}` }
  const res = await fetch(base + path, {
    method, headers, body: body ? JSON.stringify(body) : undefined
  })
  if(!res.ok) throw new Error(await res.text())
  return res.json()
}

export const api = {
  get: (p) => request(p, 'GET'),
  post: (p, b) => request(p, 'POST', b),
  del: (p) => request(p, 'DELETE')
}
