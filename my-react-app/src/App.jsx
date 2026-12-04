import { useEffect, useState } from 'react'
import './App.css'
import { Icon } from './Icons.jsx'
import {
  profile,
  contact,
  company,
  about,
  statsSection,
  stats,
  helpSection,
  help,
  cta,
  servicesSection,
  serviceCategories,
  govServices,
  processSection,
  process,
  storiesSection,
  stories,
  faqSection,
  faqs,
  experienceSection,
  experience,
  contactSection,
  footer,
  brochure,
  requirements,
  trainingSection,
  irctc,
  partnersSection,
  partners,
  recognitionSection,
  awards,
  certificates,
} from './content.js'

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'training', label: 'Training' },
  { id: 'process', label: 'How it works' },
  { id: 'awards', label: 'Awards' },
  { id: 'faq', label: 'FAQ' },
]
const SECTION_IDS = [...NAV.map((n) => n.id), 'stories', 'experience', 'contact']

const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`
const waHref = (text = contact.whatsappGreeting) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`
const external = { target: '_blank', rel: 'noopener noreferrer' }

const initials = (name) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

// Keeps the company name (e.g. "e-Mithram") from breaking across two lines at its hyphen.
const keep = (text) =>
  text.split(profile.company).flatMap((part, i) =>
    i === 0
      ? [part]
      : [
          <span className="nowrap" key={i}>
            {profile.company}
          </span>,
          part,
        ],
  )

// In the single-file version the brochure is embedded as a data: URL, so it is
// turned into a file download on click instead of being linked directly.
const isDataUrl = (url) => url.startsWith('data:')

function downloadBrochure(e) {
  if (!isDataUrl(brochure.url)) return
  e.preventDefault()
  const bin = atob(brochure.url.slice(brochure.url.indexOf(',') + 1))
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  const href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
  const link = document.createElement('a')
  link.href = href
  link.download = brochure.fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(href), 30000)
}

function BrochureLink({ className, children }) {
  return (
    <a
      className={className}
      href={isDataUrl(brochure.url) ? '#brochure' : brochure.url}
      download={brochure.fileName}
      onClick={downloadBrochure}
    >
      {children}
    </a>
  )
}

function Title({ parts, light, id }) {
  const [plain, bold] = parts
  return (
    <h2 id={id} className={`title${light ? ' title-light' : ''}`}>
      {keep(plain)} <strong>{keep(bold)}</strong>
    </h2>
  )
}

function Waves() {
  const lines = Array.from({ length: 18 }, (_, i) => {
    const y = 20 + i * 40
    return `M-120 ${y} C 240 ${y - 90}, 520 ${y + 120}, 840 ${y + 10} S 1360 ${y - 80}, 1580 ${y + 30}`
  })
  return (
    <svg className="waves" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {lines.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])
  return active
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <p className="topbar-note">
          <Icon name="award" />
          <span>
            {keep(profile.company)} · {profile.award}
          </span>
        </p>
        <div className="topbar-actions">
          {company.youtube && (
            <a className="tb-icon" href={company.youtube} {...external} aria-label={`${profile.company} on YouTube`}>
              <Icon name="youtube" />
            </a>
          )}
          <a className="tb-pill" href={telHref(contact.phone)}>
            <Icon name="phone" /> {contact.phone}
          </a>
          <a className="tb-pill tb-wa" href={waHref()} {...external}>
            <Icon name="chat" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}

function Header({ active }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const close = () => setOpen(false)
  const classes = ['site-header', scrolled && 'is-scrolled', open && 'is-open'].filter(Boolean).join(' ')

  return (
    <header className={classes}>
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={close}>
          <span className="brand-mark" aria-hidden="true">
            {initials(profile.name)}
          </span>
          <span className="brand-text">
            <strong>{profile.name}</strong>
            <small>
              {profile.role}
              <span className="hide-sm"> · {keep(profile.company)}</span>
            </small>
          </span>
        </a>

        <nav id="site-nav" className="site-nav" aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : undefined}
              aria-current={active === item.id ? 'true' : undefined}
              onClick={close}
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-lime btn-sm nav-cta" onClick={close}>
            Let’s talk
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'x' : 'menu'} />
        </button>
      </div>
    </header>
  )
}

