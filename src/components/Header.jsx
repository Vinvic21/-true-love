import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { business, whatsappHref } from '../data/businessInfo.js'
import Logo from './Logo.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'

const links = [
  ['About', '#about'],
  ['Services', '#services'],
  ['Gallery', '#gallery'],
  ['The Shop', '#shop'],
  ['Visit', '#visit'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label={`${business.name} – home`} onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          <ul>
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="btn btn-wa btn-sm header-call" href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Book on WhatsApp">
          <WhatsAppIcon size={18} />
          <span>Book on WhatsApp</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}