import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export default function Leaderboard({ t, version, me }) {
  const [tab, setTab] = useState('wins')
  const [wins, setWins] = useState([])
  const [fastest, setFastest] = useState([])
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    const timer = setTimeout(async () => {
      const [a, b] = await Promise.all([
        supabase.rpc('get_leaderboard', { p_limit: 20 }),
        supabase.rpc('get_fastest', { p_limit: 20 }),
      ])
      if (cancelled) return
      if (a.error || b.error) { setFailed(true); return }
      setFailed(false)
      setWins(a.data)
      setFastest(b.data)
    }, version ? 400 : 0)
    return () => { cancelled = true; clearTimeout(timer) }
  }, [version])

  const rows = tab === 'wins' ? wins : fastest

  return (
    <section className="board" aria-labelledby="board-title">
      <h2 id="board-title">{t.boardTitle}</h2>
      <div className="board-tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'wins'} onClick={() => setTab('wins')}>{t.tabWins}</button>
        <button role="tab" aria-selected={tab === 'fast'} onClick={() => setTab('fast')}>{t.tabFast}</button>
      </div>
      {failed && <p className="board-empty">{t.boardError}</p>}
      {!failed && rows.length === 0 && <p className="board-empty">{t.boardEmpty}</p>}
      <ol className="board-list">
        {rows.map((r, i) => (
          <li key={`${tab}-${i}`} className={r.nickname === me ? 'is-me' : undefined}>
            <span className="board-rank">{i + 1}</span>
            <span className="board-name">{r.nickname}</span>
            {tab === 'wins' ? (
              <span className="board-val">{t.winsVal(Number(r.wins))} <small>{t.best(t.secs(r.best_ms))}</small></span>
            ) : (
              <span className="board-val"><b>{t.secs(r.reaction_ms)}</b></span>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
