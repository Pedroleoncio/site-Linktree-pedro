import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { FaBars, FaChevronDown, FaLock, FaXmark } from 'react-icons/fa6'
import { useLista } from '../lib/data'
import type { LinkPerfil } from '../lib/types'
import { Icon } from './Icon'

const MENU = [
  { to: '/', label: 'Início', end: true },
  { to: '/loja', label: 'Loja' },
  { to: '/ebooks', label: 'E-books' },
  { to: '/cursos', label: 'Cursos' },
  { to: '/mentoria', label: 'Mentoria' },
  { to: '/blog', label: 'Blog' },
]

const navCls = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-1.5 text-sm transition hover:text-cyan ${isActive ? 'text-cyan' : 'text-white/85'}`

function PortfolioMenu({ links, onNavigate }: { links: LinkPerfil[]; onNavigate?: () => void }) {
  const [aberto, setAberto] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fechar = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setAberto(false)
    }
    document.addEventListener('mousedown', fechar)
    return () => document.removeEventListener('mousedown', fechar)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm text-white/85 transition hover:text-cyan"
      >
        Portfólio <FaChevronDown className={`text-xs transition ${aberto ? 'rotate-180' : ''}`} />
      </button>
      {aberto && (
        <div className="card absolute right-0 z-50 mt-2 w-56 overflow-hidden bg-navy-950/95 p-1 max-md:static max-md:mt-1 max-md:w-full">
          {links.map((l) => (
            <a
              key={l.id}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setAberto(false)
                onNavigate?.()
              }}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-white/90 hover:bg-cyan hover:text-navy-950"
            >
              <Icon name={l.icone} /> {l.rotulo}
            </a>
          ))}
          <Link
            to="/portfolio"
            onClick={() => {
              setAberto(false)
              onNavigate?.()
            }}
            className="mt-1 block rounded-xl border-t border-white/10 px-3 py-2 text-xs text-cyan hover:bg-white/5"
          >
            Ver meu portfólio →
          </Link>
        </div>
      )}
    </div>
  )
}

export function Layout() {
  const { dados: links } = useLista<LinkPerfil>('links')
  const [menuMobile, setMenuMobile] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuMobile(false)
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-cyan/10 bg-navy-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2 text-white no-underline">
            <img src="/img/logo.webp" alt="" width={36} height={36} className="rounded-full" />
            <span className="font-semibold">Workspaceti</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
            {MENU.map((m) => (
              <NavLink key={m.to} to={m.to} end={m.end} className={navCls}>
                {m.label}
              </NavLink>
            ))}
            <PortfolioMenu links={links} />
          </nav>

          <button
            type="button"
            className="rounded-full border border-cyan/40 p-2 md:hidden"
            onClick={() => setMenuMobile((v) => !v)}
            aria-label={menuMobile ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuMobile}
          >
            {menuMobile ? <FaXmark /> : <FaBars />}
          </button>
        </div>

        {menuMobile && (
          <nav className="flex flex-col gap-1 border-t border-cyan/10 px-4 pb-4 pt-2 md:hidden" aria-label="Principal">
            {MENU.map((m) => (
              <NavLink key={m.to} to={m.to} end={m.end} className={navCls}>
                {m.label}
              </NavLink>
            ))}
            <PortfolioMenu links={links} onNavigate={() => setMenuMobile(false)} />
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-cyan/10 py-6 text-center text-xs text-white/50">
        <div className="mb-3 flex justify-center gap-4 text-lg">
          {links.map((l) => (
            <a key={l.id} href={l.url} target="_blank" rel="noopener noreferrer" aria-label={l.rotulo} className="text-white/60 hover:text-cyan">
              <Icon name={l.icone} />
            </a>
          ))}
        </div>
        © {new Date().getFullYear()} Workspaceti
        <Link to="/admin/login" aria-label="Área administrativa" title="Área administrativa" className="ml-2 inline-block align-middle text-white/20 hover:text-cyan">
          <FaLock className="text-[10px]" />
        </Link>
      </footer>
    </div>
  )
}
