import { useEffect, useState } from 'react'
import { waLink } from '../data'
import { WhatsAppIcon } from './common'

const KEY = 'vhelan_offer_closed_at'
const HIDE_DAYS = 7

function recentlyClosed() {
  try {
    const t = Number(localStorage.getItem(KEY))
    return t && Date.now() - t < HIDE_DAYS * 864e5
  } catch { return false }
}

export default function OfferPopup() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (recentlyClosed()) return
    const t = setTimeout(() => setOpen(true), 5000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => {
    setOpen(false)
    try { localStorage.setItem(KEY, String(Date.now())) } catch { /* ignore */ }
  }

  if (!open) return null
  return (
    <div className="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title" onClick={close}>
      <div className="popup__card" onClick={(e) => e.stopPropagation()}>
        <div className="popup__top">
          <button className="popup__close" aria-label="Close offer" onClick={close}>✕</button>
          <img src="img/gift-offer.png" alt="" />
        </div>
        <div className="popup__body">
          <span className="tag tag--yellow">Launch offer</span>
          <h2 id="popup-title">Free development for our first 3 clients</h2>
          <p>Websites, mobile apps and custom software. You pay only hosting. Clients 4 to 6 get a reduced launch price.</p>
          <a href={waLink("Hi Vhelan Technologies, I'm interested in the free launch offer.")} target="_blank" rel="noreferrer" className="btn btn--whatsapp btn--block" onClick={close}>
            <WhatsAppIcon /> Apply on WhatsApp
          </a>
          <button className="popup__later" onClick={close}>Maybe later</button>
          <small>Software projects only. Hosting and domain are paid by the client.</small>
        </div>
      </div>
    </div>
  )
}
