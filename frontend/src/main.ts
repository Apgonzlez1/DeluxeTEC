import { animate, inView } from 'motion'
import './style.css'

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('No se encontró el contenedor principal de la página.')
}

const appRoot = app

type Product = {
  slug: string
  number: string
  category: string
  title: string
  description: string
  details: string
  points: string[]
  art: string
}

const products: Product[] = [
  {
    slug: 'tecnologia-educativa',
    number: '01',
    category: 'TECNOLOGÍA EDUCATIVA',
    title: 'Integridad académica e investigación',
    description: 'Tecnología para fortalecer la educación, la investigación y la confianza en el trabajo académico.',
    details: 'Acompañamos a universidades, institutos y centros de formación con sistemas antiplagio y herramientas tecnológicas orientadas a proteger la integridad académica y mejorar sus procesos educativos.',
    points: ['Sistemas antiplagio para instituciones educativas', 'Herramientas para investigación y procesos académicos', 'Acompañamiento para identificar la solución adecuada'],
    art: 'art-computer',
  },
  {
    slug: 'seguridad-electronica',
    number: '02',
    category: 'SEGURIDAD ELECTRÓNICA',
    title: 'Protección y gestión institucional',
    description: 'Equipos y sistemas para proteger, identificar y gestionar espacios, recursos e instalaciones.',
    details: 'Ofrecemos alternativas tecnológicas para organizaciones que necesitan fortalecer la seguridad y la gestión de sus instalaciones, desde centros educativos y bibliotecas hasta empresas.',
    points: ['Equipos y sistemas de seguridad electrónica', 'Soluciones de identificación y control', 'Alternativas para bibliotecas, centros educativos y empresas'],
    art: 'art-camera',
  },
  {
    slug: 'suministro-tecnologico',
    number: '03',
    category: 'IMPORTACIÓN Y SUMINISTRO',
    title: 'Abastecimiento tecnológico especializado',
    description: 'Importación y comercialización de equipos, componentes, repuestos y accesorios.',
    details: 'Conectamos las necesidades de cada organización con equipos y suministros tecnológicos especializados para distintos sectores y proyectos empresariales.',
    points: ['Equipos, dispositivos y componentes tecnológicos', 'Partes eléctricas, repuestos y accesorios', 'Importación y suministro según las necesidades del proyecto'],
    art: 'art-supply',
  },
]

const pageTitles: Record<string, string> = {
  '/': 'Inicio',
  '/nosotros': 'Nosotros',
  '/productos': 'Productos',
  '/servicios': 'Servicios',
  '/contacto': 'Contacto',
}

const routeForLine: Record<string, string> = {
  'Tecnología educativa y sistemas antiplagio': 'tecnologia-educativa',
  'Seguridad electrónica y soluciones institucionales': 'seguridad-electronica',
  'Importación y suministro tecnológico': 'suministro-tecnologico',
}

let stopRevealAnimations: (() => void) | undefined

function header(path: string): string {
  const navItems = [
    ['/', '01', 'Inicio'],
    ['/nosotros', '02', 'Nosotros'],
    ['/productos', '03', 'Productos'],
    ['/servicios', '04', 'Servicios'],
  ]

  return `
    <header class="site-header">
      <div class="container header-content">
        <a class="brand" href="/" data-link aria-label="Deluxe Importadora TechnologyImport, ir al inicio">
          <img src="/LOGO%20TECNO%20IMPORT.png" alt="" />
          <span><strong>TECHNOLOGY IMPORT</strong><small>SOLUCIONES TECNOLÓGICAS</small></span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Abrir menú">
          <span></span><span></span><span></span>
        </button>
        <nav class="site-nav" id="site-nav" aria-label="Navegación principal">
          <div class="nav-links" id="nav-links">
            ${navItems.map(([href, number, label]) => {
              const isActive = href === '/' ? path === '/' : path === href || (href === '/productos' && path.startsWith('/productos/'))
              return `<a href="${href}" data-link ${isActive ? 'aria-current="page"' : ''}><span>${number}</span> ${label}</a>`
            }).join('')}
          </div>
          <a class="nav-contact" href="/contacto" data-link ${path === '/contacto' ? 'aria-current="page"' : ''}>Solicitar cotización <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>`
}

