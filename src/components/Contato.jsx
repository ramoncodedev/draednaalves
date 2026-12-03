import { INSTAGRAM, PHONE_LABEL, WHATSAPP_NUMBER, wa } from '../data/content'
import { Button, PhotoPanel, Reveal } from './ui'
import { scrollToId } from '../hooks/useLenis'

export default function Contato() {
  return (
    <footer className="contato" id="contato">
      <div className="contato__grid">
        <div className="contato__left">
          <div className="shead mono">
            <span>(07)</span>
            <span>Contato</span>
          </div>
          <Reveal as="h2" className="contato__title">
            Comece pela conversa. <span className="soft">Saia com um plano.</span>
          </Reveal>
          <Reveal delay={0.08} className="contato__actions">
            <Button href={wa()} external variant="solid">
              Agendar pelo WhatsApp
            </Button>
          </Reveal>

          <dl className="contato__info">
            <div>
              <dt className="mono">WhatsApp</dt>
              <dd>
                <a href={`tel:+${WHATSAPP_NUMBER}`}>{PHONE_LABEL}</a>
              </dd>
            </div>
            <div>
              <dt className="mono">Instagram</dt>
              <dd>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                  @draednaalves
                </a>
              </dd>
            </div>
            <div>
              <dt className="mono">Atendimento</dt>
              <dd>Online · laudo válido no país</dd>
            </div>
          </dl>
        </div>

        <PhotoPanel
          className="contato__right"
          src="/images/contato.webp"
          alt="Dra. Edna Alves"
          density={7}
          colors={{ bg: '#1e2615', line: '#dcc58c', accent: '#b9953f' }}
        />
      </div>

      <div className="contato__foot mono">
        <span>© 2026 Dra. Edna Alves · CRM 49.850 – BA</span>
        <button onClick={() => scrollToId('inicio')} className="mono">
          Voltar ao topo ↑
        </button>
      </div>
    </footer>
  )
}
