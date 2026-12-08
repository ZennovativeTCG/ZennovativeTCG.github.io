import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Badge, Bar, Button, Phone, Roll, Segmented, Stage, Text, Toggle, Window, type Act } from '../../kit'
import mtn from './mtn.webp'
import val from './val.webp'
import './deckbox.css'

// The deck box builder's hero. Beats: pick Standard (the box grows deeper),
// pick Black (the box recolors), add art (two halves land on the side),
// turn on the dice tray (it rises onto the box). The total rolls a beat
// after each change. Plays once; the still is the finished box.
//
// Real strings: the title, the size labels, Add art, the tray label,
// the total and See quote.

type Size = 0 | 1 | 2
type S = { size: Size; fil: string; art: boolean; tray: boolean }

const SIZES = [
  { label: 'Slim', depth: 58, price: 35 },
  { label: 'Standard', depth: 101, price: 45 },
  { label: 'XL', depth: 144, price: 55 },
]
const SWATCHES: [string, string][] = [
  ['white', '#F4F4F0'],
  ['gray', '#8E9089'],
  ['black', '#1B1B1B'],
  ['orange', '#FF6A13'],
  ['gold', '#F4A925'],
  ['cobalt', '#39699E'],
]
const HEX = Object.fromEntries(SWATCHES)

const initial: S = { size: 0, fil: 'white', art: false, tray: false }
const poster: S = { size: 1, fil: 'black', art: true, tray: true }

// Site prices: Standard $45, flat art half $5 each, full tray $14,
// and Kitted Out (box + tray) takes $6 off a Standard.
const total = (s: S) => SIZES[s.size]!.price + (s.art ? 10 : 0) + (s.tray ? 14 - 6 : 0)

async function script(a: Act<S>) {
  await a.wait(700)
  await a.move('size-std')
  await a.click()
  await a.set({ size: 1 })
  await a.wait(1100)

  await a.move('sw-black')
  await a.click()
  await a.set({ fil: 'black' })
  await a.wait(1000)

  await a.move({ at: 'add-art', x: 0.88, y: 0.75 })
  await a.click()
  await a.set({ art: true })
  await a.wait(1200)

  await a.move('tray')
  await a.click()
  await a.set({ tray: true })
  await a.wait(900)
  if (a.layout === 'wide') await a.move({ at: 'quote', x: 0.8, y: 0.75 })
}

const MM = 1.22 // px per mm in the preview
const W = 90 * MM
const H = 105.6 * MM
const T = 17.6 * MM
const PANEL_H = 94 * MM
const HALF = 42.5 * MM
const BORDER = 7.75 * MM

function Box({ s }: { s: S }) {
  const d = SIZES[s.size]!.depth * MM
  const style = { '--w': `${W}px`, '--h': `${H}px`, '--d': `${d}px`, '--t': `${s.tray ? T : 0}px`, '--fil': HEX[s.fil] } as CSSProperties
  return (
    <div className="db-scene" style={style}>
      <div className="db-rig">
        {/* Dice tray: a thin cuboid that rises out of the top */}
        <div className="db-cube db-tray" data-on={s.tray || undefined}>
          <div className="db-f db-front" />
          <div className="db-f db-right" />
          <div className="db-f db-left" />
          <div className="db-f db-back" />
          <div className="db-f db-top" />
        </div>
        <div className="db-cube db-body">
          <div className="db-f db-front">
            <div className="db-window">
              <div className="db-card" />
            </div>
          </div>
          <div className="db-f db-right">
            <div className="db-recess" style={{ height: PANEL_H, left: BORDER, right: BORDER }}>
              <div className="db-art" data-on={s.art || undefined}>
                <img src={mtn} alt="" style={{ width: HALF }} />
                <img src={val} alt="" style={{ width: HALF }} />
              </div>
            </div>
          </div>
          <div className="db-f db-left" />
          <div className="db-f db-back" />
          <div className="db-f db-top" />
        </div>
      </div>
      <div className="db-shadow" />
    </div>
  )
}