function footer(): string {
  return `
    <footer class="site-footer">
      <div class="container footer-content">
        <a class="footer-brand" href="/" data-link aria-label="Deluxe Importadora TechnologyImport, volver al inicio"><img src="/LOGO%20TECNO%20SAS.png" alt="Logo de TechnologyImport S.A.S." /></a>
        <div class="footer-company"><strong>DELUXE IMPORTADORA TECHNOLOGYIMPORT S.A.S.</strong><span>Santo Domingo, Ecuador</span><a href="mailto:deluxeimport26@gmail.com">deluxeimport26@gmail.com</a></div>
        <a href="/contacto" data-link class="back-top">Solicitar información ↗</a>
        <small>© ${new Date().getFullYear()} Deluxe Importadora TechnologyImport S.A.S. Todos los derechos reservados.</small>
      </div>
    </footer>
    <a class="whatsapp-float" href="https://w.app/b9p0cl" target="_blank" rel="noreferrer" aria-label="Escríbenos por WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.2A12.6 12.6 0 0 0 5.2 22.3L3.5 28.5l6.4-1.7A12.7 12.7 0 1 0 16 3.2Zm0 22.9c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.8 1 1-3.7-.2-.4A10.2 10.2 0 1 1 16 26.1Zm5.6-7.7c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z"/></svg>
    </a>`
}

function productCard(product: Product): string {
  return `
    <a class="product-card reveal" href="/productos/${product.slug}" data-link>
      <span class="card-index">${product.number} — ${product.category}</span>
      <div class="product-art ${product.art}"><span class="product-art-mark" aria-hidden="true">${product.number}</span></div>
      <h3>${product.title}</h3><p>${product.description}</p><span class="card-arrow" aria-hidden="true">↗</span>
    </a>`
}

