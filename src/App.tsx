import { useEffect, useState } from 'react'

const LIST_URL = 'https://forms.cloud.microsoft/r/yjYTJ770XV'
const WHATSAPP_URL = 'https://wa.me/5511966400190?text=Ol%C3%A1%2C%20Andrea.%20Tenho%20uma%20d%C3%BAvida%20sobre%20o%20M%C3%A9todo%20Prumo'

const steps = [
  ['01', 'A norma e a fronteira', 'O que é e o que não é risco psicossocial, e quem faz o quê, entre segurança do trabalho, medicina do trabalho e RH.'],
  ['02', 'Diagnóstico', 'Como levantar os fatores de risco com mais de uma fonte, inclusive os dados que o RH já tem.'],
  ['03', 'Classificação', 'Como priorizar os fatores por severidade e probabilidade.'],
  ['04', 'Plano de ação', 'PDCA e 5W2H, com prazo ligado à criticidade e um responsável para sustentar.'],
  ['05', 'Canal de evidência', 'Como registrar e evidenciar o tratamento de assédio e violência, com o Protocolo Canal Seguro.'],
  ['06', 'Integração ao PGR', 'Como devolver o resultado à medicina do trabalho e fechar o ciclo.'],
]

const faqs = [
  ['Quem ensina o Método Prumo?', 'Andrea Freitas, engenheira de segurança do trabalho, ensina RH e lideranças a aplicar a NR-1 na rotina de gestão com o Método Prumo.'],
  ['O Método Prumo trata de saúde mental?', 'Não. O foco é a gestão: o papel da liderança, o papel do RH, o plano de ação e a evidência. O que é clínico permanece com a medicina do trabalho.'],
  ['As turmas são ao vivo?', 'Sim, online e ao vivo, aos sábados.'],
  ['Qual a diferença entre o Essencial e o Completo?', 'O Essencial é para o RH gerir a NR-1 na rotina, com plano de ação e o Protocolo Canal Seguro. O Completo cobre do diagnóstico à evidência, para RH e segurança do trabalho, com gravação e suporte.'],
  ['Recebo certificado?', 'Sim, certificado de conclusão.'],
  ['Fico com acesso depois?', 'No Completo, a gravação fica por 6 meses e há suporte por 30 dias. No Essencial não há gravação.'],
]

function Brand({ light = false }: { light?: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <a className={`brand ${light ? 'brand-light' : ''}`} href="#inicio" aria-label="Método Prumo - início">
      {!failed && <img src={light ? './assets/Logo_Metodo_Prumo_fundo_azul.png' : './assets/Logo_Metodo_Prumo_fundo_claro.png'} alt="Método Prumo" onError={() => setFailed(true)} />}
      {failed && <span className="brand-fallback"><span className="brand-mark">P</span><span>Método <b>Prumo</b></span></span>}
    </a>
  )
}

