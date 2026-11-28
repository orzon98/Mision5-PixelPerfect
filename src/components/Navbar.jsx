import { useState } from 'react'
import Boton from './Boton'
import ThemeToggle from './ThemeToggle'

const enlaces = [
  ['Funciones', '#funciones'],
  ['Planes', '#planes'],
]

export default function Navbar() {
  const [abierto, setAbierto] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <a href="#" className="font-display text-2xl font-bold text-text">
          kinisi<span className="text-accent-2">.</span>
        </a>

        <ul className="hidden gap-8 md:flex">
          {enlaces.map(([texto, href]) => (
            <li key={href}>
              <a href={href} className="text-muted transition hover:text-text focus-visible:text-text">
                {texto}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden sm:block">
            <Boton>Empezar</Boton>
          </div>
          <button
            onClick={() => setAbierto(!abierto)}
            aria-label="Abrir menú"
            aria-expanded={abierto}
            className="size-11 rounded-full border border-border md:hidden"
          >
            {abierto ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {abierto && (
        <ul className="flex flex-col gap-4 border-t border-border p-4 md:hidden">
          {enlaces.map(([texto, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setAbierto(false)} className="text-muted hover:text-text">
                {texto}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}