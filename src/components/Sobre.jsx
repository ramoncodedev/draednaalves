import { sobre } from '../data/content'
import { Photo, Reveal, SectionHead } from './ui'

export default function Sobre() {
  return (
    <section className="sobre" id="sobre">
      <div className="wrap">
        <SectionHead n="04" label="Sobre" />
        <div className="sobre__grid">
          <Reveal className="sobre__photo">
            <Photo src="/images/sobre.webp" alt="Dra. Edna Alves" position="50% 18%" />
            <span className="sobre__badge mono">CRM 49.850 – BA</span>
          </Reveal>

          <div className="sobre__copy">
            <Reveal as="h2" className="h2">
              {sobre.titulo}
            </Reveal>
            <Reveal as="p" delay={0.06} className="sobre__texto">
              {sobre.texto}
            </Reveal>

            <ul className="destaques">
              {sobre.destaques.map(([k, v], i) => (
                <li key={k}>
                  <Reveal delay={0.08 * i} className="destaque">
                    <strong>{k}</strong>
                    <span>{v}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Reveal className="quote">
          <span className="spark" aria-hidden="true">✦</span>
          <blockquote>“{sobre.citacao}”</blockquote>
        </Reveal>
      </div>
    </section>
  )
}