function ProfileCard() {
  return (
    <div className="profile-card">
      <div className="pc-avatar">
        {profile.photo ? (
          <img src={profile.photo} alt={profile.name} />
        ) : (
          <span aria-hidden="true">{initials(profile.name)}</span>
        )}
      </div>
      <p className="pc-name">{profile.name}</p>
      <p className="pc-role">{profile.role}</p>
      <p className="pc-company">
        <Icon name="pin" /> {keep(profile.company)} · {profile.location}
      </p>
      <ul className="pc-facts">
        <li>
          <Icon name="award" /> {profile.award}
        </li>
        <li>
          <Icon name="store" /> {company.centres} centres across Kerala
        </li>
      </ul>
      <div className="pc-actions">
        <a className="btn btn-teal" href={telHref(contact.phone)}>
          <Icon name="phone" /> Call
        </a>
        <a className="btn btn-green" href={waHref()} {...external}>
          <Icon name="chat" /> WhatsApp
        </a>
      </div>
      <p className="pc-phone">{contact.phone}</p>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <Waves />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            {profile.role} · {keep(profile.company)}
          </p>
          <h1>
            <span className="h1-a">{profile.headline}</span>
            <span className="h1-b">{keep(profile.headlineAccent)}</span>
            <span className="h1-c">{profile.headlineTail}</span>
          </h1>
          {profile.taglineMl && (
            <p className="hero-ml" lang="ml">
              {profile.taglineMl}
            </p>
          )}
          <span className="lime-bar" aria-hidden="true" />
          <p className="hero-intro">{keep(profile.intro)}</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-white">
              Get franchise details <Icon name="arrow" className="nudge" />
            </a>
            <a href={waHref()} className="btn btn-lime" {...external}>
              <Icon name="chat" /> WhatsApp me
            </a>
          </div>
          <BrochureLink className="hero-brochure">
            <Icon name="download" />
            <span>
              Download the franchise brochure <em>(PDF, {brochure.size})</em>
            </span>
          </BrochureLink>
        </div>
        <ProfileCard />
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-card reveal">
          <div className="about-me">
            <p className="eyebrow">{about.kicker}</p>
            <Title parts={about.title} />
            <span className="title-bar" aria-hidden="true" />
            {about.paragraphs.map((p) => (
              <p key={p} className="about-p">
                {keep(p)}
              </p>
            ))}
            <a href="#contact" className="btn btn-blue">
              Talk to me <Icon name="arrow" className="nudge" />
            </a>
          </div>
          <div className="about-company">
            <h3>{keep(about.companyTitle)}</h3>
            <p>{keep(company.summary)}</p>
            <ul className="checklist">
              {about.checklist.map((item) => (
                <li key={item}>
                  <Icon name="checkCircle" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Glance() {
  return (
    <section className="glance" aria-labelledby="glance-title">
      <Waves />
      <div className="container glance-inner">
        <div className="section-head center reveal">
          <Title parts={statsSection.title} light id="glance-title" />
          <p className="section-sub">{statsSection.sub}</p>
        </div>
        <ul className="glance-grid">
          {stats.map((s, i) => (
            <li className="glance-item reveal" key={s.label} style={{ '--d': `${i * 70}ms` }}>
              <span className="glance-icon">
                <Icon name={s.icon} />
              </span>
              {s.value && <strong>{s.value}</strong>}
              <span className="glance-label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <svg className="wave-edge" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 52 C 360 100 1080 0 1440 48 L1440 80 L0 80 Z" />
      </svg>
    </section>
  )
}

function Help() {
  return (
    <section id="help" className="section">
      <div className="container">
        <div className="section-head center reveal">
          <Title parts={helpSection.title} />
          <p className="section-sub">{helpSection.sub}</p>
        </div>
        <div className="help-grid">
          {help.map((s, i) => (
            <article className="help-card reveal" key={s.title} style={{ '--d': `${(i % 3) * 90}ms` }}>
              <span className="help-icon">
                <Icon name={s.icon} />
              </span>
              <h3>{s.title}</h3>
              <p>{keep(s.text)}</p>
            </article>
          ))}
        </div>
        <div className="cta-band reveal">
          <p>{keep(cta.text)}</p>
          <a href="#contact" className="btn btn-white btn-sm">
            {cta.button} <Icon name="arrow" className="nudge" />
          </a>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const [allGov, setAllGov] = useState(false)
  return (
    <section id="services" className="section section-mint">
      <div className="container">
        <div className="section-head center reveal">
          <Title parts={servicesSection.title} />
          <p className="section-sub">{servicesSection.sub}</p>
        </div>
        <ul className="cat-grid">
          {serviceCategories.map((c, i) => (
            <li className="cat reveal" key={c.label} style={{ '--d': `${(i % 5) * 60}ms` }}>
              <span className="cat-icon">
                <Icon name={c.icon} />
              </span>
              <span>{c.label}</span>
            </li>
          ))}
        </ul>
        <div className="gov reveal">
          <h3>{servicesSection.govTitle}</h3>
          <ul id="gov-list" className={`chips${allGov ? '' : ' is-collapsed'}`}>
            {govServices.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
          <button
            type="button"
            className="more-btn"
            aria-expanded={allGov}
            aria-controls="gov-list"
            onClick={() => setAllGov((v) => !v)}
          >
            {allGov ? 'Show fewer' : `Show all ${govServices.length}`}
            <Icon name="chevron" />
          </button>
        </div>
        <div className="partners reveal">
          <h3>{partnersSection.title}</h3>
          <div className="partners-grid">
            {partners.map((group) => (
              <div className="partner-group" key={group.title}>
                <p className="pg-title">
                  <Icon name={group.icon} /> {group.title}
                </p>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="irctc reveal">
          <span className="irctc-icon">
            <Icon name="train" />
          </span>
          <div className="irctc-body">
            <h3>{irctc.title}</h3>
            <p>{keep(irctc.text)}</p>
          </div>
          <ul className="irctc-list">
            {irctc.benefits.map((b) => (
              <li key={b}>
                <Icon name="checkCircle" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Training() {
  const { app } = trainingSection
  return (
    <section id="training" className="section">
      <div className="container training-grid">
        <div className="reveal">
          <Title parts={trainingSection.title} />
          <span className="title-bar" aria-hidden="true" />
          <p className="training-text">{keep(trainingSection.text)}</p>
          <ul className="pills">
            {trainingSection.pills.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div className="app-card reveal" style={{ '--d': '120ms' }}>
          <Waves />
          <div className="app-head">
            <span className="app-icon">
              <Icon name="smartphone" />
            </span>
            <div>
              <p className="app-kicker">{app.kicker}</p>
              <p className="app-name">{app.name}</p>
            </div>
          </div>
          <h3>{app.title}</h3>
          <ul className="app-features">
            {app.features.map((f) => (
              <li key={f}>
                <Icon name="checkCircle" />
                {f}
              </li>
            ))}
          </ul>
          <div className="app-stores">
            {app.stores.map((store) => (
              <span key={store}>{store}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="section section-mint">
      <div className="container">
        <div className="section-head center reveal">
          <Title parts={processSection.title} />
          <p className="section-sub">{processSection.sub}</p>
        </div>
        <div className="needs reveal">
          <h3>{requirements.title}</h3>
          <ul className="needs-grid">
            {requirements.items.map((item) => (
              <li key={item.label}>
                <span className="need-icon">
                  <Icon name={item.icon} />
                </span>
                <span>
                  <strong>{item.label}</strong>
                  {item.note && <small>{keep(item.note)}</small>}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <ol className="steps">
          {process.map((step, i) => (
            <li className="step reveal" key={step.title} style={{ '--d': `${i * 110}ms` }}>
              <span className="step-circle">
                <Icon name={step.icon} />
                <span className="step-badge">{i + 1}</span>
              </span>
              <h3>{step.title}</h3>
              <p>{keep(step.text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Recognition() {
  return (
    <section id="awards" className="section">
      <div className="container">
        <div className="section-head center reveal">
          <Title parts={recognitionSection.title} />
          <p className="section-sub">{keep(recognitionSection.sub)}</p>
        </div>
        <ul className="awards">
          {awards.map((award, i) => (
            <li className="award reveal" key={award.title} style={{ '--d': `${i * 80}ms` }}>
              <span className="award-icon">
                <Icon name="trophy" />
              </span>
              <h3>{award.title}</h3>
              <p>{award.by}</p>
            </li>
          ))}
        </ul>
        <h3 className="certs-title reveal">{recognitionSection.certificationsTitle}</h3>
        <ul className="certs certs-images">
          {certificates.map((c, i) => (
            <li className={`cert reveal${c.image ? ' has-image' : ''}`} key={c.title} style={{ '--d': `${i * 80}ms` }}>
              {c.image ? (
                <img className="cert-img" src={c.image} alt={c.title} loading="lazy" />
              ) : (
                <Icon name="shieldCheck" />
              )}
              <span>
                <strong>{c.title}</strong>
                <small>{c.text}</small>
              </span>
            </li>
          ))}
        </ul>
        {company.certifications && (
          <div className="certs-more reveal">
            <a className="btn btn-teal" href={company.certifications} {...external}>
              <Icon name="shieldCheck" /> {recognitionSection.certificationsButton}
              <Icon name="arrow" className="nudge" />
            </a>
          </div>
        )}

        <div id="brochure" className="brochure reveal">
          <Waves />
          <img className="brochure-cover" src={brochure.cover} alt={`Cover of ${brochure.title}`} loading="lazy" />
          <div className="brochure-body">
            <p className="brochure-kicker">Free download</p>
            <h3>{keep(brochure.title)}</h3>
            <p className="brochure-text">{brochure.text}</p>
            <p className="brochure-note">
              {brochure.note} · {brochure.size}
            </p>
            <div className="brochure-actions">
              <BrochureLink className="btn btn-lime">
                <Icon name="download" /> Download brochure
              </BrochureLink>
              <a
                href={waHref(`Hi ${profile.firstName}, I saw the ${profile.company} brochure and I’d like to know more.`)}
                className="btn btn-white"
                {...external}
              >
                <Icon name="chat" /> Ask me about it
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stories() {
  return (
    <section id="stories" className="section section-mint">
      <div className="container">
        <div className="section-head center reveal">
          <Title parts={storiesSection.title} />
          <p className="section-sub">{keep(storiesSection.sub)}</p>
        </div>
        <div className="stories">
          {stories.map((s, i) => (
            <figure className="story reveal" key={s.name} style={{ '--d': `${i * 90}ms` }}>
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              <blockquote>{keep(s.quote)}</blockquote>
              <figcaption>
                <span className="story-avatar" aria-hidden="true">
                  {s.name[0]}
                </span>
                <span>
                  <strong>{s.name}</strong>
                  <small>
                    {keep(profile.company)} CSP partner, {s.place}
                  </small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="section">
      <div className="container faq-grid">
        <div className="section-head reveal">
          <Title parts={faqSection.title} />
          <span className="title-bar" aria-hidden="true" />
          <p className="section-sub">{faqSection.sub}</p>
          <a href={waHref()} className="btn btn-green" {...external}>
            <Icon name="chat" /> Ask on WhatsApp
          </a>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details className="faq reveal" key={f.q} open={i === 0}>
              <summary>
                <span>{keep(f.q)}</span>
                <Icon name="chevron" />
              </summary>
              <p>{keep(f.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section section-mint">
      <div className="container exp-grid">
        <div className="section-head reveal">
          <Title parts={experienceSection.title} />
          <span className="title-bar" aria-hidden="true" />
        </div>
        <ol className="timeline">
          {experience.map((job) => (
            <li className={`job reveal${job.current ? ' is-current' : ''}`} key={job.period + job.title}>
              <div className="job-meta">
                {job.period && <span className="job-period">{job.period}</span>}
                {job.current && <span className="job-now">Current</span>}
              </div>
              <div className="job-body">
                <h3>{job.title}</h3>
                <p className="job-company">{keep(job.company)}</p>
                <ul>
                  {job.points.map((pt) => (
                    <li key={pt}>{keep(pt)}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function EnquiryForm() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const field = (key) => String(data.get(key) || '').trim()
    const lines = [contact.whatsappGreeting, '', `Name: ${field('name')}`, `Phone: ${field('phone')}`]
    if (field('district')) lines.push(`District: ${field('district')}`)
    if (field('message')) lines.push('', field('message'))
    const url = waHref(lines.join('\n'))
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url
    setSent(true)
  }

  return (
    <form className="enquiry reveal" style={{ '--d': '120ms' }} onSubmit={onSubmit}>
      <h3>{contactSection.formTitle}</h3>
      <label>
        Your name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Phone number
        <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" />
      </label>
      <label>
        District
        <select name="district" defaultValue="">
          <option value="" disabled>
            Choose your district
          </option>
          {contactSection.districts.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </label>
      <label>
        <span>
          Message <span className="opt">(optional)</span>
        </span>
        <textarea name="message" rows="3" />
      </label>
      <button className="btn btn-blue btn-block" type="submit">
        <Icon name="chat" /> Send on WhatsApp
      </button>
      <p className="form-note" role="status">
        {sent ? 'WhatsApp should now be open with your enquiry ready to send.' : 'Opens WhatsApp with your enquiry filled in.'}
      </p>
    </form>
  )
}

function Contact() {
  const methods = [
    { label: 'Call', value: contact.phone, href: telHref(contact.phone), icon: 'phone' },
    { label: 'WhatsApp', value: contact.phone, href: waHref(), icon: 'chat', external: true },
    { label: 'Brochure', value: `Download PDF (${brochure.size})`, icon: 'download', brochure: true },
    contact.email && { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, icon: 'mail' },
    contact.linkedin && {
      label: 'LinkedIn',
      value: 'View profile',
      href: contact.linkedin,
      icon: 'briefcase',
      external: true,
    },
  ].filter(Boolean)

  return (
    <section id="contact" className="section contact">
      <Waves />
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <Title parts={contactSection.title} light />
          <span className="lime-bar" aria-hidden="true" />
          <p>{keep(contactSection.text)}</p>
          <ul className="contact-list">
            {methods.map((m) => {
              const inner = (
                <>
                  <span className="ci">
                    <Icon name={m.icon} />
                  </span>
                  <span className="cm">
                    <small>{m.label}</small>
                    <span className="cv">{m.value}</span>
                  </span>
                </>
              )
              return (
                <li key={m.label}>
                  {m.brochure ? (
                    <BrochureLink>{inner}</BrochureLink>
                  ) : (
                    <a href={m.href} {...(m.external ? external : {})}>
                      {inner}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
        <EnquiryForm />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="f-col f-brand">
          <a href="#top" className="brand brand-light">
            <span className="brand-mark" aria-hidden="true">
              {initials(profile.name)}
            </span>
            <span className="brand-text">
              <strong>{profile.name}</strong>
              <small>
                {profile.role} · {keep(profile.company)}
              </small>
            </span>
          </a>
          <p>{footer.tagline}</p>
          {company.youtube && (
            <a className="f-social" href={company.youtube} {...external}>
              <Icon name="youtube" /> Follow {keep(profile.company)} on YouTube
            </a>
          )}
        </div>

        <div className="f-col">
          <h3>Our Services</h3>
          <ul>
            {footer.services.map((s) => (
              <li key={s}>
                <a href="#services">{s}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="f-col">
          <h3>{keep(profile.company)} Office</h3>
          <address>
            {company.office.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <ul>
            {company.phones.map((p) => (
              <li key={p}>
                <a href={telHref(p)}>
                  <Icon name="phone" /> {p}
                </a>
              </li>
            ))}
            {company.email && (
              <li>
                <a href={`mailto:${company.email}`}>
                  <Icon name="mail" /> {company.email}
                </a>
              </li>
            )}
            <li>
              <a href={company.website} {...external}>
                <Icon name="globe" /> {company.website.replace(/^https?:\/\//, '')}
              </a>
            </li>
          </ul>
        </div>

        <div className="f-col">
          <h3>Contact {profile.firstName}</h3>
          <ul>
            <li>
              <a href={telHref(contact.phone)}>
                <Icon name="phone" /> {contact.phone}
              </a>
            </li>
            <li>
              <a href={waHref()} {...external}>
                <Icon name="chat" /> WhatsApp
              </a>
            </li>
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`}>
                  <Icon name="mail" /> {contact.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.role}, {keep(profile.company)}
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}

export default function App() {
  const active = useActiveSection(SECTION_IDS)
  useReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <TopBar />
      <Header active={active} />
      <main id="main">
        <Hero />
        <About />
        <Glance />
        <Help />
        <Services />
        <Training />
        <Process />
        <Recognition />
        <Stories />
        <Faq />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <a className="wa-float" href={waHref()} {...external} aria-label={`WhatsApp ${profile.firstName}`}>
        <Icon name="chat" />
      </a>
      <nav className="mobile-bar" aria-label="Quick contact">
        <a href={telHref(contact.phone)} className="mb-call">
          <Icon name="phone" /> Call
        </a>
        <a href={waHref()} className="mb-wa" {...external}>
          <Icon name="chat" /> WhatsApp
        </a>
      </nav>
    </>
  )
}
