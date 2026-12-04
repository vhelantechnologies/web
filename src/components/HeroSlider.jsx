import { useCallback, useEffect, useRef, useState } from 'react'
import { SLIDES, HERO_BADGES, PROMISES } from '../data'
import { Arrow, Check } from './common'
import { Circuit, VMark } from './Patterns'

const DELAY = 7000

export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)
  const count = SLIDES.length
  const go = useCallback((i) => setIndex((i + count) % count), [count])

  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => go(index + 1), DELAY)
    return () => clearTimeout(t)
  }, [index, paused, go])

  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1))
    touchX.current = null
  }

  return (
    <section id="home" className="hero" aria-roledescription="carousel" aria-label="Highlights">
      <div
        className={`hero__grid ${paused ? 'is-paused' : ''}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="hero__copy">
          <div className="hero__stack">
            {SLIDES.map((s, i) => (
              <div key={s.id} className={`hero__slide ${i === index ? 'is-active' : ''}`} aria-hidden={i !== index} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${count}: ${s.label}`}>
                <p className={`hero__kicker ${s.id === 'offer' ? 'hero__kicker--offer' : ''}`}>{s.kicker}</p>
                {i === 0 ? <h1 className="hero__title">{s.title}</h1> : <p className="hero__title" role="heading" aria-level="2">{s.title}</p>}
                <p className="hero__sub">{s.sub}</p>
                <div className="hero__btns">
                  <a href={s.primary.href} className="btn btn--primary" tabIndex={i === index ? 0 : -1}>{s.primary.label} <Arrow /></a>
                  <a href={s.secondary.href} className="btn btn--text" tabIndex={i === index ? 0 : -1}>{s.secondary.label} <Arrow size={16} /></a>
                </div>
              </div>
            ))}
          </div>

          <div className="hero__tabs" role="tablist" aria-label="Choose slide">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={i === index}
                className={`hero__tab ${i === index ? 'is-active' : ''}`}
                onClick={() => go(i)}
              >
                <span className="hero__tabnum">{String(i + 1).padStart(2, '0')}</span>
                <span className="hero__tablabel">{s.label}</span>
                <span className="hero__bar"><i key={`${index}-${i}`} style={{ animationDuration: `${DELAY}ms` }} /></span>
              </button>
            ))}
          </div>
        </div>

        <div className="hero__panel">
          <Circuit className="hero__circuit" />
          <VMark className="hero__vmark" />
          {SLIDES.map((s, i) => (
            <div
              key={s.id}
              className={`hero__art hero__art--${s.id} ${i === index ? 'is-active' : ''}`}
              aria-hidden="true"
              style={s.banner ? { backgroundImage: `url(${s.banner})` } : undefined}
            >
              {!s.banner && s.art.map((src, k) => <img key={src} src={src} alt="" className={`art art--${k}`} />)}
              {!s.banner && s.badges && HERO_BADGES.map((b, k) => <img key={b} src={b} alt="" className={`hero__badge hero__badge--${k}`} />)}
            </div>
          ))}
          <div className="hero__arrows">
            <button aria-label="Previous slide" onClick={() => go(index - 1)}><span className="flip"><Arrow size={20} /></span></button>
            <button aria-label="Next slide" onClick={() => go(index + 1)}><Arrow size={20} /></button>
          </div>
        </div>
      </div>

      <div className="promises">
        <div className="container promises__grid">
          {PROMISES.map((p) => (
            <div key={p.title} className="promise">
              <span className="promise__tick"><Check size={16} /></span>
              <div>
                <strong>{p.title}</strong>
                <span>{p.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
