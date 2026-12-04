import { useState } from 'react'
import {
  COMPANY, waLink, SERVICES, MODEL_FLOW, COMPARE, PROCESS,
  INDUSTRIES, FAQ, COLLEGE_BENEFITS,
} from '../data'
import { Arrow, Check, Plus, Reveal, SectionHead, WhatsAppIcon } from './common'
import { Circuit, Contours, VMark } from './Patterns'

/* ================= Services ================= */
function ServiceDetail({ s }) {
  return (
    <div className="sdetail">
      <div className="sdetail__top">
        <div>
          <h3>{s.name}</h3>
          <p className="sdetail__intro">{s.intro}</p>
        </div>
        <div className="sdetail__art"><img src={s.img} alt="" loading="lazy" /></div>
      </div>
      <div className="sdetail__cols">
        <div>
          <h4>What you get</h4>
          <ul className="checks">
            {s.deliverables.map((d) => <li key={d}><Check size={16} />{d}</li>)}
          </ul>
        </div>
        <dl className="sdetail__facts">
          <div><dt>Typical timeline</dt><dd>{s.timeline}</dd></div>
          <div><dt>Good for</dt><dd>{s.fit}</dd></div>
          <div>
            <dt>Built with</dt>
            <dd className="chips">{s.stack.map((t) => <span key={t}>{t}</span>)}</dd>
          </div>
        </dl>
      </div>
      <a href={waLink(`Hi Vhelan Technologies, I'd like a quote for: ${s.name}.`)} target="_blank" rel="noreferrer" className="btn btn--primary">
        Get a quote for {s.name.toLowerCase()} <Arrow />
      </a>
    </div>
  )
}