function homePage(): string {
  return `
    <main class="page-enter">
      <section class="hero section-dark" id="inicio">
        <div class="hero-grid"></div>
        <div class="container hero-content">
          <div class="hero-copy">
            <p class="eyebrow"><span class="eyebrow-line"></span> TECNOLOGÍA EDUCATIVA · SEGURIDAD · SUMINISTRO</p>
            <h1>Tecnología para educar, proteger y <span>crecer.</span></h1>
            <p class="hero-description">Comercializamos, importamos y distribuimos soluciones tecnológicas para organizaciones educativas, institucionales y empresariales.</p>
            <div class="hero-actions">
              <a class="button button-primary" href="/contacto" data-link>Solicitar cotización <span aria-hidden="true">↗</span></a>
              <a class="text-link" href="/productos" data-link>Conoce nuestras soluciones <span aria-hidden="true">→</span></a>
            </div>
            <div class="hero-note"><span class="status-dot"></span> Un aliado para organizaciones públicas y privadas</div>
          </div>
          <div class="hero-visual" aria-label="Ilustración abstracta de tecnología y seguridad" role="img">
            <div class="visual-orbit orbit-one"></div><div class="visual-orbit orbit-two"></div>
            <div class="visual-widget widget-research" aria-hidden="true">
              <span class="widget-kicker">INVESTIGACIÓN</span>
              <span class="widget-file"><span class="file-icon">A</span><span><b>Informe académico</b><small>Revisión completada</small></span><i>✓</i></span>
              <span class="widget-progress"><i></i></span>
              <small class="widget-footnote">Integridad verificada <b>98%</b></small>
            </div>
            <div class="visual-card">
              <div class="visual-card-top"><span class="visual-indicator"></span><span>SISTEMA PROTEGIDO</span><span class="visual-dots">•••</span></div>
              <div class="shield-mark"><svg viewBox="0 0 120 140" aria-hidden="true"><path d="M60 7 105 24v36c0 31-18 54-45 72C33 114 15 91 15 60V24L60 7Z"/><path class="shield-check" d="m41 68 13 13 27-29"/></svg></div>
              <div class="visual-card-bottom"><span>TECNOLOGÍA CONFIABLE</span><span>01 / 03</span></div>
            </div>
            <div class="visual-widget widget-secure" aria-hidden="true">
              <span class="secure-icon">⌖</span>
              <span><b>Espacio protegido</b><small>Control activo · 24/7</small></span>
              <i class="secure-pulse"></i>
            </div>
            <div class="floating-cube cube-one" aria-hidden="true"><span>+</span></div>
            <div class="floating-cube cube-two" aria-hidden="true"><span>⌘</span></div>
            <div class="floating-chip chip-one"><span class="chip-icon">⌁</span> Conectividad</div>
            <div class="floating-chip chip-two"><span class="chip-icon">⌖</span> Seguridad</div>
            <div class="visual-caption">Soluciones que conectan<br />con lo que más importa.</div>
          </div>
        </div>
        <a class="scroll-cue" href="/nosotros" data-link><span></span> Conoce la empresa</a>
      </section>
      <section class="intro-strip" aria-label="Resumen de soluciones">
        <div class="container intro-strip-content">
          <p>Un aliado estratégico<br /><strong>para cada organización.</strong></p>
          <div class="strip-item"><span>01</span><div><strong>Tecnología educativa</strong><small>Integridad académica e investigación</small></div></div>
          <div class="strip-item"><span>02</span><div><strong>Seguridad institucional</strong><small>Protección, identificación y control</small></div></div>
          <div class="strip-item"><span>03</span><div><strong>Importación y suministro</strong><small>Equipos y componentes tecnológicos</small></div></div>
        </div>
      </section>
      <section class="section-light section-pad home-solutions">
        <div class="container">
          <div class="section-topline">
            <div class="section-heading"><p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> NUESTRAS SOLUCIONES</p><h2>Tecnología para<br /><span>cada necesidad.</span></h2></div>
            <p class="section-intro">Explora nuestras líneas de negocio y encuentra el aliado tecnológico para tu organización.</p>
          </div>
          <div class="product-grid">${products.map(productCard).join('')}</div>
          <div class="products-footer products-footer-light"><span>Conoce todos nuestros productos y servicios.</span><a class="text-link text-link-dark" href="/productos" data-link>Ver todas las soluciones <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>
      <section class="home-cta section-dark section-pad">
        <div class="container home-cta-content">
          <div><p class="eyebrow"><span class="eyebrow-line"></span> ALIADO ESTRATÉGICO</p><h2>¿Listos para impulsar<br />tu próximo <span>proyecto?</span></h2></div>
          <a class="button button-primary" href="/contacto" data-link>Hablemos de tu proyecto <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>`
}

function aboutPage(): string {
  return `
    <main class="page-enter">
      <section class="page-hero section-light">
        <div class="container">
          <p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> 02 / NOSOTROS</p>
          <h1>Tecnología que abre <span>posibilidades.</span></h1>
          <p>Conectamos las necesidades de cada organización con soluciones tecnológicas confiables, especializadas y pensadas para crecer.</p>
        </div>
      </section>
      <section class="section-light section-pad page-content">
        <div class="container about-layout">
          <div class="section-heading"><p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> QUIÉNES SOMOS</p><h2>Un aliado para<br /><span>cada organización.</span></h2></div>
          <div class="about-copy">
            <p class="lead">DELUXE IMPORTADORA TECHNOLOGYIMPORT S.A.S. comercializa, importa y distribuye soluciones tecnológicas para el sector educativo, institucional y empresarial.</p>
            <p>Conectamos las necesidades de cada organización con herramientas educativas, sistemas de seguridad y abastecimiento tecnológico especializado. Acompañamos a clientes públicos y privados en la selección de equipos y soluciones que respondan a sus proyectos.</p>
            <a class="text-link text-link-dark" href="/servicios" data-link>Conoce cómo podemos ayudarte <span aria-hidden="true">↗</span></a>
          </div>
          <div class="values-grid">
            <article class="value-card reveal"><span class="value-number">A</span><h3>Nuestra misión</h3><p>Proveer soluciones tecnológicas confiables que fortalezcan la educación, la seguridad y la gestión de las organizaciones.</p></article>
            <article class="value-card value-card-accent reveal"><span class="value-number">B</span><h3>Nuestra visión</h3><p>Consolidarnos como aliado estratégico en soluciones tecnológicas, educativas, de seguridad y abastecimiento.</p></article>
          </div>
        </div>
      </section>
      <section class="home-cta section-dark section-pad">
        <div class="container home-cta-content"><div><p class="eyebrow"><span class="eyebrow-line"></span> HABLEMOS</p><h2>Cuenta con un aliado<br /><span>tecnológico.</span></h2></div><a class="button button-primary" href="/contacto" data-link>Contáctanos <span aria-hidden="true">↗</span></a></div>
      </section>
    </main>`
}

