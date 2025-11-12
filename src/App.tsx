// src/App.tsx
import React from 'react'

type User = { name: string; lastname: string; phone: string; email: string; location: string }

export default function App() {
  const [users, setUsers] = React.useState<User[] | null>(null)
  const [err, setErr] = React.useState<string | null>(null)

  React.useEffect(() => {
    let alive = true
    fetch('http://localhost/api/homepage/', { headers: { Accept: 'application/json' } })
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then(data => {
        if (!alive) return
        setUsers((data?.result ?? []) as User[])
      })
      .catch(e => {
        if (!alive) return
        setErr(String(e))
      })
    return () => { alive = false }
  }, [])

  if (err) return <div style={{color: 'crimson'}}>Ошибка: {err}</div>
  if (users === null) return <div>Загружаю…</div>

  return (
    <div style={{ padding: 16 }}>
      <h1>Админка React + Nette 🎉</h1>
      <ul>
        {users.map((u, i) => (
          <li key={i}>{u.name} {u.lastname} — {u.email} {u.location}</li>
        ))}
      </ul>
    </div>
  )
}
