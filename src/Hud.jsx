import { useEffect, useState } from 'react'
import { kstClock, countdown } from './data'

// Server clock (네이비즘 style) + countdown to the next opening.
export default function Hud({ t, offset, round, score, latest }) {
  const [now, setNow] = useState(() => Date.now() + offset)

  useEffect(() => {
    let raf
    const loop = () => {
      setNow(Date.now() + offset)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [offset])

  const next = round ? Date.parse(round.next_opens_at) : null
  const left = next ? next - now : null
  const opened = left !== null && left <= 0
  const progress = round && left !== null
    ? Math.min(1, Math.max(0, 1 - left / (round.interval_seconds * 1000)))
    : 0
  const urgent = left !== null && left > 0 && left <= 10_000

  return (
    <header className="hud" aria-label={t.serverTime}>
      <div className="hud-row">
        <div className="hud-clock">
          <span className="hud-caption">{t.serverTime}</span>
          <span className="hud-time" aria-live="off">{kstClock(now, true)}</span>
        </div>
        <div className={`hud-next${urgent ? ' is-urgent' : ''}${opened ? ' is-open' : ''}`}>
          <span className="hud-caption">{t.nextOpen}</span>
          <span className="hud-count">
            {left === null ? '--:--' : opened ? t.opened : countdown(left)}
          </span>
        </div>
        <div className="hud-score" title={t.myBookingsTitle}>
          <span className="hud-caption">{t.myBookings}</span>
          <span className="hud-count">{score}</span>
        </div>
      </div>
      <div className="hud-bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      {latest && (
        <p className="hud-ticker" key={latest.id}>
          {t.ticker(latest.nickname, t.secs(latest.reaction_ms))}
        </p>
      )}
    </header>
  )
}
