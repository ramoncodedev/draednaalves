import { etapas, wa } from '../data/content'
import { Button, Reveal, SectionHead } from './ui'

export default function ComoFunciona() {
  return (
    <section className="como" id="como-funciona">
      <div className="wrap">
        <SectionHead n="02" label="Consulta em autismo" />
        <Reveal as="h2" className="h2 center">
          Autismo, <span className="soft">passo a passo.</span>
        </Reveal>

        <ol className="steps">
          {etapas.map((e, i) => (
            <li key={e.t}>
              <Reveal delay={i * 0.08} className="step">
                <span className="step__when">{e.quando}</span>
                <div className="step__body">
                  <h3>{e.t}</h3>
                  <p>{e.d}</p>
                </div>
                <span className="step__tag mono">Incluído</span>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="total">
          <div>
            <span className="mono">Tudo em um só valor</span>
            <strong>Comece pela conversa.</strong>
          </div>
          <Button href={wa('Olá, Dra. Edna! Gostaria de agendar uma consulta em autismo.')} external variant="gold">
            Agendar consulta
          </Button>
        </Reveal>
        <p className="foot mono">Laudo físico por Sedex: pago à parte.</p>
      </div>
    </section>
  )
}