export function Services() {
  const [active, setActive] = useState(0)
  return (
    <section id="services" className="section services-sec">
      <div className="container">
        <SectionHead
          index="01"
          label="Services"
          title="Everything you need to take your business online, under one roof."
          intro="Pick a service to see exactly what is included, how long it usually takes and the technology we use."
        />
        <div className="sx">
          <div className="sx__list" role="tablist" aria-label="Services" aria-orientation="vertical">
            {SERVICES.map((s, i) => (
              <div key={s.id} className={`sx__item ${i === active ? 'is-active' : ''}`}>
                <button
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={i === active}
                  aria-controls={`panel-${s.id}`}
                  className="sx__btn"
                  onClick={() => setActive(i === active && window.innerWidth < 960 ? -1 : i)}
                >
                  <span className="sx__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="sx__text">
                    <strong>{s.name}</strong>
                    <small>{s.short}</small>
                  </span>
                  <span className="sx__icon"><Plus size={18} /></span>
                </button>
                {i === active && (
                  <div className="sx__inline" role="tabpanel" aria-labelledby={`tab-${s.id}`}>
                    <ServiceDetail s={s} />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="sx__panel" id={`panel-${SERVICES[Math.max(active, 0)].id}`} role="tabpanel">
            <ServiceDetail key={active} s={SERVICES[Math.max(active, 0)]} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================= Our model ================= */
export function OurModel() {
  return (
    <section id="why" className="section model-sec">
      <Circuit className="model-sec__circuit" />
      <div className="container">
        <SectionHead
          dark
          index="02"
          label="Why Vhelan"
          title="Agency-quality work, without the agency price."
          intro="Most software companies charge high rates to cover big offices and overheads. We keep our costs low and pass the savings to you, while every project still gets a project lead, senior code review, testing and support."
        />

        <Reveal as="ol" className="flow">
          {MODEL_FLOW.map((f, i) => (
            <li key={f.title} className="flow__node">
              <span className="flow__icon"><img src={f.img} alt="" loading="lazy" /></span>
              <strong>{f.title}</strong>
              <span>{f.text}</span>
              {i < MODEL_FLOW.length - 1 && <i className="flow__line" aria-hidden="true" />}
            </li>
          ))}
        </Reveal>

        <div className="model__grid">
          <Reveal className="compare">
            <h3>How we compare</h3>
            <div className="compare__scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col"><span className="sr">Criteria</span></th>
                    {COMPARE.cols.map((c, i) => <th key={c} scope="col" className={i === 2 ? 'is-us' : ''}>{c}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.rows.map(([label, ...vals]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {vals.map((v, i) => <td key={i} data-l={i === 2 ? 'Vhelan' : COMPARE.cols[i]} className={i === 2 ? 'is-us' : ''}>{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <Reveal delay={120} className="model__people">
            <img src="img/mentor.png" alt="A senior developer reviewing work with the team" loading="lazy" />
            <div className="model__quote">
              <img src="img/quality.png" alt="" className="model__seal" />
              <p>Every release is reviewed and tested by a senior developer before it reaches you.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ================= Process ================= */
export function Process() {
  return (
    <section id="process" className="section process-sec">
      <div className="container">
        <SectionHead
          index="03"
          label="How we work"
          title="A clear process, with something to show you every week."
          intro="No disappearing for months. You see progress from the first week and approve each stage before we move on."
        />
        <ol className="timeline">
          {PROCESS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 70} className="tl">
              <span className="tl__time">{p.time}</span>
              <span className="tl__dot"><img src={p.img} alt="" loading="lazy" /></span>
              <div className="tl__body">
                <h3><span>{String(i + 1).padStart(2, '0')}</span>{p.title}</h3>
                <p>{p.text}</p>
                <span className="tl__out">You receive: {p.output}</span>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ================= Launch offer ================= */
export function Offer() {
  return (
    <section id="offer" className="section offer-sec">
      <div className="container">
        <Reveal className="ticket">
          <div className="ticket__stub">
            <Circuit className="ticket__circuit" />
            <span className="tag tag--yellow">Launch offer</span>
            <img src="img/gift-offer.png" alt="Gift: first 3 clients free, next 3 low budget" loading="lazy" />
            <p>Only 6 places in total. Software projects only.</p>
          </div>
          <div className="ticket__main">
            <span className="shead__label"><b>04</b>Launch offer</span>
            <h2>Free development for our first three clients.</h2>
            <p className="ticket__lead">We are a new company and we want to earn your trust with real work. If you need a website, mobile app or custom software, apply for one of the launch places.</p>
            <div className="tiers">
              <div className="tier tier--main">
                <span className="tier__who">Clients 1 to 3</span>
                <strong>Zero development cost</strong>
                <span>You pay hosting and domain only</span>
              </div>
              <div className="tier">
                <span className="tier__who">Clients 4 to 6</span>
                <strong>Launch price</strong>
                <span>Well below our standard rate, plus hosting</span>
              </div>
            </div>
            <ul className="terms">
              <li><Check size={16} />Covers websites, mobile apps and custom software</li>
              <li><Check size={16} />Hosting and domain are paid directly to the provider</li>
              <li><Check size={16} />IoT hardware and paid third-party services are not included</li>
              <li><Check size={16} />In return, we ask for an honest review and permission to show the project</li>
            </ul>
            <div className="ticket__btns">
              <a href={waLink("Hi Vhelan Technologies, I'd like to apply for the launch offer.")} target="_blank" rel="noreferrer" className="btn btn--primary">Apply on WhatsApp <Arrow /></a>
              <a href="#contact" className="btn btn--text">Or send an enquiry <Arrow size={16} /></a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ================= Industries ================= */
export function Industries() {
  return (
    <section className="section ind-sec">
      <div className="container">
        <SectionHead
          index="06"
          label="Industries"
          title="Built for small and growing businesses, wherever they are."
          intro="From a clinic in Chennai to a retailer in Dubai or a startup in London, we focus on businesses where good software makes the biggest difference."
        />
        <div className="ind">
          {INDUSTRIES.map((x, i) => (
            <Reveal key={x.title} delay={(i % 3) * 70} className="ind__item">
              <img src={x.img} alt="" loading="lazy" />
              <div>
                <h3>{x.title}</h3>
                <p>{x.items.join(' · ')}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================= FAQ ================= */
export function Faq() {
  return (
    <section id="faq" className="section faq-sec">
      <div className="container faq">
        <Reveal className="faq__side">
          <span className="shead__label"><b>07</b>Questions</span>
          <h2>Answers before you ask.</h2>
          <p>Can't find what you are looking for? Message us and a real person will reply.</p>
          <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn--outline"><WhatsAppIcon size={18} /> Ask on WhatsApp</a>
        </Reveal>
        <div className="faq__list">
          {FAQ.map((f, i) => (
            <details key={f.q} className="qa" open={i === 0}>
              <summary>{f.q}<span className="qa__icon"><Plus size={18} /></span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================= Colleges ================= */
export function Colleges() {
  return (
    <section id="colleges" className="section col-sec">
      <Contours className="col-sec__contours" />
      <div className="container col">
        <Reveal className="col__art">
          <img src="img/campus.png" alt="College campus with students" loading="lazy" />
          <img src="img/students.png" alt="" className="col__students" loading="lazy" />
        </Reveal>
        <Reveal delay={120} className="col__text">
          <span className="shead__label"><b>08</b>For colleges</span>
          <h2>Give your students real projects, not just lab exercises.</h2>
          <p className="col__lead">Partner with Vhelan Technologies through an MoU. Your students work on live client requirements in software, AI and IoT, guided by working developers.</p>
          <div className="col__grid">
            {COLLEGE_BENEFITS.map((b, i) => (
              <div key={b.title} className="col__benefit">
                <span>{String(i + 1).padStart(2, '0')}</span>
                <strong>{b.title}</strong>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
          <a href={waLink('Hi Vhelan Technologies, our college is interested in an MoU partnership.')} target="_blank" rel="noreferrer" className="btn btn--primary">Discuss an MoU <Arrow /></a>
        </Reveal>
      </div>
    </section>
  )
}

/* ================= CTA ================= */
export function CTABanner() {
  return (
    <section className="cta-sec">
      <div className="container">
        <Reveal className="cta">
          <Circuit className="cta__circuit" />
          <VMark className="cta__vmark" />
          <div className="cta__text">
            <h2>Have an idea? Let's turn it into working software.</h2>
            <p>Tell us what you need. You'll get a written scope and a clear quote, with no obligation.</p>
            <div className="cta__btns">
              <a href="#contact" className="btn btn--white">Start a project <Arrow /></a>
              <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn--ghost"><WhatsAppIcon size={18} /> WhatsApp us</a>
            </div>
          </div>
          <img src="img/robot-laptop.png" alt="" className="cta__robot" loading="lazy" />
        </Reveal>
      </div>
    </section>
  )
}

/* ================= Contact ================= */
export function Contact() {
  const [form, setForm] = useState({ name: '', country: '', phone: '', business: '', service: 'Business website', budget: 'Not sure yet', message: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const text = `Hi Vhelan Technologies,\nName: ${form.name}\nCountry: ${form.country}\nPhone: ${form.phone}\nBusiness: ${form.business}\nService: ${form.service}\nBudget: ${form.budget}\nDetails: ${form.message}`
    window.open(waLink(text), '_blank', 'noopener')
    setSent(true)
  }

  return (
    <section id="contact" className="section contact-sec">
      <div className="container contact">
        <Reveal className="contact__info">
          <span className="shead__label"><b>08</b>Contact</span>
          <h2>Tell us about your project.</h2>
          <p className="contact__lead">Wherever you are, send the form and WhatsApp opens with your details filled in. We usually reply within one working day.</p>

          <ol className="next-steps">
            <li><span>1</span><div><strong>We call you</strong><p>A short call to understand what you need.</p></div></li>
            <li><span>2</span><div><strong>You get a written scope</strong><p>Features, timeline and a fixed quote.</p></div></li>
            <li><span>3</span><div><strong>We start building</strong><p>With your first demo within a week.</p></div></li>
          </ol>

          <ul className="contact__list">
            <li><img src="img/social-whatsapp.png" alt="" /><div><small>WhatsApp / Phone</small><a href={waLink()} target="_blank" rel="noreferrer">{COMPANY.phoneDisplay}</a></div></li>
            <li><img src="img/social-mail.png" alt="" /><div><small>Email</small><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div></li>
          </ul>
          <p className="contact__hours">{COMPANY.hours}</p>
        </Reveal>

        <Reveal delay={120} as="form" className="form" onSubmit={submit}>
          <div className="form__row">
            <label>Your name<input required value={form.name} onChange={set('name')} autoComplete="name" /></label>
            <label>Country<input value={form.country} onChange={set('country')} autoComplete="country-name" placeholder="e.g. India, UAE, UK" /></label>
          </div>
          <div className="form__row">
            <label>Phone / WhatsApp<input required type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="With country code" /></label>
            <label>Business or organisation<input value={form.business} onChange={set('business')} autoComplete="organization" placeholder="Optional" /></label>
          </div>
          <div className="form__row">
            <label>What do you need?
              <select value={form.service} onChange={set('service')}>
                {['Business website', 'Mobile app', 'Custom software', 'School / clinic system', 'AI & automation', 'IoT device', 'Game development', 'Launch offer', 'Not sure yet'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label>Budget
              <select value={form.budget} onChange={set('budget')}>
                {['Not sure yet', 'Under ₹50,000 / US$600', '₹50,000 to ₹2 lakh / US$600 to 2,500', '₹2 to 5 lakh / US$2,500 to 6,000', 'Above ₹5 lakh / US$6,000'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
          </div>
          <label>Project details<textarea rows="4" value={form.message} onChange={set('message')} placeholder="What should it do? Who will use it? Any deadline?" /></label>
          <button type="submit" className="btn btn--primary btn--block"><WhatsAppIcon size={18} /> Send via WhatsApp</button>
          {sent && <p className="form__note" role="status">WhatsApp should have opened in a new tab. If not, message us at {COMPANY.phoneDisplay}.</p>}
          <p className="form__privacy">We use your details only to reply to your enquiry.</p>
        </Reveal>
      </div>
    </section>
  )
}
