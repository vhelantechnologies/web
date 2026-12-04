import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PROJECTS } from '../data'
import { SHOTS } from '../shots'
import { Arrow, Plus, SectionHead } from './common'

const AUTO_MS = 3000

// All screens of a project, website screens first, then phone screens.
const screensOf = (id) => {
  const all = Object.values(SHOTS[id]).flat()
  return [...all.filter((s) => !s.phone), ...all.filter((s) => s.phone)]
}

/* ---------- Full-size viewer ---------- */
function Lightbox({ items, index, onClose, onMove }) {
  const item = items[index]
  const box = useRef(null)
  const touchX = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose, onMove])

  useEffect(() => { if (box.current) box.current.scrollTop = 0 }, [index])

  return createPortal(
    <div className="lb" role="dialog" aria-modal="true" aria-label="Screen preview" onClick={onClose}>
      <div className="lb__head" onClick={(e) => e.stopPropagation()}>
        <span>{index + 1} / {items.length}</span>
        <button className="lb__close" aria-label="Close" onClick={onClose}>✕</button>
      </div>
      <div
        ref={box}
        className={`lb__stage ${item.phone ? 'lb__stage--phone' : ''} ${item.tall ? '' : 'lb__stage--fit'}`}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 60) onMove(dx < 0 ? 1 : -1)
          touchX.current = null
        }}
      >
        <img key={item.src} src={item.src} alt="" />
      </div>
      <button className="lb__nav lb__nav--prev" aria-label="Previous screen" onClick={(e) => { e.stopPropagation(); onMove(-1) }}><span className="flip"><Arrow size={22} /></span></button>
      <button className="lb__nav lb__nav--next" aria-label="Next screen" onClick={(e) => { e.stopPropagation(); onMove(1) }}><Arrow size={22} /></button>
      {item.tall && <p className="lb__hint">Scroll to see the full page</p>}
    </div>,
    document.body,
  )
}

/* ---------- Section ---------- */
export default function Work() {
  const [pi, setPi] = useState(0)
  const [open, setOpen] = useState(null)
  const [progress, setProgress] = useState(0)
  const [hold, setHold] = useState(false)
  const track = useRef(null)
  const p = PROJECTS[pi]
  const items = screensOf(p.id)

  // Reset to the start when switching project
  useEffect(() => {
    if (track.current) track.current.scrollTo({ left: 0 })
    setProgress(0)
  }, [pi])

  const onScroll = () => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setProgress(max > 0 ? el.scrollLeft / max : 0)
  }

  // Move by one card (or back to the start at the end)
  const step = useCallback((dir) => {
    const el = track.current
    if (!el) return
    const cards = [...el.children]
    const x = el.scrollLeft
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0
    if (dir > 0) {
      const atEnd = x + el.clientWidth >= el.scrollWidth - 4
      if (atEnd) { el.scrollTo({ left: 0, behavior: 'smooth' }); return }
      const next = cards.find((c) => c.offsetLeft - pad > x + 4)
      if (next) el.scrollTo({ left: next.offsetLeft - pad, behavior: 'smooth' })
    } else {
      const prev = [...cards].reverse().find((c) => c.offsetLeft - pad < x - 4)
      el.scrollTo({ left: prev ? prev.offsetLeft - pad : 0, behavior: 'smooth' })
    }
  }, [])

  // Slow automatic movement, right to left; pauses on hover, touch, focus or when the viewer is open
  useEffect(() => {
    if (hold || open !== null) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => {
      const el = track.current
      if (!el) return
      const r = el.getBoundingClientRect()
      if (r.bottom < 0 || r.top > window.innerHeight) return
      step(1)
    }, AUTO_MS)
    return () => clearInterval(t)
  }, [hold, open, step, pi])

  const move = useCallback((d) => setOpen((i) => (i + d + items.length) % items.length), [items.length])
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="work" className="section work-sec">
      <div className="container">
        <SectionHead
          index="05"
          label="Our work"
          title="A look at the websites and apps we design."
          intro="Sample projects from our portfolio. Swipe through the screens, or tap any screen to view it full size."
        />

        <div className="work__bar">
          <div className="ptabs" role="tablist" aria-label="Projects">
            {PROJECTS.map((x, i) => (
              <button key={x.id} role="tab" aria-selected={i === pi} className={`ptab ${i === pi ? 'is-active' : ''}`} onClick={() => setPi(i)}>
                <span className="ptab__name">{x.name}</span>
                <span className="ptab__cat">{x.type}</span>
              </button>
            ))}
          </div>
          <div className="work__arrows">
            <button aria-label="Previous screens" onClick={() => step(-1)}><span className="flip"><Arrow size={20} /></span></button>
            <button aria-label="Next screens" onClick={() => step(1)}><Arrow size={20} /></button>
          </div>
        </div>
      </div>

      <div
        className="reel"
        ref={track}
        onScroll={onScroll}
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onTouchStart={() => setHold(true)}
        onFocus={() => setHold(true)}
        onBlur={() => setHold(false)}
        aria-label={`${p.name} screens`}
      >
        {items.map((s, i) => (
          <button key={s.src} className={`reel__item ${s.phone ? 'reel__item--phone' : ''}`} onClick={() => setOpen(i)} aria-label={`View ${s.group ? `${s.group} ` : ''}screen ${i + 1} full size`}>
            {s.group && <span className="reel__group">{s.group}</span>}
            {s.phone ? (
              <div className="phone"><img src={s.thumb} alt="" loading="lazy" /></div>
            ) : (
              <div className="browser">
                <div className="browser__bar" aria-hidden="true"><i /><i /><i /></div>
                <img src={s.thumb} alt="" loading="lazy" />
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="container">
        <div className="reel__progress" aria-hidden="true"><i style={{ width: `${Math.max(6, progress * 100)}%` }} /></div>

        <div className="next">
          <span className="next__plus"><Plus /></span>
          <p><strong>Want something like this?</strong> We can design and build a website, app or software for your business at a low cost.</p>
          <a href="#contact" className="btn btn--text">Start a project <Arrow size={16} /></a>
        </div>
      </div>

      {open !== null && <Lightbox items={items} index={open} onClose={close} onMove={move} />}
    </section>
  )
}