function productsPage(): string {
  return `
    <main class="page-enter">
      <section class="page-hero section-dark">
        <div class="container">
          <p class="eyebrow"><span class="eyebrow-line"></span> 03 / PRODUCTOS</p>
          <h1>Tres líneas de negocio.<br /><span>Un aliado estratégico.</span></h1>
          <p>Soluciones y suministros tecnológicos para universidades, centros educativos, instituciones y empresas.</p>
        </div>
      </section>
      <section class="section-dark section-pad catalog-page">
        <div class="container">
          <div class="product-grid">${products.map(productCard).join('')}</div>
          <div class="products-footer"><span>¿Tu organización necesita una solución o suministro específico?</span><a class="text-link" href="/contacto" data-link>Solicita una cotización <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>
    </main>`
}

function productDetailPage(product: Product): string {
  return `
    <main class="page-enter">
      <section class="page-hero section-dark">
        <div class="container">
          <a class="breadcrumb" href="/productos" data-link>Productos <span aria-hidden="true">/</span> ${product.category}</a>
          <p class="eyebrow"><span class="eyebrow-line"></span> ${product.number} / ${product.category}</p>
          <h1>${product.title.split(' ').slice(0, -1).join(' ')} <span>${product.title.split(' ').slice(-1)}</span></h1>
          <p>${product.description}</p>
          <a class="button button-primary" href="/contacto?linea=${encodeURIComponent(product.slug)}" data-link>Solicitar cotización <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section class="section-light section-pad detail-section">
        <div class="container detail-layout">
          <div class="detail-art ${product.art}"><span class="product-art-mark">${product.number}</span></div>
          <div class="detail-copy">
            <p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> SOLUCIONES PARA TU ORGANIZACIÓN</p>
            <h2>Soluciones pensadas<br /><span>para avanzar.</span></h2>
            <p>${product.details}</p>
            <ul>${product.points.map((point) => `<li>${point}</li>`).join('')}</ul>
            <a class="text-link text-link-dark" href="/servicios" data-link>Conocer nuestros servicios <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
      <section class="home-cta section-dark section-pad">
        <div class="container home-cta-content"><div><p class="eyebrow"><span class="eyebrow-line"></span> ${product.category}</p><h2>Hablemos de lo que<br /><span>necesita tu proyecto.</span></h2></div><a class="button button-primary" href="/contacto?linea=${encodeURIComponent(product.slug)}" data-link>Solicitar cotización <span aria-hidden="true">↗</span></a></div>
      </section>
    </main>`
}

