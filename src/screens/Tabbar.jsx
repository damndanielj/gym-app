// Barra di navigazione in basso: Eroe (home), Esercizi (libreria), Profilo (andamento)
import { IconChart, IconDumbbell, IconUser } from './Icons.jsx'

const TABS = [
  { id: 'home', label: 'Eroe', Icon: IconUser },
  { id: 'library', label: 'Esercizi', Icon: IconDumbbell },
  { id: 'profile', label: 'Profilo', Icon: IconChart },
]

export default function Tabbar({ current, onTab }) {
  return (
    <nav className="tabbar" aria-label="Navigazione principale">
      {TABS.map(({ id, label, Icon }) => (
        <button key={id} aria-current={current === id ? 'page' : undefined} onClick={() => current !== id && onTab(id)}>
          <Icon />
          {label}
        </button>
      ))}
    </nav>
  )
}
