import { useEffect, useState } from 'react'
import { brands, featured, watches } from './data/watches.js'
import { waLink, waWatch } from './config.js'

function WhatsIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 0 1-1.44-5.02c0-5.21 4.24-9.45 9.46-9.45a9.4 9.4 0 0 1 6.68 2.77 9.4 9.4 0 0 1 2.77 6.69c0 5.21-4.24 9.45-9.45 9.45m8.04-17.5A11.3 11.3 0 0 0 12.05.67C5.78.67.68 5.77.68 12.04c0 2 .52 3.96 1.52 5.68L.58 23.6l6.02-1.58a11.4 11.4 0 0 0 5.44 1.39h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.04" />
    </svg>
  )
}

const nav = [
  ['Coleção', '#colecao'],
  ['Marcas', '#marcas'],
  ['Como comprar', '#como-comprar'],
]

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${open ? 'bg-black border-b border-gold/15' : scrolled ? 'bg-black/90 backdrop-blur border-b border-gold/15' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#inicio" className="flex items-center gap-3" aria-label="RN Luxury, início">
          <img src="/logo.jpg" alt="" className="h-12 w-12 rounded-full" />
          <span className="font-display text-xl tracking-[0.2em] gold-foil">RN LUXURY</span>
        </a>
        <nav className="hidden items-center gap-10 md:flex" aria-label="Principal">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="text-sm text-white/70 transition-colors hover:text-gold-light">
              {label}
            </a>
          ))}
          <a href={waLink('Olá, RN Luxury! Gostaria de atendimento.')} target="_blank" rel="noreferrer" className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium">
            <WhatsIcon className="h-4 w-4" /> Falar no WhatsApp
          </a>
        </nav>
        <button className="md:hidden text-gold-light p-2" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Abrir menu">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-gold/15 px-6 pb-6 pt-2 md:hidden" aria-label="Principal">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-3 font-display text-2xl text-white/90">
              {label}
            </a>
          ))}
          <a href={waLink('Olá, RN Luxury! Gostaria de atendimento.')} target="_blank" rel="noreferrer" className="btn-gold mt-3 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-medium">
            <WhatsIcon className="h-4 w-4" /> Falar no WhatsApp
          </a>
        </nav>
      )}
    </header>
  )
}

