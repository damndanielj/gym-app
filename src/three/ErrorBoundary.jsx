// "Rete di sicurezza": se il caricamento del modello fallisce (file rotto, formato sbagliato,
// connessione persa) invece di far crashare l'app mostriamo il contenuto di riserva (fallback)
// e avvisiamo la schermata con onError.
// In React questa funzione esiste solo come componente "a classe", per questo è scritta così.
import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.error('Errore nel caricamento del modello 3D:', error)
    this.props.onError?.(error)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
