// PROFILO: l'andamento degli allenamenti. Numeri principali, grafici a barre (fatti in CSS)
// degli ultimi allenamenti e il calendario delle ultime 4 settimane.
import Tabbar from './Tabbar.jsx'
import { IconFlame } from './Icons.jsx'
import { formatKg } from '../config/exercises.js'
import { dayNumber, REST_DAYS_ALLOWED } from '../config/progress.js'
import { formatTime, minutesLabel } from '../hooks/useNow.js'

// Grafico a barre: ogni barra è alta in proporzione al valore più grande
function Bars({ title, items, format }) {
  const max = Math.max(1, ...items.map((i) => i.value))
  return (
    <div className="chart">
      <div className="label">{title}</div>
      {items.length === 0 ? (
        <p className="small-note">Ancora nessun allenamento: finisci una routine e lo vedi qui.</p>
      ) : (
        <div className="bars" role="img" aria-label={`${title}: ${items.map((i) => format(i.value)).join(', ')}`}>
          {items.map((it, i) => (
            <div key={i} className="bar-col">
              <em>{format(it.value)}</em>
              <span style={{ height: `${(it.value / max) * 100}%` }} />
              <small>{it.label}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const dayLabel = (ts) => new Date(ts).toLocaleDateString('it-IT', { day: 'numeric', month: 'numeric' })

export default function Profile({ progress, onTab }) {
  const { history, stats, streak, info, idleDays } = progress
  const recent = history.slice(-8)
  const today = dayNumber(Date.now())
  const trainedDays = new Set(history.map((h) => dayNumber(h.at)))
  // ultime 4 settimane: 28 quadratini, pieni = giorno con allenamento
  const days = Array.from({ length: 28 }, (_, i) => today - 27 + i)

  return (
    <main className="sheet-screen profile">
      <header className="sheet-head">
        <h1>Il tuo andamento</h1>
        <span className="count-chip">Liv. {info.level}</span>
      </header>

      <div className="sheet-scroll">
        <div className="streak-card">
          <IconFlame />
          <div>
            <strong>
              {streak} {streak === 1 ? 'giorno' : 'giorni'} di fila
            </strong>
            <small>
              {streak > 1
                ? `Bonus streak: +${Math.min(4, streak - 1)} XP a fine allenamento`
                : 'Allenati due giorni di fila per avere il bonus XP'}
              . Dopo {REST_DAYS_ALLOWED} giorni di pausa l'eroe perde un livello al giorno.
              {idleDays > 0 && history.length > 0 && ` Ultimo allenamento: ${idleDays === 1 ? 'ieri' : `${idleDays} giorni fa`}.`}
            </small>
          </div>
        </div>

        <div className="stats four">
          <div>
            <strong>{stats.workouts}</strong>
            <small>allenamenti</small>
          </div>
          <div>
            <strong>{minutesLabel(stats.avgSeconds)}</strong>
            <small>tempo medio</small>
          </div>
          <div>
            <strong>{stats.avgKg ? formatKg(Math.round(stats.avgKg)) : '–'}</strong>
            <small>kg medi</small>
          </div>
          <div>
            <strong>{stats.totalKg >= 1000 ? `${formatKg(Math.round(stats.totalKg / 100) / 10)} t` : formatKg(stats.totalKg)}</strong>
            <small>kg totali</small>
          </div>
        </div>

        <Bars
          title="Forza · kg sollevati per allenamento"
          items={recent.map((h) => ({ value: h.kg, label: dayLabel(h.at) }))}
          format={(v) => formatKg(Math.round(v))}
        />
        <Bars
          title="Tempo per allenamento"
          items={recent.map((h) => ({ value: h.seconds, label: dayLabel(h.at) }))}
          format={(v) => formatTime(v)}
        />

        <div className="chart">
          <div className="label">Ultime 4 settimane</div>
          <div className="calendar" role="img" aria-label={`${days.filter((d) => trainedDays.has(d)).length} giorni di allenamento nelle ultime 4 settimane`}>
            {days.map((d) => (
              <i key={d} className={`${trainedDays.has(d) ? 'on' : ''} ${d === today ? 'today' : ''}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bar">
        <Tabbar current="profile" onTab={onTab} />
      </div>
    </main>
  )
}