function servicesPage(): string {
  return `
    <main class="page-enter">
      <section class="page-hero section-light">
        <div class="container">
          <p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> 04 / SERVICIOS</p>
          <h1>Soluciones para necesidades<br /><span>reales de cada sector.</span></h1>
          <p>Acompañamos a organizaciones públicas y privadas en la selección de herramientas, sistemas y suministros tecnológicos.</p>
        </div>
      </section>
      <section class="section-light section-pad services">
        <div class="container">
          <div class="service-list">
            ${products.map((product) => `<a class="service-row reveal" href="/productos/${product.slug}" data-link><span class="service-number">${product.number}</span><div class="service-symbol">${product.number === '01' ? '⌘' : product.number === '02' ? '⌖' : '◇'}</div><div><h3>${product.category === 'IMPORTACIÓN Y SUMINISTRO' ? 'Importación y suministro tecnológico' : product.category === 'SEGURIDAD ELECTRÓNICA' ? 'Seguridad electrónica y soluciones institucionales' : 'Tecnología para educación e investigación'}</h3><p>${product.description}</p></div><span aria-hidden="true">↗</span></a>`).join('')}
          </div>
          <div class="service-cta"><p>¿Buscas una solución para tu organización?</p><a class="button button-primary" href="/contacto" data-link>Cuéntanos qué necesitas <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>
    </main>`
}

function contactPage(): string {
  return `
    <main class="page-enter">
      <section class="page-hero section-dark">
        <div class="container">
          <p class="eyebrow"><span class="eyebrow-line"></span> 05 / CONTACTO</p>
          <h1>Hablemos de tu<br /><span>próximo proyecto.</span></h1>
          <p>Cuéntanos qué necesita tu organización. Estamos listos para ayudarte a encontrar la solución adecuada.</p>
        </div>
      </section>
      <section class="contact section-dark section-pad" id="formulario">
        <div class="container contact-layout">
          <div class="contact-copy">
            <h2>Un aliado para<br />tu <span>organización.</span></h2>
            <p>Solicita una cotización de productos, soluciones educativas, seguridad institucional o abastecimiento tecnológico.</p>
            <div class="contact-options">
              <a href="https://w.app/b9p0cl" target="_blank" rel="noreferrer"><span class="contact-option-icon">↗</span><span><small>WHATSAPP</small><strong>Iniciar una conversación</strong></span><span class="option-arrow">↗</span></a>
              <a href="mailto:deluxeimport26@gmail.com"><span class="contact-option-icon">@</span><span><small>CORREO EMPRESARIAL</small><strong>deluxeimport26@gmail.com</strong></span><span class="option-arrow">↗</span></a>
            </div>
          </div>
          <form class="contact-form" id="contact-form">
            <div class="form-heading"><span>SOLICITA UNA COTIZACIÓN</span><span class="form-step">01 — 04</span></div>
            <label for="name">Nombre de contacto</label><input id="name" name="name" type="text" autocomplete="name" placeholder="Tu nombre" required />
            <label for="organization">Institución u organización</label><input id="organization" name="organization" type="text" autocomplete="organization" placeholder="Nombre de tu organización" />
            <label for="email">¿A qué correo te respondemos?</label><input id="email" name="email" type="email" autocomplete="email" placeholder="nombre@empresa.com" required />
            <label for="business-line">Línea de interés</label>
            <select id="business-line" name="business-line" required>
              <option value="" disabled selected>Selecciona una solución</option>
              <option value="Tecnología educativa y sistemas antiplagio">Tecnología educativa y sistemas antiplagio</option>
              <option value="Seguridad electrónica y soluciones institucionales">Seguridad electrónica y soluciones institucionales</option>
              <option value="Importación y suministro tecnológico">Importación y suministro tecnológico</option>
              <option value="Otra consulta">Otra consulta</option>
            </select>
            <label for="message">¿Qué necesita tu organización?</label><textarea id="message" name="message" rows="3" placeholder="Cuéntanos qué productos o soluciones buscas..." required></textarea>
            <button class="button button-primary form-submit" type="submit">Enviar solicitud <span aria-hidden="true">↗</span></button>
            <p class="form-note" id="form-note">Se abrirá tu correo para que puedas revisar y enviar tu mensaje.</p>
          </form>
        </div>
      </section>
    </main>`
}

function notFoundPage(): string {
  return `
    <main class="page-enter">
      <section class="page-hero section-light">
        <div class="container">
          <p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> 404 / PÁGINA NO ENCONTRADA</p>
          <h1>Esta página no está<br /><span>disponible.</span></h1>
          <p>Puede que el enlace haya cambiado. Vuelve al inicio o revisa nuestras soluciones.</p>
          <a class="button button-primary" href="/" data-link>Ir al inicio <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>`
}

