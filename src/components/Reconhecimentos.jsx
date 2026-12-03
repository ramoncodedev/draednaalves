import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { formacao, premios } from '../data/content'
import { Arrow, SectionHead } from './ui'

const pad = (n) => String(n).padStart(2, '0')

export default function Reconhecimentos() {
  const [[i, dir], setState] = useState([0, 1])
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const go = (d) => setState([(i + d + premios.length) % premios.length, d])
  const p = premios[i]

  return (
    <section className="reco" id="formacao">
      <div className="wrap">
        <SectionHead n="05" label="Reconhecimentos" />

        <div
          className="carousel"
          role="group"
          aria-roledescription="carrossel"
          aria-label="Reconhecimentos"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(1)
            if (e.key === 'ArrowLeft') go(-1)
          }}
        >
          <div className="carousel__ctrl">
            <span className="mono" aria-live="polite">
              {pad(i + 1)} / {pad(premios.length)}
            </span>
            <div>
              <button onClick={() => go(-1)} aria-label="Anterior">
                <span style={{ display: 'inline-block', transform: 'rotate(180deg)' }}>
                  <Arrow />
                </span>
              </button>
              <button onClick={() => go(1)} aria-label="Próximo">
                <Arrow />
              </button>
            </div>
          </div>

          <div className="carousel__stage">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.div
                key={i}
                className="slide"
                custom={dir}
                initial={reduce ? false : { opacity: 0, x: 60 * dir }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -60 * dir }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="slide__year">{p.ano}</span>
                <div>
                  <h3>{p.t}</h3>
                  {p.quem && <p>{p.quem}</p>}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <button className="more mono" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          Formação completa <span aria-hidden="true">{open ? '−' : '+'}</span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              className="ledger"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div className="ledger__grid">
                {formacao.map((g) => (
                  <div key={g.grupo}>
                    <h4 className="mono">{g.grupo}</h4>
                    <ul>
                      {g.itens.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
