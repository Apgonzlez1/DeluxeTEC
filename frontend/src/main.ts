import './style.css'

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('No se encontró el contenedor principal de la página.')
}

app.innerHTML = `
  <header class="site-header">
    <div class="container header-content">
      <a class="brand" href="#inicio" aria-label="Tecno Import, ir al inicio">
        <img src="/LOGO%20TECNO%20IMPORT.png" alt="" />
        <span><strong>TECNO IMPORT</strong><small>TECNOLOGÍA · SEGURIDAD</small></span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Abrir menú">
        <span></span><span></span><span></span>
      </button>
      <nav class="site-nav" id="site-nav" aria-label="Navegación principal">
        <a href="#inicio"><span>01</span> Inicio</a>
        <a href="#nosotros"><span>02</span> Nosotros</a>
        <a href="#productos"><span>03</span> Productos</a>
        <a href="#servicios"><span>04</span> Servicios</a>
        <a class="nav-contact" href="#contacto">Hablemos <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero section-dark" id="inicio">
      <div class="hero-grid"></div>
      <div class="container hero-content">
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span> TECNOLOGÍA · SEGURIDAD · CONFIANZA</p>
          <h1>La tecnología que impulsa <span>tu futuro.</span></h1>
          <p class="hero-description">Soluciones tecnológicas y de seguridad pensadas para conectar, proteger y hacer crecer tu negocio.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#productos">Explorar soluciones <span aria-hidden="true">↗</span></a>
            <a class="text-link" href="#nosotros">Conoce quiénes somos <span aria-hidden="true">↓</span></a>
          </div>
          <div class="hero-note"><span class="status-dot"></span> Tecnología para empresas y personas</div>
        </div>
        <div class="hero-visual" aria-label="Ilustración abstracta de tecnología y seguridad" role="img">
          <div class="visual-orbit orbit-one"></div>
          <div class="visual-orbit orbit-two"></div>
          <div class="visual-card">
            <div class="visual-card-top"><span class="visual-indicator"></span><span>SISTEMA PROTEGIDO</span><span class="visual-dots">•••</span></div>
            <div class="shield-mark">
              <svg viewBox="0 0 120 140" aria-hidden="true"><path d="M60 7 105 24v36c0 31-18 54-45 72C33 114 15 91 15 60V24L60 7Z"/><path class="shield-check" d="m41 68 13 13 27-29"/></svg>
            </div>
            <div class="visual-card-bottom"><span>TECNOLOGÍA CONFIABLE</span><span>01 / 05</span></div>
          </div>
          <div class="floating-chip chip-one"><span class="chip-icon">⌁</span> Conectividad</div>
          <div class="floating-chip chip-two"><span class="chip-icon">⌖</span> Seguridad</div>
          <div class="visual-caption">Soluciones que conectan<br />con lo que más importa.</div>
        </div>
      </div>
      <a class="scroll-cue" href="#nosotros"><span></span> Desliza para descubrir</a>
    </section>

    <section class="intro-strip" aria-label="Resumen de soluciones">
      <div class="container intro-strip-content">
        <p>Un aliado tecnológico<br /><strong>de principio a fin.</strong></p>
        <div class="strip-item"><span>01</span><div><strong>Asesoría cercana</strong><small>Encontramos lo que necesitas</small></div></div>
        <div class="strip-item"><span>02</span><div><strong>Soluciones integrales</strong><small>Todo en un mismo lugar</small></div></div>
        <div class="strip-item"><span>03</span><div><strong>Soporte confiable</strong><small>Te acompañamos en el proceso</small></div></div>
      </div>
    </section>

    <section class="about section-light section-pad" id="nosotros">
      <div class="container about-layout">
        <div class="section-heading">
          <p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> 02 / NOSOTROS</p>
          <h2>La confianza también se <span>construye.</span></h2>
        </div>
        <div class="about-copy">
          <p class="lead">En Tecno Import acercamos la tecnología a las personas y empresas que quieren avanzar con seguridad.</p>
          <p>Somos un equipo enfocado en ofrecer productos y soluciones tecnológicas con asesoría clara, atención cercana y compromiso en cada proyecto.</p>
          <a class="text-link text-link-dark" href="#contacto">Conversemos sobre tu proyecto <span aria-hidden="true">↗</span></a>
        </div>
        <div class="values-grid">
          <article class="value-card">
            <span class="value-number">A</span>
            <h3>Nuestra misión</h3>
            <p>Facilitar el acceso a tecnología y seguridad confiables, con soluciones adecuadas para cada necesidad.</p>
          </article>
          <article class="value-card value-card-accent">
            <span class="value-number">B</span>
            <h3>Nuestra visión</h3>
            <p>Ser un aliado reconocido por conectar innovación, servicio y confianza en cada solución.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="products section-dark section-pad" id="productos">
      <div class="container">
        <div class="section-topline">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow-line"></span> 03 / PRODUCTOS</p>
            <h2>La herramienta ideal<br />para <span>cada desafío.</span></h2>
          </div>
          <p class="section-intro">Explora nuestras categorías y encuentra tecnología confiable para tu hogar, empresa o próximo proyecto.</p>
        </div>
        <div class="product-grid">
          <a class="product-card" href="#contacto">
            <span class="card-index">01 — EQUIPOS</span>
            <div class="product-art art-computer"><div class="screen"><div></div><i></i></div><div class="screen-stand"></div></div>
            <h3>Computación</h3><p>Equipos y accesorios para trabajar, estudiar y crear.</p><span class="card-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="product-card" href="#contacto">
            <span class="card-index">02 — PROTECCIÓN</span>
            <div class="product-art art-camera"><div class="camera-body"><i></i><b></b></div><div class="camera-mount"></div></div>
            <h3>Seguridad</h3><p>Videovigilancia y control para cuidar lo que importa.</p><span class="card-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="product-card" href="#contacto">
            <span class="card-index">03 — CONEXIÓN</span>
            <div class="product-art art-network"><div class="network-core">Wi-Fi</div><i class="node node-a"></i><i class="node node-b"></i><i class="node node-c"></i><i class="node node-d"></i><span class="network-line line-a"></span><span class="network-line line-b"></span><span class="network-line line-c"></span></div>
            <h3>Redes y conectividad</h3><p>Infraestructura para mantener todo conectado.</p><span class="card-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
        <div class="products-footer"><span>¿Buscas una marca o producto específico?</span><a class="text-link" href="#contacto">Pregúntanos <span aria-hidden="true">↗</span></a></div>
      </div>
    </section>

    <section class="services section-light section-pad" id="servicios">
      <div class="container">
        <div class="section-topline services-heading">
          <div class="section-heading">
            <p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> 04 / SERVICIOS</p>
            <h2>Más que tecnología.<br /><span>Un equipo a tu lado.</span></h2>
          </div>
          <p class="section-intro">Te ayudamos a llevar tus ideas a soluciones reales, desde la primera conversación hasta la puesta en marcha.</p>
        </div>
        <div class="service-list">
          <article class="service-row"><span class="service-number">01</span><div class="service-symbol">⌘</div><div><h3>Soluciones tecnológicas</h3><p>Asesoría para elegir e integrar equipos y tecnología de acuerdo con tus objetivos.</p></div><a href="#contacto" aria-label="Consultar sobre soluciones tecnológicas">↗</a></article>
          <article class="service-row"><span class="service-number">02</span><div class="service-symbol">⌖</div><div><h3>Seguridad electrónica</h3><p>Alternativas de videovigilancia y control para proteger espacios y activos.</p></div><a href="#contacto" aria-label="Consultar sobre seguridad electrónica">↗</a></article>
          <article class="service-row"><span class="service-number">03</span><div class="service-symbol">⌁</div><div><h3>Redes y conectividad</h3><p>Orientación para conectar tus dispositivos y fortalecer tu infraestructura.</p></div><a href="#contacto" aria-label="Consultar sobre redes y conectividad">↗</a></article>
          <article class="service-row"><span class="service-number">04</span><div class="service-symbol">◇</div><div><h3>Proyectos a la medida</h3><p>Un acompañamiento cercano para planear la solución que tu proyecto necesita.</p></div><a href="#contacto" aria-label="Consultar sobre proyectos a la medida">↗</a></article>
        </div>
      </div>
    </section>

    <section class="contact section-dark section-pad" id="contacto">
      <div class="container contact-layout">
        <div class="contact-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span> 05 / CONTACTO</p>
          <h2>Tu próximo proyecto<br />empieza con <span>un hola.</span></h2>
          <p>Cuéntanos qué necesitas. Estamos listos para ayudarte a encontrar la solución adecuada.</p>
          <div class="contact-options">
            <a href="https://w.app/b9p0cl" target="_blank" rel="noreferrer"><span class="contact-option-icon">↗</span><span><small>WHATSAPP</small><strong>Iniciar una conversación</strong></span><span class="option-arrow">↗</span></a>
            <a href="mailto:deluxeimport26@gmail.com"><span class="contact-option-icon">@</span><span><small>CORREO EMPRESARIAL</small><strong>deluxeimport26@gmail.com</strong></span><span class="option-arrow">↗</span></a>
          </div>
        </div>
        <form class="contact-form" id="contact-form">
          <div class="form-heading"><span>HABLEMOS</span><span class="form-step">01 — 03</span></div>
          <label for="name">¿Cómo te llamas?</label>
          <input id="name" name="name" type="text" autocomplete="name" placeholder="Tu nombre" required />
          <label for="email">¿A qué correo te respondemos?</label>
          <input id="email" name="email" type="email" autocomplete="email" placeholder="nombre@empresa.com" required />
          <label for="message">Cuéntanos un poco más</label>
          <textarea id="message" name="message" rows="3" placeholder="Estoy buscando..." required></textarea>
          <button class="button button-primary form-submit" type="submit">Preparar mensaje <span aria-hidden="true">↗</span></button>
          <p class="form-note" id="form-note">Se abrirá tu correo para que puedas revisar y enviar tu mensaje.</p>
        </form>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-content">
      <a class="footer-brand" href="#inicio" aria-label="Tecno Import, volver al inicio"><img src="/LOGO%20TECNO%20SAS.png" alt="Tecno Import S.A.S." /></a>
      <div class="footer-company"><strong>Tecnología · Seguridad · Confianza</strong><span>Santo Domingo, Ecuador</span><a href="mailto:deluxeimport26@gmail.com">deluxeimport26@gmail.com</a></div>
      <div class="footer-socials" aria-label="Redes sociales">
        <span aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6H17V3.1c-.4-.1-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h3V21h3.5Z"/></svg></span>
        <span aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle class="social-dot" cx="17.6" cy="6.8" r="1"/></svg></span>
        <span aria-label="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.7 3h-3.4v11.2a2.4 2.4 0 1 1-2.1-2.4V8.4a6 6 0 1 0 5.5 6V8.7a8.3 8.3 0 0 0 4.6 1.4V6.7a4.9 4.9 0 0 1-4.6-3.7Z"/></svg></span>
      </div>
      <a href="#inicio" class="back-top">Volver arriba ↑</a>
      <small>© ${new Date().getFullYear()} Tecno Import S.A.S. Todos los derechos reservados.</small>
    </div>
  </footer>
  <a class="whatsapp-float" href="https://w.app/b9p0cl" target="_blank" rel="noreferrer" aria-label="Escríbenos por WhatsApp">
    <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.2A12.6 12.6 0 0 0 5.2 22.3L3.5 28.5l6.4-1.7A12.7 12.7 0 1 0 16 3.2Zm0 22.9c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.8 1 1-3.7-.2-.4A10.2 10.2 0 1 1 16 26.1Zm5.6-7.7c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z"/></svg>
  </a>
`

const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle')
const navigation = document.querySelector<HTMLElement>('.site-nav')

menuToggle?.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true'
  menuToggle.setAttribute('aria-expanded', String(!isExpanded))
  menuToggle.setAttribute('aria-label', isExpanded ? 'Abrir menú' : 'Cerrar menú')
  navigation?.classList.toggle('is-open', !isExpanded)
})

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false')
    menuToggle?.setAttribute('aria-label', 'Abrir menú')
    navigation.classList.remove('is-open')
  })
})

document.querySelector<HTMLFormElement>('#contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault()
  const form = event.currentTarget as HTMLFormElement
  const formData = new FormData(form)
  const subject = encodeURIComponent(`Consulta de ${formData.get('name')}`)
  const body = encodeURIComponent(
    `Nombre: ${formData.get('name')}\nCorreo: ${formData.get('email')}\n\nMensaje:\n${formData.get('message')}`,
  )

  window.location.href = `mailto:deluxeimport26@gmail.com?subject=${subject}&body=${body}`
})
