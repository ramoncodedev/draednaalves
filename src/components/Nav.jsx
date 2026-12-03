import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { nav, wa } from '../data/content'
import { scrollToId } from '../hooks/useLenis'
import { Arrow } from './ui'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const ids = nav.map((n) => n.id)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => scrollToId(id), open ? 250 : 0)
  }

  return (
    <>
      <nav className="nav" aria-label="Principal">
        <a href="#inicio" className="nav__logo" onClick={go('inicio')}>
          Dra. Edna Alves
        </a>
        <ul className="nav__links">
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={go(n.id)} className={active === n.id ? 'is-active' : ''}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="nav__cta" href={wa()} target="_blank" rel="noopener noreferrer">
          <span>Agendar consulta</span>
          <span className="btn__dot">
            <Arrow />
          </span>
        </a>
        <button
          className="nav__burger"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {nav.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6 }}
                >
                  <a href={`#${n.id}`} onClick={go(n.id)}>
                    <span className="mono">0{i + 1}</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a className="menu__wa" href={wa()} target="_blank" rel="noopener noreferrer">
              Agendar pelo WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
