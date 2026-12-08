import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import { DeckboxHero } from '../examples/deckbox-hero/DeckboxHero'
import '../kit/stageshow.css'

function App() {
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  const [dark, setDark] = useState(mq.matches)
  useEffect(() => {
    const on = () => setDark(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return <DeckboxHero theme={dark ? 'dark' : 'light'} />
}
const el = document.getElementById('deckboxHero')
if (el) createRoot(el).render(<App />)
