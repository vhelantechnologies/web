import Navbar from './components/Navbar'
import HeroSlider from './components/HeroSlider'
import {
  Services, OurModel, Process, Offer, Industries, Faq, CTABanner, Contact,
} from './components/Sections'
import Work from './components/Work'
import Footer from './components/Footer'
import OfferPopup from './components/OfferPopup'
import { waLink } from './data'
import { WhatsAppIcon } from './components/common'

export default function App() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Navbar />
      <main id="main">
        <HeroSlider />
        <Services />
        <OurModel />
        <Process />
        <Offer />
        <Work />
        <Industries />
        <Faq />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
      <a className="wa-float" href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon size={28} />
      </a>
      <OfferPopup />
    </>
  )
}