function renderPage(): void {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const slug = path.startsWith('/productos/') ? path.slice('/productos/'.length) : ''
  const product = products.find((item) => item.slug === slug)
  const pageRenderer = ({ '/': homePage, '/nosotros': aboutPage, '/productos': productsPage, '/servicios': servicesPage, '/contacto': contactPage } as Record<string, () => string>)[path]
  const page = pageRenderer ? pageRenderer() : product ? productDetailPage(product) : notFoundPage()

  if (stopRevealAnimations) {
    stopRevealAnimations()
    stopRevealAnimations = undefined
  }

  appRoot.innerHTML = `${header(path)}${page}${footer()}`
  document.title = `${pageTitles[path] ?? product?.category ?? 'Página no encontrada'} | Deluxe Importadora TechnologyImport S.A.S.`

  const pageContent = appRoot.querySelector<HTMLElement>('.page-enter')
  if (pageContent && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    animate(pageContent, { opacity: [0, 1], y: [12, 0] }, { duration: 0.4, ease: 'easeOut' })
    stopRevealAnimations = inView('.reveal', (element) => {
      animate(element, { opacity: [0, 1], y: [18, 0] }, { duration: 0.55, ease: 'easeOut' })
    })
  }

  const menuToggle = appRoot.querySelector<HTMLButtonElement>('.menu-toggle')
  const navigation = appRoot.querySelector<HTMLElement>('.site-nav')

  menuToggle?.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true'
    menuToggle.setAttribute('aria-expanded', String(!isExpanded))
    menuToggle.setAttribute('aria-label', isExpanded ? 'Abrir menú' : 'Cerrar menú')
    navigation?.classList.toggle('is-open', !isExpanded)
  })

  appRoot.querySelector<HTMLFormElement>('#contact-form')?.addEventListener('submit', (event) => {
    event.preventDefault()
    const form = event.currentTarget as HTMLFormElement
    const formData = new FormData(form)
    const subject = encodeURIComponent(`Solicitud de cotización - ${formData.get('name')}`)
    const body = encodeURIComponent(
      `Nombre: ${formData.get('name')}\nOrganización: ${formData.get('organization') || 'No especificada'}\nCorreo: ${formData.get('email')}\nLínea de interés: ${formData.get('business-line')}\n\nNecesidad:\n${formData.get('message')}`,
    )
    window.location.href = `mailto:deluxeimport26@gmail.com?subject=${subject}&body=${body}`
  })

  const lineSlug = new URLSearchParams(window.location.search).get('linea')
  const lineLabel = Object.entries(routeForLine).find(([, slugValue]) => slugValue === lineSlug)?.[0]
  const lineSelect = appRoot.querySelector<HTMLSelectElement>('#business-line')
  if (lineSelect && lineLabel) {
    lineSelect.value = lineLabel
  }
}

appRoot.addEventListener('click', (event) => {
  const target = event.target
  if (!(target instanceof Element)) return

  const link = target.closest<HTMLAnchorElement>('a[data-link]')
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

  const destination = new URL(link.href)
  if (destination.origin !== window.location.origin) return

  event.preventDefault()
  if (destination.pathname === window.location.pathname && destination.search === window.location.search) {
    appRoot.querySelector<HTMLElement>('.site-nav')?.classList.remove('is-open')
    const menuToggle = appRoot.querySelector<HTMLButtonElement>('.menu-toggle')
    menuToggle?.setAttribute('aria-expanded', 'false')
    menuToggle?.setAttribute('aria-label', 'Abrir menú')
    if (destination.hash) {
      appRoot.querySelector<HTMLElement>(destination.hash)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }

  window.history.pushState({}, '', `${destination.pathname}${destination.search}${destination.hash}`)
  renderPage()
  window.scrollTo({ top: 0, behavior: 'instant' })
})

window.addEventListener('popstate', renderPage)
renderPage()
