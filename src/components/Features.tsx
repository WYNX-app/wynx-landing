import { motion, useMotionValue, useMotionTemplate, useSpring, useTransform } from 'framer-motion'
import { useRef, type MouseEvent } from 'react'
import {
  WifiOff,
  Boxes,
  ScanBarcode,
  ShieldCheck,
  BarChart3,
  Database,
  Package,
  Wifi,
  RefreshCw,
  Lock
} from 'lucide-react'

/* ══════════════════════════════════════════════════════════════
   EFEITO 3D TILT (Inclinação do Card)
   ══════════════════════════════════════════════════════════════ */
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"])

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const xPct = (e.clientX - rect.left) / rect.width - 0.5
    const yPct = (e.clientY - rect.top) / rect.height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`relative ${className}`}
    >
      <div style={{ transform: "translateZ(30px)" }} className="h-full w-full">
        {children}
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════════
   MICRO-ANIMAÇÕES EXCLUSIVAS
   ══════════════════════════════════════════════════════════════ */

// 1. Offline-First: Caixa -> Wifi -> Banco
function OfflineAnimation() {
  return (
    <div className="relative mt-6 flex h-32 w-full items-center justify-between px-2">
      <div className="z-10 flex flex-col items-center gap-2">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--bg-surface)] shadow-sm border border-[var(--border-subtle)]">
          <Package className="text-[var(--text-muted)]" size={18} />
        </div>
        <span className="text-[9px] font-mono font-medium uppercase tracking-wider text-[var(--text-muted)]">Caixa</span>
      </div>

      <div className="z-10 flex flex-col items-center gap-2">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--bg-surface)] shadow-sm border border-[var(--border-subtle)]">
          <Wifi className="text-brand-violet" size={18} />
        </div>
        <span className="text-[9px] font-mono font-medium uppercase tracking-wider text-[var(--text-muted)]">Offline</span>
      </div>

      <div className="z-10 flex flex-col items-center gap-2">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--bg-surface)] shadow-sm border border-[var(--border-subtle)]">
          <Database className="text-emerald-500" size={18} />
        </div>
        <span className="text-[9px] font-mono font-medium uppercase tracking-wider text-[var(--text-muted)]">Sync</span>
      </div>

      {/* Linha conectando */}
      <div className="absolute left-10 right-10 top-[26px] h-px bg-[var(--border-strong)] -z-0" />
      
      {/* Pulso de dados viajando */}
      <motion.div
        animate={{ 
          left: ["15%", "50%", "85%", "15%"],
          backgroundColor: ["#6B7280", "#C4B5FD", "#10B981", "#6B7280"],
          boxShadow: [
            "0 0 0px transparent", 
            "0 0 12px #C4B5FD", 
            "0 0 12px #10B981", 
            "0 0 0px transparent"
          ]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[22px] h-2.5 w-2.5 -translate-x-1/2 rounded-full z-0"
      />
    </div>
  )
}

// 2. Relatórios: Gráfico animado
function ReportsAnimation() {
  return (
    <div className="relative flex h-24 w-full items-end justify-between gap-1.5 px-2 pt-4">
      {[40, 70, 45, 90, 65, 100, 80, 55, 75, 95].map((h, i) => (
        <div key={i} className="flex flex-col items-center flex-1 h-full justify-end gap-1 group-hover/card:opacity-100 opacity-80 transition-opacity">
          <motion.div
            animate={{ height: [`${h * 0.6}%`, `${h}%`, `${h * 0.6}%`] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }}
            className="w-full rounded-t-sm bg-[var(--brand-gradient)]"
          />
        </div>
      ))}
      {/* Linha de tendência */}
      {/* Linha de tendência */}
      {/* Linha de tendência */}
      <svg className="absolute inset-0 h-full w-full pointer-events-none opacity-50" preserveAspectRatio="none">
        <motion.path
          d="M 0 80 L 20 60 L 40 70 L 60 30 L 80 50 L 100 20 L 120 40 L 140 60 L 160 40 L 180 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-brand-violet"
          initial={{ pathLength: 0 } as any}
          animate={{ pathLength: 1 } as any}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        />
      </svg>
    </div>
  )
}

// 3. Gestão Completa: Blocos se empilhando
function ManagementAnimation() {
  return (
    <div className="flex h-16 w-full items-end justify-center gap-1.5 pb-2">
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          animate={{ y: [20, 0], opacity: [0, 1] }}
          transition={{ 
            duration: 0.5, 
            delay: i * 0.15, 
            repeat: Infinity, 
            repeatDelay: 1.5, 
            repeatType: "reverse" 
          }}
          className={`w-6 rounded-t-md bg-[var(--brand-gradient)] ${
            i === 1 ? 'h-14' : i === 2 ? 'h-10' : i === 3 ? 'h-8' : 'h-5'
          }`}
        />
      ))}
    </div>
  )
}

// 4. Backup: Sincronização
function BackupAnimation() {
  return (
    <div className="flex h-16 w-full flex-col items-center justify-center gap-2">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      >
        <RefreshCw size={18} className="text-emerald-500" />
      </motion.div>
      <div className="h-1.5 w-3/4 overflow-hidden rounded-full bg-[var(--bg-soft)]">
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-full bg-emerald-500"
        />
      </div>
    </div>
  )
}