function Screen({ s, big }: { s: S; big?: boolean }) {
  return (
    <>
      <div className="db-top-bar">
        <Text className="db-title">Custom deck box</Text>
        <div className="db-total">
          <span className="db-kitted" data-on={s.tray || undefined}>
            <Badge tone="success">Kitted Out</Badge>
          </span>
          <span className="db-total-label">Total</span>
          <span className="db-amount">
            <span className="db-cur">$</span>
            <Roll delay={250}>{String(total(s))}</Roll>
          </span>
          <Button variant="primary" size={big ? 'large' : 'medium'} className="db-quote" data-target="quote">
            See quote
          </Button>
        </div>
      </div>
      <div className="db-cols">
        <div className="db-preview">
          <Box s={s} />
        </div>
        <div className="db-steps">
          <div className="db-step">
            <div className="db-step-head">
              <span className="db-n">1</span>
              <Text className="db-step-title">Box</Text>
            </div>
            <Segmented items={SIZES.map((z) => z.label)} value={s.size} targets={['size-slim', 'size-std', 'size-xl']} cursor="pointer" className="db-seg" />
            <div className="db-swatches">
              {SWATCHES.map(([id, hex]) => (
                <span key={id} className="db-sw" data-target={`sw-${id}`} data-cursor="pointer" data-on={s.fil === id || undefined} style={{ background: hex }} />
              ))}
            </div>
          </div>
          <div className="db-step">
            <div className="db-step-head">
              <span className="db-n">2</span>
              <Text className="db-step-title">Art panels</Text>
              <span className="db-thumbs" data-on={s.art || undefined}>
                <img src={mtn} alt="" />
                <img src={val} alt="" />
              </span>
              <Button size={big ? 'medium' : 'small'} className="db-artbtn" data-target="add-art">
                {s.art ? 'Edit art' : 'Add art'}
              </Button>
            </div>
            <Bar w={150} h={6} tone={2} className="db-fill" />
          </div>
          <div className="db-step">
            <div className="db-step-head">
              <span className="db-n">3</span>
              <Text className="db-step-title">Full-size dice tray</Text>
              <Toggle on={s.tray} data-target="tray" data-cursor="pointer" className="db-toggle" />
            </div>
            <Bar w={170} h={6} tone={2} className="db-fill" />
          </div>
          <div className="db-step">
            <div className="db-step-head">
              <span className="db-n">4</span>
              <Bar w={84} h={8} tone={3} />
            </div>
            <Bar w={190} h={6} tone={2} />
            <Bar w={120} h={6} tone={2} />
          </div>
        </div>
      </div>
    </>
  )
}

function useNarrow(below: number) {
  const ref = useRef<HTMLDivElement>(null)
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setNarrow(el.clientWidth < below))
    ro.observe(el)
    return () => ro.disconnect()
  }, [below])
  return [ref, narrow] as const
}

export function DeckboxHero({ theme }: { theme?: 'light' | 'dark' } = {}) {
  const [ref, narrow] = useNarrow(600)
  return (
    <div ref={ref} className="db-host">
    <Stage
      width={720}
      height={440}
      compact={{ below: 600, width: 358, height: 520 }}
      initial={initial}
      poster={poster}
      script={script}
      play="once"
      accent="#d2a23a"
      theme={theme}
      cursor={{ at: { wide: { x: 470, y: 400 }, compact: { x: 250, y: 480 } }, style: narrow ? 'touch' : 'real' }}
      className="db"
    >
      {(s, _rect, layout) => (
        <>
          {layout === 'compact' ? (
            <Phone width={326} className="db-phone">
              <Screen s={s} big />
            </Phone>
          ) : (
            <div className="db-mask">
              <Window url="deckboxbuilder.zennovative.com" urlShape="pill" className="db-win">
                <Screen s={s} />
              </Window>
            </div>
          )}
          <span data-target="rest" style={{ position: 'absolute', left: layout === 'compact' ? 250 : 470, top: layout === 'compact' ? 480 : 400 }} />
        </>
      )}
    </Stage>
    </div>
  )
}
