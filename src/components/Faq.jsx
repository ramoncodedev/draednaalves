import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { faq } from '../data/content'
import { Reveal, SectionHead } from './ui'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq" id="duvidas">
      <div className="wrap">
        <SectionHead n="06" label="Dúvidas" />
        <div className="faq__grid">
          <Reveal as="h2" className="h2">
            Dúvidas <span className="soft">frequentes.</span>
          </Reveal>
          <ul className="faq__list">
            {faq.map((f, i) => {
              const on = open === i
              return (
                <li key={f.q} className={on ? 'is-open' : ''}>
                  <h3>
                    <button aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                      <span>{f.q}</span>
                      <span className="faq__plus" aria-hidden="true" />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        id={`faq-${i}`}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p>{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
