import { motion, AnimatePresence } from 'framer-motion'
import { X, Download, LogIn, Sparkles } from 'lucide-react'

type Props = {
  isOpen: boolean
  onClose: () => void
  actionName: string
}

export default function DemoPaywall({ isOpen, onClose, actionName }: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl glass-crystal p-8 shadow-2xl"
          >
            {/* Glow decorativo */}
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-violet/30 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-brand-pink/30 blur-3xl" />

            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-2 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-soft)] hover:text-[var(--text-primary)]"
            >
              <X size={18} />
            </button>

            <div className="relative text-center">
              <div className="mx-auto mb-5 flex justify-center">
  <img src="/logo.png" alt="WYNX Logo" className="h-16 w-16 object-contain drop-shadow-xl" />
</div>

              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Ação exclusiva para usuários
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Você está visualizando a demonstração do WYNX. Para executar
                <strong> "{actionName}" </strong>
                e salvar suas alterações, você precisa baixar o sistema ou
                acessar sua conta.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href="#download"
                  onClick={onClose}
                  className="btn-brand flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold shadow-lg hover:scale-[1.02]"
                >
                  <Download size={18} />
                  Baixar WYNX agora
                </a>
                <a
                  href="https://wynx-pi.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold hover:scale-[1.02]"
                >
                  <LogIn size={18} />
                  Fazer login no sistema
                </a>
              </div>

              <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Sem cartão de crédito · Teste grátis
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}