function PhotoSlot({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`photo-slot ${className}`}>
      {!failed && <img src={src} alt={alt} onError={() => setFailed(true)} loading={className === 'hero-photo' ? 'eager' : 'lazy'} decoding="async" />}
      {failed && <div className="photo-placeholder" aria-hidden="true"><span className="placeholder-symbol">P</span><span>Foto de Andrea Freitas</span></div>}
    </div>
  )
}

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const elements = document.querySelectorAll<HTMLElement>('main .section-heading, .problem-content, .audience-heading, .about-copy, .about-visual, .step-card, .audience-card, .format-card, .proof-item, .faq-intro, .faq-item, .final-cta-inner')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08 })
    elements.forEach((element) => {
      element.classList.add('scroll-reveal')
      observer.observe(element)
    })
    return () => {
      observer.disconnect()
      elements.forEach((element) => element.classList.remove('scroll-reveal', 'is-revealed'))
    }
  }, [])

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Brand light />
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
            <a href="#metodo" onClick={closeMenu}>O método</a>
            <a href="#publico" onClick={closeMenu}>Para quem é</a>
            <a href="#andrea" onClick={closeMenu}>Quem conduz</a>
            <a href="#formatos" onClick={closeMenu}>Formatos</a>
            <a href="#duvidas" onClick={closeMenu}>Dúvidas</a>
            <a className="nav-cta" href={LIST_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>Entrar na lista <Arrow /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow eyebrow-light"><span /> O Método Prumo</div>
              <h1>Método Prumo: <em>a NR-1 aplicada na rotina de gestão.</em></h1>
              <p className="hero-subtitle">Para a segurança do trabalho e o RH: estruturar a NR-1 por completo e implantar na rotina da empresa, com plano de ação e evidência.</p>
              <p className="hero-proof"><span className="proof-line" />Método aplicado e validado em empresas.</p>
              <div className="hero-actions">
                <a className="button button-gold" href={LIST_URL} target="_blank" rel="noreferrer">Entrar na lista <Arrow /></a>
              </div>
              <p className="button-note">Entre na lista e saiba primeiro quando abrem as próximas turmas. Sem compromisso.</p>
            </div>
            <div className="hero-visual">
              <div className="hero-photo-frame"><PhotoSlot src="./assets/andrea-corpo-inteiro.jpeg?v=5b06943aaa70" alt="Andrea Freitas, foto de corpo inteiro" className="hero-photo" /></div>
              <div className="hero-seal"><span className="seal-small">MÉTODO</span><strong>PRUMO</strong><span className="seal-rule" /><span className="seal-small">NR-1 NA GESTÃO</span></div>
              <img className="hero-plumb" src="./assets/Simbolo_fio_de_prumo_fundo_azul.png" alt="" aria-hidden="true" onError={(e) => { e.currentTarget.style.display = 'none' }} />
            </div>
          </div>
          <div className="hero-bottom-line" />
        </section>

        <section className="problem section-pad" id="problema">
          <div className="container problem-grid">
            <div className="section-kicker"><span>01</span><span className="kicker-rule" /> O desafio</div>
            <div className="problem-content">
              <h2>O problema</h2>
              <p>A maioria das empresas já tem o PGR com os riscos psicossociais mapeados. O documento existe, mas a gestão fica no ar. A segurança do trabalho precisa aprender a estruturar o risco e mostrar ao RH o que deve ser feito. O RH precisa aprender a implantar isso na rotina. São duas frentes que quase nunca se encontram, e é aí que o tema para no papel. O Método Prumo une as duas, da estrutura à rotina, com plano de ação e evidência.</p>
              <div className="problem-stamp"><span>Da estrutura</span><b>→</b><span>à rotina</span></div>
            </div>
          </div>
        </section>

        <section className="method section-pad" id="metodo">
          <div className="container">
            <div className="section-heading">
              <div className="section-kicker section-kicker-light"><span>02</span><span className="kicker-rule" /> O método</div>
              <h2>O método</h2>
              <p>O Método Prumo organiza a NR-1 numa sequência que vai do documento à rotina e volta ao documento, com evidência.</p>
            </div>
            <div className="steps-grid">
              {steps.map(([number, title, description]) => (
                <article className="step-card" key={number}>
                  <span className="step-number">{number}</span>
                  <div className="step-accent" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <div className="method-closing"><span className="closing-mark">✳</span><p>A NR-1 aplicada na rotina de gestão, com o resultado devolvido ao PGR e evidência.</p></div>
          </div>
        </section>

        <section className="audience section-pad" id="publico">
          <div className="container">
            <div className="section-kicker"><span>03</span><span className="kicker-rule" /> Para quem é</div>
            <div className="audience-heading"><h2>O Método Prumo atende <em>duas frentes:</em></h2></div>
            <div className="audience-grid">
              <article className="audience-card audience-card-dark">
                <div className="audience-index">01 / ESTRUTURA</div>
                <div className="audience-icon" aria-hidden="true">⌁</div>
                <h3>Estruturar e direcionar a NR-1</h3>
                <p>Engenheiros e técnicos de segurança do trabalho que querem aprender a estruturar a NR-1 do diagnóstico à evidência, validar a estrutura e orientar a empresa na gestão. Também atende o RH que quer aprender a montar toda a estrutura.</p>
              </article>
              <article className="audience-card audience-card-light">
                <div className="audience-index">02 / ROTINA</div>
                <div className="audience-icon" aria-hidden="true">↗</div>
                <h3>Implantar e gerir na rotina</h3>
                <p>O RH que quer aprender a gerir a NR-1 e levá-la para a rotina da empresa.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="about section-pad" id="andrea">
          <div className="container about-grid">
            <div className="about-visual">
              <div className="about-photo-frame"><PhotoSlot src="./assets/andrea-bracos-cruzados.jpeg?v=43577cac7683" alt="Andrea Freitas com os braços cruzados" className="about-photo" /></div>
              <div className="about-caption"><span className="caption-line" />Andrea Freitas</div>
              <img className="about-symbol" src="./assets/Simbolo_fio_de_prumo_fundo_claro.png" alt="" aria-hidden="true" onError={(e) => { e.currentTarget.style.display = 'none' }} />
            </div>
            <div className="about-copy">
              <div className="section-kicker"><span>04</span><span className="kicker-rule" /> Quem conduz</div>
              <span className="overline">Quem conduz</span>
              <h2>Quem conduz<br /><em>o Método Prumo.</em></h2>
              <p>Andrea Freitas é engenheira de segurança do trabalho. Aplicou e validou o Método Prumo em empresas e hoje ensina RH e lideranças a gerir a NR-1 na rotina, com plano de ação e evidência. São mais de 30 anos em gestão de equipes e desenvolvimento de gestores.</p>
              <div className="about-signature">Andrea Freitas<span>Engenheira de segurança do trabalho</span></div>
            </div>
          </div>
        </section>

        <section className="formats section-pad" id="formatos">
          <div className="container">
            <div className="section-heading formats-heading">
              <div className="section-kicker section-kicker-light"><span>05</span><span className="kicker-rule" /> Formatos</div>
              <h2>Formatos</h2>
            </div>
            <div className="format-grid">
              <article className="format-card format-card-essential">
                <div className="format-topline"><span>01</span><span>RH · ROTINA</span></div>
                <h3>Essencial</h3>
                <p>Para o RH que precisa implantar e gerir a NR-1 na rotina da empresa. Você entende o que a norma pede, transforma a informação do PGR num plano de ação em 5W2H e aprende a tratar e evidenciar assédio e violência com o Protocolo Canal Seguro: protocolo, ata e guarda segura das informações. Modelos e certificado. Sem gravação.</p>
                <div className="format-footer"><span>Entre na lista</span><a className="button button-outline" href={LIST_URL} target="_blank" rel="noreferrer">Entrar na lista <Arrow /></a></div>
              </article>
              <article className="format-card format-card-complete">
                <div className="format-topline"><span>02</span><span>RH + SEGURANÇA DO TRABALHO</span></div>
                <h3>Completo</h3>
                <p>Para o RH e a segurança do trabalho, engenheiros e técnicos, que vão aprender a estruturar a NR-1 do diagnóstico à evidência, validar essa estrutura e direcionar a empresa na gestão da rotina. Plano de ação em 5W2H, Protocolo Canal Seguro, modelos, certificado, gravação por 6 meses e suporte por 30 dias.</p>
                <div className="format-footer"><span>Entre na lista</span><a className="button button-gold" href={LIST_URL} target="_blank" rel="noreferrer">Entrar na lista <Arrow /></a></div>
              </article>
            </div>
            <p className="format-note">As datas e os valores de cada turma são informados no link de inscrição e na lista.</p>
          </div>
        </section>

        <section className="proof section-pad" id="resultados">
          <div className="container">
            <div className="section-heading proof-heading">
              <div className="section-kicker"><span>06</span><span className="kicker-rule" /> Prova</div>
              <h2>Prova</h2>
            </div>
            <div className="proof-list">
              <article className="proof-item">
                <div className="proof-number">01</div>
                <div><h3>Do documento ao plano com evidência</h3><p>Numa indústria de médio porte, o PGR já apontava sobrecarga e conflito entre áreas. A liderança reconhecia, mas na rotina nada mudava e não havia registro do que era feito. Os riscos foram levantados com mais de uma fonte, cruzando questionário, entrevistas com a liderança e dados que o RH já tinha. Cada risco virou uma linha de plano de ação em 5W2H, com responsável, prazo e forma de acompanhar. A empresa passou a ter um inventário no formato do PGR e um plano com responsáveis e evidência, no lugar de um documento parado.</p></div>
              </article>
              <article className="proof-item">
                <div className="proof-number">02</div>
                <div><h3>Um risco que passava despercebido</h3><p>Numa empresa de médio porte, uma função específica estava sobrecarregada, e isso vinha passando despercebido. O PGR apontou a sobrecarga concentrada nessa função. Foi montado um plano de ação para monitorar, melhorar a estrutura da função e acompanhar de perto a equipe que atua nela. A sobrecarga deixou de passar despercebida e passou a ser acompanhada, com ações para melhorar a estrutura.</p></div>
              </article>
              <article className="proof-item">
                <div className="proof-number">03</div>
                <div><h3>Um canal que virou evidência</h3><p>A empresa já tinha um canal para relatos, mas sem divulgação, e parte das pessoas não sabia que ele existia. A divulgação do canal entrou como medida de controle, com registro de como é comunicada e acompanhada. O canal deixou de ser só uma caixa de e-mail e passou a ser evidência de como a empresa trata o tema.</p></div>
              </article>
            </div>
          </div>
        </section>

        <section className="faq section-pad" id="duvidas">
          <div className="container faq-grid">
            <div className="faq-intro">
              <div className="section-kicker section-kicker-light"><span>07</span><span className="kicker-rule" /> Perguntas frequentes</div>
              <h2>Perguntas<br /><em>frequentes.</em></h2>
            </div>
            <div className="faq-list">
              {faqs.map(([question, answer]) => (
                <details className="faq-item" key={question}>
                  <summary>{question}<span className="faq-plus" aria-hidden="true">+</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta section-pad" id="lista">
          <div className="container final-cta-inner">
            <div className="cta-symbol">P</div>
            <div className="final-cta-copy">
              <span className="overline">Método Prumo</span>
              <h2>Método Prumo</h2>
              <p>Entre na lista e saiba primeiro quando abrem as próximas turmas. Sem compromisso.</p>
              <div className="final-actions">
                <a className="button button-gold" href={LIST_URL} target="_blank" rel="noreferrer">Entrar na lista <Arrow /></a>
                <a className="button button-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Tirar uma dúvida pelo WhatsApp <Arrow /></a>
              </div>
            </div>
            <div className="cta-side-note">Da estrutura<br />à rotina.<br /><span>Com evidência.</span></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">Andrea Freitas Consultoria <span>|</span> Método Prumo</div>
          <div className="footer-contact"><a href="https://wa.me/5511966400190" target="_blank" rel="noreferrer">WhatsApp: (11) 96640-0190</a><span className="footer-divider">|</span><a href="mailto:gestao@andreafreitasconsultoria.com.br">gestao@andreafreitasconsultoria.com.br</a></div>
        </div>
      </footer>
    </>
  )
}

export default App
