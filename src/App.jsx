import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { supabase } from './supabase'
import Hud from './Hud'
import Leaderboard from './Leaderboard'
import { STRINGS, initialLang } from './i18n'
import {
  RESTAURANTS, TIMES, WINDOW_DAYS,
  kstDay, addDays, dayKey, kstClock, countdown, photoUrl, creditLinks,
} from './data'

const EMPTY = { date: null, time: null, party: 1, agree: false }
const MAX_PARTY = 8

function getPlayerId() {
  let id = localStorage.getItem('rw_player')
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem('rw_player', id)
  }
  return id
}

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const t = STRINGS[lang]
  const [player] = useState(getPlayerId)
  const [nick, setNick] = useState(() => localStorage.getItem('rw_nick') || '')
  const [askNick, setAskNick] = useState(() => !localStorage.getItem('rw_nick'))
  const [round, setRound] = useState(null)
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(false)
  const [sel, setSel] = useState(EMPTY)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null) // { kind: 'success', ... } or { kind: 'fail', code, params }
  const [wonRounds, setWonRounds] = useState(() => new Set())
  const [score, setScore] = useState(0)
  const [latest, setLatest] = useState(null)
  const [boardVersion, setBoardVersion] = useState(0)
  const [, setTick] = useState(0)
  const lastRefresh = useRef(0)

  // Language: remember it and keep <html lang> and the tab title in sync
  useEffect(() => {
    localStorage.setItem('rw_lang', lang)
    document.documentElement.lang = t.htmlLang
    document.title = t.title
  }, [lang, t])

  // Re-render a few times a second so a finished round is noticed without a refresh
  useEffect(() => {
    const timer = setInterval(() => setTick((n) => n + 1), 250)
    return () => clearInterval(timer)
  }, [])

  const refresh = useCallback(async () => {
    const now = performance.now()
    if (now - lastRefresh.current < 200) return // light anti-spam, still feels instant
    lastRefresh.current = now
    setLoading(true)
    const sent = Date.now()
    const { data, error } = await supabase.rpc('get_round')
    const got = Date.now()
    setLoading(false)
    if (error) {
      setResult({ kind: 'fail', code: 'connect' })
      return
    }
    setOffset(Date.parse(data.server_now) - (sent + got) / 2)
    setRound(data)
  }, [])

  useEffect(() => { refresh() }, [refresh])

  // Warm the cache with every cover photo so a new round never opens on a blank cover
  useEffect(() => {
    const w = window.innerWidth > 600 ? 960 : 640
    const timer = setTimeout(() => {
      RESTAURANTS.forEach((r) => { const img = new Image(); img.src = photoUrl(r.photo, w) })
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  // New round: clear the form
  useEffect(() => { setSel(EMPTY) }, [round?.round_id])

  useEffect(() => {
    supabase.from('claims').select('id', { count: 'exact', head: true }).eq('player_id', player)
      .then(({ count }) => setScore(count ?? 0))
  }, [player])

  // Live feed of bookings
  useEffect(() => {
    const ch = supabase
      .channel('claims-feed')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'claims' }, (p) => {
        setLatest(p.new)
        setBoardVersion((v) => v + 1)
      })
      .subscribe()
    return () => { supabase.removeChannel(ch) }
  }, [])

  const serverNow = Date.now() + offset
  const stale = round ? serverNow >= Date.parse(round.next_opens_at) : false
  const full = round ? round.winners.length >= round.capacity : false
  const wonThis = round ? wonRounds.has(round.round_id) : false
  const open = Boolean(round) && !stale && !full && !wonThis

  const restaurant = RESTAURANTS[round?.restaurant ?? 0]
  const shop = restaurant[lang]

  const days = useMemo(() => {
    if (!round) return []
    const base = kstDay(Date.parse(round.opens_at))
    return Array.from({ length: WINDOW_DAYS }, (_, k) => addDays(base, k))
  }, [round])

  const targetDay = round && days.length ? dayKey(days[round.day_offset]) : null
  const canBook = open && sel.date && sel.time !== null && sel.agree && !submitting

  async function book() {
    if (!canBook) return
    setSubmitting(true)
    const { data, error } = await supabase.rpc('claim_slot', {
      p_round: round.round_id,
      p_player: player,
      p_nickname: nick,
      p_date: sel.date,
      p_time_index: sel.time,
      p_party: sel.party,
    })
    setSubmitting(false)
    if (error) {
      setResult({ kind: 'fail', code: 'send' })
      return
    }
    if (data.ok) {
      setWonRounds((s) => new Set(s).add(round.round_id))
      setScore((s) => s + 1)
      setResult({
        kind: 'success',
        reaction: data.reaction_ms,
        restaurant: round.restaurant,
        date: sel.date,
        time: sel.time,
        party: sel.party,
      })
      return
    }
    if (data.reason === 'full') {
      setRound((r) => ({ ...r, winners: data.winners ?? r.winners }))
      const w = data.winners?.[0]
      setResult({ kind: 'fail', code: 'full', params: w ? { name: w.nickname, ms: w.reaction_ms } : {} })
    } else if (data.reason === 'wrong_choice') {
      setResult({ kind: 'fail', code: 'wrong_choice', params: { party: round.party_size } })
    } else if (data.reason === 'already_claimed') {
      setWonRounds((s) => new Set(s).add(round.round_id))
      setResult({ kind: 'fail', code: 'already_claimed' })
    } else if (data.reason === 'expired') {
      setResult({ kind: 'fail', code: 'expired' })
    } else {
      setResult({ kind: 'fail', code: 'other' })
    }
  }

  function saveNick(e) {
    e.preventDefault()
    const v = new FormData(e.currentTarget).get('nick').toString().trim().slice(0, 16)
    if (!v) return
    localStorage.setItem('rw_nick', v)
    setNick(v)
    setAskNick(false)
  }

  function prettyDate(key) {
    const [y, m, d] = key.split('-').map(Number)
    const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay()
    return t.prettyDate(m - 1, d, t.dowName[dow])
  }

  // Notice above the form when booking isn't possible
  let notice
  if (!round) notice = { title: t.loading }
  else if (stale) notice = { title: t.staleTitle, body: t.staleBody, tone: 'hot' }
  else if (wonThis) notice = {
    title: t.wonTitle,
    body: t.wonBody(kstClock(Date.parse(round.next_opens_at)), countdown(Date.parse(round.next_opens_at) - serverNow)),
  }
  else if (full) notice = {
    title: t.fullTitle,
    body: t.fullBody(
      round.winners.map((w) => t.winnerItem(w.nickname, t.secs(w.reaction_ms))).join(', '),
      kstClock(Date.parse(round.next_opens_at)),
    ),
  }
  else notice = { title: t.openTitle, body: t.openBody, tone: 'open' }

  // Result sheet text, built at render time so it follows the language switch
  let failText = null
  if (result && result.kind === 'fail') {
    const [title, body] = t.errors[result.code] ?? t.errors.other
    const p = result.params ?? {}
    failText = { title, body: body({ ...p, secs: p.ms != null ? t.secs(p.ms) : '' }) }
  }

  return (
    <div className="page">
      <Hud t={t} offset={offset} round={round} score={score} latest={latest} />

      <div className="layout">
        <main className="booking">
          <div className="appbar">
            <span className="appbar-brand"><i aria-hidden="true">{t.badge}</i>{t.brand}</span>
            <div className="appbar-actions">
              <button className="lang-chip" onClick={() => setLang(lang === 'en' ? 'ko' : 'en')}
                aria-label={t.langSwitchLabel} lang={lang === 'en' ? 'ko' : 'en'}>
                {t.langSwitch}
              </button>
              <button className="nick-chip" onClick={() => setAskNick(true)} aria-label={t.nickChange}>
                {nick || t.nickEmpty}
              </button>
            </div>
          </div>

          <section className="shop">
            <div className="shop-cover" style={{ background: restaurant.tint }}>
              <img
                key={restaurant.photo.id}
                src={photoUrl(restaurant.photo, 640)}
                srcSet={`${photoUrl(restaurant.photo, 640)} 640w, ${photoUrl(restaurant.photo, 960)} 960w`}
                sizes="(min-width: 600px) 480px, 100vw"
                alt=""
                onLoad={(e) => e.currentTarget.classList.add('is-loaded')}
              />
              <p className="shop-credit">
                {t.photoBy}{' '}
                <a href={creditLinks(restaurant.photo).author} target="_blank" rel="noreferrer">{restaurant.photo.by}</a>
                {' '}{t.photoOn}{' '}
                <a href={creditLinks(restaurant.photo).site} target="_blank" rel="noreferrer">Unsplash</a>
              </p>
            </div>
            <div className="shop-info">
              <p className="shop-cat">{shop.cat}</p>
              <h1>{shop.name}</h1>
              <p className="shop-meta">
                <span className="star">★ {restaurant.rating.toFixed(2)}</span>
                <span>{t.reviews(restaurant.reviews)}</span>
              </p>
              <p className="shop-addr">{shop.area}</p>
            </div>
          </section>

          <div className={`notice${notice.tone ? ` is-${notice.tone}` : ''}`} role="status">
            <strong>{notice.title}</strong>
            {notice.body && <p>{notice.body}</p>}
          </div>

          <section className="step" aria-labelledby="s-date">
            <h2 id="s-date">{t.dateStep}</h2>
            <Calendar t={t} days={days} target={open ? targetDay : null} value={sel.date}
              onPick={(d) => setSel((s) => ({ ...s, date: d }))} />
          </section>

          <section className="step" aria-labelledby="s-time">
            <h2 id="s-time">{t.timeStep}</h2>
            {!sel.date && open && <p className="step-hint">{t.timeHint}</p>}
            {[false, true].map((pm) => (
              <div key={String(pm)} className="times">
                <h3>{pm ? t.pm : t.am}</h3>
                <div className="time-grid">
                  {TIMES.filter((x) => x.pm === pm).map((x) => {
                    const avail = open && sel.date === targetDay && x.index === round.time_index
                    return (
                      <button
                        key={x.index}
                        className={`time${sel.time === x.index ? ' is-on' : ''}`}
                        disabled={!avail}
                        aria-pressed={sel.time === x.index}
                        onClick={() => setSel((s) => ({ ...s, time: x.index }))}
                      >
                        {x.label}
                        {!avail && <small>{t.timeFull}</small>}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </section>

          <section className="step" aria-labelledby="s-party">
            <h2 id="s-party">{t.partyStep}</h2>
            <div className="party">
              <div>
                <p className="party-label">{t.adults}</p>
                {open && <p className="step-hint">{t.partyHint(round.party_size)}</p>}
              </div>
              <div className="stepper">
                <button aria-label={t.partyLess} disabled={sel.party <= 1}
                  onClick={() => setSel((s) => ({ ...s, party: s.party - 1 }))}>−</button>
                <output aria-live="polite">{sel.party}</output>
                <button aria-label={t.partyMore} disabled={sel.party >= MAX_PARTY}
                  onClick={() => setSel((s) => ({ ...s, party: s.party + 1 }))}>+</button>
              </div>
            </div>
          </section>

          <section className="step" aria-labelledby="s-agree">
            <h2 id="s-agree">{t.agreeStep}</h2>
            <label className="agree">
              <input type="checkbox" checked={sel.agree}
                onChange={(e) => setSel((s) => ({ ...s, agree: e.target.checked }))} />
              <span><b>{t.agreeReq}</b> {t.agreeText}</span>
            </label>
          </section>

          <div className="cta">
            <button className={`cta-refresh${loading ? ' is-loading' : ''}`} onClick={refresh}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{t.refresh}</span>
            </button>
            <button className="cta-book" disabled={!canBook} onClick={book}>
              {submitting ? t.booking : t.book}
            </button>
          </div>
        </main>

        <aside className="side">
          <Leaderboard t={t} version={boardVersion} me={nick} />
          <section className="howto" aria-labelledby="howto-title">
            <h2 id="howto-title">{t.howTitle}</h2>
            <ol>
              {t.how(t.every(round?.interval_seconds ?? 120)).map((item, i) => <li key={i}>{item}</li>)}
            </ol>
          </section>
        </aside>
      </div>

      {askNick && (
        <div className="sheet-backdrop">
          <form className="sheet" onSubmit={saveNick}>
            <h2>{t.nickTitle}</h2>
            <p>{t.nickBody}</p>
            <input name="nick" defaultValue={nick} maxLength={16} autoFocus required placeholder={t.nickPlaceholder} />
            <button type="submit" className="cta-book">{t.start}</button>
            <button type="button" className="lang-chip sheet-lang" onClick={() => setLang(lang === 'en' ? 'ko' : 'en')}
              lang={lang === 'en' ? 'ko' : 'en'}>
              {t.langSwitch}
            </button>
          </form>
        </div>
      )}

      {result && (
        <div className="sheet-backdrop" onClick={() => setResult(null)}>
          <div className={`sheet result is-${result.kind}`} role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            {result.kind === 'success' ? (
              <>
                <p className="result-badge">{t.confirmed}</p>
                <h2>{RESTAURANTS[result.restaurant][lang].name}</h2>
                <dl>
                  <div><dt>{t.rDate}</dt><dd>{prettyDate(result.date)} {t.timeText(TIMES[result.time])}</dd></div>
                  <div><dt>{t.rParty}</dt><dd>{t.rPartyVal(result.party)}</dd></div>
                  <div><dt>{t.rSpeed}</dt><dd>{t.secs(result.reaction)}</dd></div>
                </dl>
                <p className="result-score">{t.rScore(score)}</p>
              </>
            ) : (
              <>
                <h2>{failText.title}</h2>
                <p>{failText.body}</p>
              </>
            )}
            <button className="cta-book" onClick={() => setResult(null)} autoFocus>{t.ok}</button>
          </div>
        </div>
      )}
    </div>
  )
}

function Calendar({ t, days, target, value, onPick }) {
  if (!days.length) return <div className="cal is-empty" />
  const a = days[0]
  const b = days[days.length - 1]
  const cells = [...Array(a.dow).fill(null), ...days]
  const monthLabel = a.m === b.m && a.y === b.y ? t.month(a.y, a.m) : t.monthRange(a.y, a.m, b.y, b.m)

  return (
    <div className="cal">
      <p className="cal-month">{monthLabel}</p>
      <div className="cal-grid">
        {t.dowShort.map((d, i) => (
          <span key={i} className={`cal-dow${i === 0 ? ' sun' : i === 6 ? ' sat' : ''}`}>{d}</span>
        ))}
        {cells.map((d, i) => {
          if (!d) return <span key={`b${i}`} />
          const k = dayKey(d)
          const avail = k === target
          return (
            <button
              key={k}
              className={`cal-day${value === k ? ' is-on' : ''}${avail ? ' is-avail' : ''}${d.dow === 0 ? ' sun' : d.dow === 6 ? ' sat' : ''}`}
              disabled={!avail}
              aria-pressed={value === k}
              aria-label={t.dayLabel(d.m, d.d, avail)}
              onClick={() => onPick(k)}
            >
              {d.d}
            </button>
          )
        })}
      </div>
    </div>
  )
}
