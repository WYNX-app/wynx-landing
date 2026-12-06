import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useState } from 'react'
import { Sparkles, Menu, X, ArrowRight } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Plataforma', href: '#plataforma' },
  { label: 'Recursos', href: '#recursos' },
  { label: 'Download', href: '#download' },
]

export default function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      >
        <nav
          className={`flex w-full max-w-5xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-500 ${
            scrolled ? 'glass' : 'glass-soft'
          }`}
        >
<a href="#top" className="flex items-center gap-2.5 font-display font-bold tracking-tight group">
  <img 
    src="/logo.png" 
    alt="WYNX Logo" 
    className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-110 drop-shadow-md" 
  />
  <span className="text-base tracking-wide text-[var(--text-primary)]">WYNX</span>
</a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-soft)] hover:text-[var(--text-primary)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#download"
              className="btn-brand hidden items-center gap-1.5 rounded-xl px-4 py-2 text-sm md:flex"
            >
              Baixar WYNX
              <ArrowRight size={14} />
            </a>
            <button
              className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-x-4 top-20 z-40 glass rounded-2xl p-3 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-soft)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#download"
            onClick={() => setOpen(false)}
            className="btn-brand mt-2 flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm"
          >
            Baixar WYNX <ArrowRight size={14} />
          </a>
        </motion.div>
      )}
    </>
  )
}