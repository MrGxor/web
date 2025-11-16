import React, { useState, useEffect } from 'react'
import axios from 'axios'

export default function Admin(){
  const [token, setToken] = useState('')
  const [players, setPlayers] = useState([])
  const [msg, setMsg] = useState('')

  async function login(e){
    e.preventDefault();
    const password = e.target.password.value;
    try{
      const res = await axios.post('http://localhost:4000/api/admin/login', { password })
      setToken(res.data.token)
      setMsg('Login sukses')
      fetchPlayers(res.data.token)
    } catch(err){ setMsg('Login gagal') }
  }

  async function fetchPlayers(tok){
    const res = await axios.get('http://localhost:4000/api/admin/players', { headers: { 'x-admin-token': tok } })
    setPlayers(res.data.players)
  }

  async function verify(id){
    await axios.post(`http://localhost:4000/api/admin/players/${id}/verify`, {}, { headers: { 'x-admin-token': token } })
    fetchPlayers(token)
  }

  async function remove(id){
    await axios.delete(`http://localhost:4000/api/admin/players/${id}`, { headers: { 'x-admin-token': token } })
    fetchPlayers(token)
  }

  useEffect(()=>{
    if(token) fetchPlayers(token)
  }, [token])

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Admin Panel</h2>
      {!token && (
        <form onSubmit={login} className="bg-white p-4 rounded shadow mb-4">
          <div className="mb-2">{msg && <div className="text-sm text-green-600">{msg}</div>}</div>
          <input name="password" type="password" placeholder="admin password" className="border p-2 rounded w-full mb-2" />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Login</button>
        </form>
      )}

      {token && (
        <div className="space-y-3">
          {players.map(p=> (
            <div key={p.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
              <div>
                <div className="font-semibold">{p.name} {p.team_name && `- ${p.team_name}`}</div>
                <div className="text-sm text-gray-600">Mode: {p.mode} • Contact: {p.contact}</div>
              </div>
              <div className="space-x-2">
                <button onClick={()=>verify(p.id)} className="px-3 py-1 bg-green-600 text-white rounded">Verify</button>
                <button onClick={()=>remove(p.id)} className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
