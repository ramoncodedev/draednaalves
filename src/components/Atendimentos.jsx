import { useState } from 'react'
import { atendimentos, comecar, wa } from '../data/content'
import { scrollToId } from '../hooks/useLenis'
import { Arrow, Photo, Reveal, SectionHead } from './ui'

export default function Atendimentos() {
  const [focus, setFocus] = useState('')

  const go = (id) => {
    scrollToId(`card-${id}`, -150)
    setFocus(id)
    setTimeout(() => setFocus(''), 2200)
  }

  return (
    <section className="atend" id="atendimentos">
      <div className="wrap">
        <SectionHead n="03" label="Atendimentos" />
        <Reveal as="h2" className="h2 center">
          Por onde <span className="soft">começar?</span>
        </Reveal>

        <Reveal delay={0.05} className="comecar">
          {comecar.map((c) => (
            <button key={c.to} onClick={() => go(c.to)}>
              {c.label}
              <Arrow dir="up-right" />
            </button>
          ))}
        </Reveal>

        <ul className="cards">
          {atendimentos.map((a, i) => (
            <li key={a.id}>
              <Reveal delay={i * 0.08} className={`acard ${focus === a.id ? 'is-focus' : ''}`} id={`card-${a.id}`}>
                <div className="acard__media">
                  <Photo src={a.img} alt={a.t} />
                  <span className="acard__tag mono">{a.tag}</span>
                </div>
                <div className="acard__body">
                  <span className="mono acard__n">0{i + 1} / 03</span>
                  <h3>{a.t}</h3>
                  <p>{a.d}</p>
                  <dl>
                    {a.meta.map(([k, v]) => (
                      <div key={k}>
                        <dt className="mono">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <a className="acard__go" href={wa(a.msg)} target="_blank" rel="noopener noreferrer">
                    <span>Agendar</span>
                    <span className="btn__dot">
                      <Arrow dir="up-right" />
                    </span>
                  </a>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