function Hero() {
  const [i, setI] = useState(0)
  const w = featured[i]

  return (
    <section id="inicio" className="relative flex flex-col overflow-hidden pt-20 lg:min-h-[100svh] lg:pt-0">
      {/* foto: bloco no topo no celular, fundo à direita no desktop */}
      <div className="relative order-1 aspect-[4/3] w-full sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto">
        {featured.map((f, idx) => (
          <img
            key={f.id}
            src={f.hero}
            alt={idx === i ? `${f.brand} ${f.model}` : ''}
            aria-hidden={idx !== i}
            fetchPriority={idx === 0 ? 'high' : 'auto'}
            className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-out lg:left-[32%] lg:w-[68%] ${idx === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-black from-30% via-black/50 to-transparent lg:block" />
        <div className="absolute inset-0 hidden bg-gradient-to-t from-black via-transparent to-black/50 lg:block" />
      </div>

      <div className="relative order-3 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 pb-14 pt-8 lg:order-2 lg:pb-10 lg:pt-32">
        <div className="copy-in max-w-xl">
          <p className="font-display text-xl italic text-gold sm:text-2xl">Relógios importados em Fortaleza</p>
          <h1 className="mt-3 font-display text-[2.6rem] font-light leading-[1.02] text-white sm:text-6xl xl:text-7xl">
            O relógio que você admira, no seu pulso.
          </h1>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/75 sm:mt-6 sm:text-lg">
            Omega, Cartier, Rolex e Bvlgari com procedência conferida e fotos da peça real antes de fechar. Atendimento direto no WhatsApp, aqui em Fortaleza, e envio segurado para todo o Brasil.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:items-center sm:gap-5">
            <a href={waLink('Olá, RN Luxury! Quero ajuda para escolher um relógio.')} target="_blank" rel="noreferrer" className="btn-gold inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 font-medium sm:py-3.5">
              <WhatsIcon /> Falar com a RN Luxury
            </a>
            <a href="#colecao" className="self-center text-sm text-gold-light underline decoration-gold/40 underline-offset-8 hover:decoration-gold-light sm:self-auto">
              Ver a coleção
            </a>
          </div>

          <div key={w.id} className="copy-in mt-14 hidden max-w-md items-center justify-between gap-6 border-t border-gold/25 pt-5 lg:flex">
            <p className="text-sm text-white/60">
              Na foto: <span className="text-white">{w.brand} {w.model}</span>
            </p>
            <a href={waWatch(w)} target="_blank" rel="noreferrer" className="shrink-0 text-sm text-gold-light hover:text-white">
              Consultar este modelo
            </a>
          </div>
        </div>
      </div>

      <div className="relative order-2 border-b border-gold/20 lg:order-3 lg:border-b-0 lg:border-t lg:bg-black/40 lg:backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-2 px-6 lg:gap-0" role="tablist" aria-label="Destaques">
          {featured.map((f, idx) => {
            const active = idx === i
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={active}
                onClick={() => setI(idx)}
                className={`relative flex min-h-11 flex-col items-center gap-2 py-4 text-center transition-colors sm:flex-row sm:gap-4 sm:text-left lg:py-6 ${active ? 'text-white' : 'text-white/45 hover:text-white/80'}`}
              >
                <span className={`absolute inset-x-0 bottom-0 h-px transition-colors duration-500 lg:bottom-auto lg:top-0 ${active ? 'bg-gold-light' : 'bg-transparent'}`} />
                <img src={f.img} alt="" className={`h-11 w-11 shrink-0 rounded-full object-cover sm:h-14 sm:w-14 ${active ? 'ring-1 ring-gold-light' : 'opacity-60'}`} />
                <span>
                  <span className={`block font-display text-base italic sm:text-lg ${active ? 'text-gold' : ''}`}>{f.brand}</span>
                  <span className="block text-[11px] leading-tight sm:text-sm">{f.model}</span>
                </span>
              </button>
            )
          })}
        </div>
        <div className="flex justify-center px-6 pb-4 lg:hidden">
          <a key={w.id} href={waWatch(w)} target="_blank" rel="noreferrer" className="copy-in text-sm text-gold-light">
            Consultar o {w.model} no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

function Brands({ onPick }) {
  return (
    <section id="marcas" className="border-t border-gold/15 py-16 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
          <h2 className="font-display text-4xl font-light text-white sm:text-5xl">Quatro casas, uma curadoria</h2>
          <p className="max-w-xl text-white/60 lg:pt-3">
            Trabalhamos só com as marcas que conhecemos de perto. Cada peça passa por conferência de procedência antes de chegar até você.
          </p>
        </div>
        <ul className="mt-10 border-t border-gold/20 sm:mt-16">
          {brands.map((b) => {
            const count = watches.filter((w) => w.brand === b.name).length
            return (
              <li key={b.name} className="border-b border-gold/20">
                <button onClick={() => onPick(b.name)} className="group grid w-full items-baseline gap-2 py-6 text-left sm:py-8 sm:grid-cols-[1.2fr_1fr_auto] sm:gap-8">
                  <span className="font-display text-5xl font-light text-white/90 transition-colors duration-300 group-hover:text-gold-light sm:text-7xl lg:text-8xl">
                    {b.name}
                  </span>
                  <span className="max-w-sm">
                    <span className="block text-sm text-gold">{b.origin}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-white/55">{b.text}</span>
                  </span>
                  <span className="text-sm text-white/50 transition-colors group-hover:text-gold-light">
                    Ver {count} {count === 1 ? 'modelo' : 'modelos'}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function Collection({ filter, setFilter }) {
  const tabs = ['Todas', 'Omega', 'Cartier', 'Rolex', 'Bvlgari']
  const list = filter === 'Todas' ? watches : watches.filter((w) => w.brand === filter)

  return (
    <section id="colecao" className="scroll-mt-20 border-t border-gold/15 py-16 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-8">
          <div>
            <h2 className="font-display text-4xl font-light text-white sm:text-5xl">A coleção</h2>
            <p className="mt-3 max-w-md text-white/60">Preços sob consulta. Fale com a gente para saber a disponibilidade e ver fotos reais da peça.</p>
          </div>
          <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filtrar por marca">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                aria-pressed={filter === t}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${filter === t ? 'border-gold bg-gold text-black' : 'border-white/15 text-white/70 hover:border-gold/60 hover:text-white'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 border-l border-t border-gold/15 sm:mt-14 lg:grid-cols-3">
          {list.map((w) => (
            <article key={w.id} className="flex flex-col border-b border-r border-gold/15 p-3 sm:p-8">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-900">
                <img src={w.img} alt={`${w.brand} ${w.model}`} loading="lazy" className="h-full w-full object-cover" />
                {w.credit && <span className="absolute bottom-1 right-1 hidden bg-black/60 px-2 py-0.5 text-[10px] text-white/70 sm:block">{w.credit}</span>}
              </div>
              <p className="mt-3 font-display text-base italic text-gold sm:mt-6 sm:text-lg">{w.brand}</p>
              <h3 className="font-display text-xl font-light leading-tight text-white sm:text-3xl">{w.model}</h3>
              <p className="mt-1 text-xs text-white/50 sm:text-sm">{w.short}</p>
              <a href={waWatch(w)} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-2 self-start pt-4 text-sm text-gold-light hover:text-white sm:pt-6">
                <WhatsIcon className="h-4 w-4" /> Consultar<span className="hidden sm:inline"> no WhatsApp</span>
              </a>
            </article>
          ))}
        </div>
        <p className="mt-6 text-xs text-white/35">Fotos ilustrativas dos modelos. Versões, cores e disponibilidade variam conforme o estoque. Foto Bvlgari: Antonio Barella, CC BY-SA 4.0, via Wikimedia Commons.</p>
      </div>
    </section>
  )
}

const steps = [
  ['Escolha o modelo', 'Navegue pela coleção ou diga qual relógio você procura. Se não estiver aqui, buscamos para você.'],
  ['Converse no WhatsApp', 'Confirmamos disponibilidade, versão e valor, e enviamos fotos e vídeos da peça real.'],
  ['Receba com segurança', 'Envio com seguro e rastreio para todo o Brasil, com toda a documentação que acompanha a peça.'],
]

function HowToBuy() {
  return (
    <section id="como-comprar" className="scroll-mt-20 bg-paper py-16 text-black sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="max-w-2xl font-display text-[2.1rem] font-light leading-tight sm:text-6xl">Do primeiro contato ao seu pulso, em três passos</h2>
        <ol className="mt-10 grid gap-8 sm:mt-16 sm:gap-12 md:grid-cols-3">
          {steps.map(([title, text], idx) => (
            <li key={title} className="border-t border-black/20 pt-6">
              <span className="font-display text-6xl font-light text-gold-deep">{idx + 1}</span>
              <h3 className="mt-4 text-lg font-medium">{title}</h3>
              <p className="mt-2 max-w-xs leading-relaxed text-black/65">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_50%_100%,rgba(201,162,74,0.22),transparent_70%)]" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <img src="/logo.jpg" alt="RN Luxury" className="h-28 w-28 rounded-full sm:h-40 sm:w-40" />
        <h2 className="mt-10 font-display text-4xl font-light text-white sm:text-6xl">Procurando um modelo específico?</h2>
        <p className="mt-5 max-w-lg text-white/60">Diga a referência, a cor ou só a ideia. A gente encontra e te manda as opções.</p>
        <a href={waLink('Olá, RN Luxury! Estou procurando um modelo específico:')} target="_blank" rel="noreferrer" className="btn-gold mt-10 inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-lg font-medium">
          <WhatsIcon /> Pedir pelo WhatsApp
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-gold/15 pb-28 pt-10 sm:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} RN Luxury. Relógios importados em Fortaleza, CE.</p>
        <p className="max-w-xl">
          Omega, Cartier, Rolex e Bvlgari são marcas de seus respectivos proprietários. A RN Luxury é uma revendedora independente, sem vínculo com os fabricantes.
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  const [filter, setFilter] = useState('Todas')
  const pickBrand = (b) => {
    setFilter(b)
    document.getElementById('colecao')?.scrollIntoView()
  }

  return (
    <>
      <a href="#colecao" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:p-3">
        Pular para a coleção
      </a>
      <Header />
      <main>
        <Hero />
        <Brands onPick={pickBrand} />
        <Collection filter={filter} setFilter={setFilter} />
        <HowToBuy />
        <FinalCta />
      </main>
      <Footer />
      <a
        href={waLink('Olá, RN Luxury! Gostaria de atendimento.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-transform hover:scale-105"
      >
        <WhatsIcon className="h-7 w-7" />
      </a>
    </>
  )
}