// 5. Segurança: Escudo e Cadeado
function SecurityAnimation() {
  return (
    <div className="flex h-full min-h-[80px] w-full items-center justify-center relative">
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute h-20 w-20 rounded-full bg-brand-pink blur-xl"
      />
      <ShieldCheck size={48} className="text-brand-pink absolute" strokeWidth={1} />
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      >
        <Lock size={16} className="text-[var(--text-primary)] relative z-10" />
      </motion.div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════
   GRID PRINCIPAL
   ══════════════════════════════════════════════════════════════ */
export default function Features() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect()
    mouseX.set(clientX - left)
    mouseY.set(clientY - top)
  }

  return (
    <section id="recursos" className="relative scroll-mt-24 px-4 py-32 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center mb-16"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Recursos
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-tight">
            Cada detalhe pensado para{' '}
            <span className="text-gradient">a sua operação.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[var(--text-secondary)] md:text-base">
            Não é só software. É a infraestrutura que mantém a sua loja funcionando.
          </p>
        </motion.div>

        {/* Grid Interativo */}
        <div
          onMouseMove={handleMouseMove}
          className="group/grid grid auto-rows-[minmax(180px,auto)] grid-cols-1 md:grid-cols-3 gap-4"
        >
          
          {/* 1. Offline-First (Menor: 1 col, 2 rows) */}
          <BentoCard className="md:col-span-1 md:row-span-2" mouseX={mouseX} mouseY={mouseY}>
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-pink to-brand-violet text-white shadow-md">
                  <WifiOff size={18} />
                </div>
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">Operação offline-first</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Sua loja não pode parar. O WYNX continua registrando vendas e sincroniza tudo quando a internet volta.
                </p>
              </div>
              <OfflineAnimation />
            </div>
          </BentoCard>

          {/* 2. Relatórios (Largo: 2 cols, 1 row) */}
          <BentoCard className="md:col-span-2 md:row-span-1" mouseX={mouseX} mouseY={mouseY}>
            <div className="flex flex-col h-full justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-brand-blue/20 text-brand-blue">
                    <BarChart3 size={18} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">Relatórios Mensais</h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)] max-w-sm">
                    Acompanhe a saúde do seu negócio com gráficos e tendências atualizadas.
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-1 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Ao vivo
                </div>
              </div>
              <ReportsAnimation />
            </div>
          </BentoCard>

          {/* 3. Gestão Completa (1 col, 1 row) */}
          <BentoCard className="md:col-span-1 md:row-span-1" mouseX={mouseX} mouseY={mouseY}>
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-brand-violet/20 text-brand-violet">
                  <Boxes size={18} />
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">Gestão completa</h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Produtos, fornecedores e estoque.
                </p>
              </div>
              <ManagementAnimation />
            </div>
          </BentoCard>

          {/* 4. Backup (1 col, 1 row) */}
          <BentoCard className="md:col-span-1 md:row-span-1" mouseX={mouseX} mouseY={mouseY}>
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/20 text-emerald-500">
                  <RefreshCw size={18} />
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">Backup automático</h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Cópias de segurança geradas na nuvem.
                </p>
              </div>
              <BackupAnimation />
            </div>
          </BentoCard>

          {/* 5. Leitura Rápida (1 col, 1 row) */}
          <BentoCard className="md:col-span-1 md:row-span-1" mouseX={mouseX} mouseY={mouseY}>
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-brand-cyan/20 text-brand-cyan">
                  <ScanBarcode size={18} />
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">Leitura Rápida</h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Registre produtos com um clique.
                </p>
              </div>
              <div className="relative flex h-14 w-full items-center justify-center overflow-hidden rounded-lg bg-[var(--bg-soft)]/40">
                <div className="flex h-8 w-3/4 items-center justify-between gap-0.5 rounded bg-white/50 px-1.5">
                  {[...Array(18)].map((_, i) => (
                    <div key={i} className="bg-[var(--text-primary)] h-5" style={{ width: i % 3 === 0 ? '2px' : '1px' }} />
                  ))}
                </div>
                <motion.div
                  animate={{ top: ['20%', '80%', '20%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 h-0.5 w-full bg-red-500 shadow-[0_0_8px_1px_rgba(239,68,68,0.8)]"
                />
              </div>
            </div>
          </BentoCard>

          {/* 6. Seus dados seguros (2 cols, 1 row) */}
          <BentoCard className="md:col-span-2 md:row-span-1" mouseX={mouseX} mouseY={mouseY}>
            <div className="flex flex-row items-center h-full justify-between gap-6 px-4">
              <div className="flex-1">
                <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-brand-pink/20 text-brand-pink">
                  <ShieldCheck size={18} />
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">Seus dados seguros</h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)] max-w-[200px]">
                  Criptografia de ponta a ponta para os dados do seu negócio.
                </p>
              </div>
              <div className="w-24 h-24 flex-shrink-0">
                <SecurityAnimation />
              </div>
            </div>
          </BentoCard>

        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   COMPONENTE BASE DO CARD COM HOLOFOTE
   ══════════════════════════════════════════════════════════════ */
function BentoCard({
  children,
  className,
  mouseX,
  mouseY,
}: {
  children: React.ReactNode
  className?: string
  mouseX: any
  mouseY: any
}) {
  const background = useMotionTemplate`
    radial-gradient(
      400px circle at ${mouseX}px ${mouseY}px,
      rgba(196, 181, 253, 0.15),
      transparent 80%
    )
  `

  return (
    <TiltCard className={`group/card ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 p-6 backdrop-blur-xl transition-colors duration-500 group-hover/card:border-brand-violet/50">
        
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover/grid:opacity-100"
          style={{ background }}
        />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />

        <div className="relative z-10 h-full">{children}</div>
      </div>
    </TiltCard>
  )
}