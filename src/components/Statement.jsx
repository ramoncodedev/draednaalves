import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { pilares } from '../data/content'
import { Reveal } from './ui'

const text = 'Cuidar da saúde mental é compreender o todo. Por isso, cada consulta começa pela sua história.'

function Word({ children, progress, range }) {
  const color = useTransform(progress, range, ['#a9ac9f', '#1a1f14'])
  return (
    <motion.span style={{ color }}>
      {children}{' '}
    </motion.span>
  )
}

export default function Statement() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.5'] })
  const words = text.split(' ')

  return (
    <section className="statement">
      <div className="wrap">
        <div className="statement__top mono">
          <span>(01)</span>
          <span>Dra. Edna Alves</span>
        </div>

        <span className="spark" aria-hidden="true">✦</span>
        <h2 ref={ref} className="statement__text">
          {words.map((w, i) =>
            reduce ? (
              <span key={i}>{w} </span>
            ) : (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 2.5) / words.length)]}>
                {w}
              </Word>
            ),
          )}
        </h2>

        <ul className="pilares">
          {pilares.map((p, i) => (
            <li key={p.k}>
              <Reveal delay={i * 0.07} className={`pcard ${i === 0 ? 'pcard--dark' : ''}`}>
                <span className="mono">{p.k}</span>
                <div>
                  <strong>{p.big}</strong>
                  <p>{p.d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
