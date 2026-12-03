import { motion, useReducedMotion } from 'framer-motion'
import { AnchorButton, Arrow, Button, PhotoPanel } from './ui'
import { scrollToId } from '../hooks/useLenis'
import { wa } from '../data/content'

const lines = ['Saúde mental', 'com ciência', 'e escuta.']

export default function Hero() {
  const reduce = useReducedMotion()
  const ease = [0.22, 1, 0.36, 1]

  return (
    <header className="hero" id="inicio">
      <div className="hero__left">
        <motion.span
          className="tag mono"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
        >
          Saúde mental · Autismo · TDAH
        </motion.span>

        <div className="hero__copy">
          <h1 className="hero__title" aria-label={lines.join(' ')}>
            {lines.map((l, i) => (
              <span className="line" key={l} aria-hidden="true">
                <motion.span
                  initial={reduce ? false : { y: '108%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.25 + i * 0.12, ease }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="lead"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
          >
            Consulta online para crianças, adolescentes e adultos.
          </motion.p>
          <motion.div
            className="hero__cta"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease }}
          >
            <Button href={wa()} external variant="solid">
              Agendar consulta
            </Button>
            <AnchorButton to="como-funciona">Como funciona</AnchorButton>
          </motion.div>
        </div>

        <dl className="hero__facts">
          <div>
            <dt className="mono">Consulta</dt>
            <dd>Sem pressa</dd>
          </div>
          <div>
            <dt className="mono">Laudo</dt>
            <dd>Em até 1 semana</dd>
          </div>
          <div>
            <dt className="mono">Registro</dt>
            <dd>CRM 49.850 – BA</dd>
          </div>
        </dl>
      </div>

      <PhotoPanel
        className="hero__right"
        src="/images/hero.webp"
        alt="Dra. Edna Alves, médica em Saúde Mental e Neurodesenvolvimento"
        density={9}
      >
        <motion.div
          className="hero__cards"
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease }}
        >
          <div className="mini">
            <div>
              <strong>Dra. Edna Alves</strong>
              <span>Saúde Mental e Neurodesenvolvimento</span>
            </div>
          </div>
          <a
            className="mini mini--link"
            href="#como-funciona"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('como-funciona')
            }}
          >
            <div>
              <span className="mono">3 etapas · um valor</span>
              <strong>Consulta em autismo</strong>
            </div>
            <span className="mini__go">
              <Arrow dir="up-right" />
            </span>
          </a>
        </motion.div>
      </PhotoPanel>
    </header>
  )
}
