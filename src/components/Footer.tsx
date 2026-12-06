import { Sparkles, Github, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative px-4 pb-10 pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="hairline mb-12" />

        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
<a href="#top" className="flex items-center gap-3 font-display text-lg font-bold">
  <img src="/logo.png" alt="WYNX Logo" className="h-10 w-10 object-contain drop-shadow-md" />
  WYNX
</a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              Transformando o controle de estoque em inteligência para o seu negócio.
              Operação offline-first, feita para quem não pode parar.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href="#"
                aria-label="GitHub"
                className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--border-strong)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
              >
                <Github size={15} />
              </a>
              <a
                href="#"
                aria-label="Email"
                className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--border-strong)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
              >
                <Mail size={15} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Produto
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="#plataforma" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Plataforma</a></li>
              <li><a href="#recursos" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Recursos</a></li>
              <li><a href="#download" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Download</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Legal
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="#" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Termos de uso</a></li>
              <li><a href="#" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Privacidade</a></li>
              <li><a href="#" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Suporte</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 md:flex-row">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            © {new Date().getFullYear()} WYNX · Todos os direitos reservados
          </p>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Feito com precisão
          </p>
        </div>
      </div>
    </footer>
  )
}