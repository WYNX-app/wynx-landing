import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Download, Play, WifiOff, Box, TrendingUp } from 'lucide-react'

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)

  // Parallax no scroll
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yScroll = useTransform(scrollYProgress, [0, 1], [0, 150])
  const opacityScroll = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  // Parallax no mouse (Efeito 3D)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 })
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 })

  const rotateX = useTransform(springY, [-0.5, 0.5], ['10deg', '-10deg'])
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-10deg', '10deg'])

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-[var(--bg-base)] px-4 pt-24 pb-12 lg:pt-0"
    >
      {/* ─── Background Ambiental Premium ─── */}
      <div className="absolute inset-0 -z-10 bg-noise">
        {/* Grid Técnico */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        
        {/* Aurora Luminous */}
        <motion.div 
          style={{ x: useTransform(springX, [-0.5, 0.5], [30, -30]), y: useTransform(springY, [-0.5, 0.5], [30, -30]) }}
          className="absolute -left-[10%] top-[-10%] h-[600px] w-[600px] rounded-full bg-brand-pink/30 blur-[150px]" 
        />
        <motion.div 
          style={{ x: useTransform(springX, [-0.5, 0.5], [-50, 50]), y: useTransform(springY, [-0.5, 0.5], [-30, 30]) }}
          className="absolute right-[-10%] top-[20%] h-[500px] w-[500px] rounded-full bg-brand-violet/30 blur-[130px]" 
        />
        <div className="absolute bottom-[-20%] left-[30%] h-[400px] w-[400px] rounded-full bg-brand-cyan/20 blur-[120px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-12">
        
        {/* ─── LADO ESQUERDO: Texto Editorial ─── */}
        <motion.div style={{ y: yScroll, opacity: opacityScroll }} className="relative z-10 lg:col-span-5 xl:col-span-6">
          
          {/* Badge flutuante */}
<motion.div
  initial={{ opacity: 0, x: -20 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
  className="inline-flex items-center gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/50 py-1.5 pr-4 pl-1.5 shadow-sm backdrop-blur-md"
>
  <img src="/logo.png" alt="WYNX" className="h-7 w-7 object-contain" />
  <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[var(--text-secondary)]">
    A plataforma de gestão
  </span>
</motion.div>

          {/* Headline Editorial */}
          <h1 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-[var(--text-primary)]">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="block"
            >
              O fim das planilhas.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="block text-[var(--text-muted)]"
            >
              O começo do <span className="text-[var(--text-primary)]">controle.</span>
            </motion.span>
          </h1>

          {/* Subtexto Direto */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-5 max-w-md text-base leading-relaxed text-[var(--text-secondary)] md:text-lg"
          >
            A WYNX organiza seu estoque, registra vendas e conecta sua operação. 
            Tudo em uma interface tão rápida que parece mágica.
          </motion.p>

          {/* CTAs Magnéticos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
          >
           <a
  href="#download"
  className="group relative flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-brand-pink via-brand-violet to-brand-cyan px-8 py-4 text-sm font-bold text-[#0A0514] shadow-glow-pink transition-transform hover:scale-105"
>
  <Download size={18} />
  Baixar o WYNX
  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
</a>
            <a
              href="#plataforma"
              className="group flex items-center gap-3 rounded-2xl px-6 py-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-soft)]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] transition-colors group-hover:border-brand-violet">
                <Play size={16} className="ml-1 text-brand-violet" />
              </span>
              Ver demonstração
            </a>
          </motion.div>

          {/* Features Rápidas (Social Proof) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-10 flex items-center gap-6 border-t border-[var(--border-subtle)] pt-6"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
              <WifiOff size={14} className="text-brand-pink" /> Funciona offline
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
              <Box size={14} className="text-brand-violet" /> Multi-plataforma
            </div>
          </motion.div>
        </motion.div>

        {/* ─── LADO DIREITO: Interface 3D Interativa ─── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ rotateX, rotateY, transformPerspective: 1200, transformStyle: 'preserve-3d' }}
          className="relative z-10 hidden lg:col-span-7 lg:block xl:col-span-6"
        >
          {/* Brilho atrás do vidro */}
          <div className="absolute inset-0 -z-10 translate-z-[-50px] rounded-[3rem] bg-gradient-to-tr from-brand-pink/20 via-brand-violet/20 to-brand-cyan/20 blur-3xl" />

          {/* O Painel de Vidro Principal */}
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/40 bg-white/40 p-2 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-black/40">
            {/* Barra de título */}
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                <div className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                <div className="h-3 w-3 rounded-full bg-[#28C840]" />
              </div>
              <div className="rounded-md bg-white/50 px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-[#0A0514] dark:bg-black/50 dark:text-white">
                WYNX — Dashboard
              </div>
              <div className="w-12" />
            </div>

            {/* Tela interna do App */}
            <div className="overflow-hidden rounded-[2rem] bg-[#FAFAFA] dark:bg-[#0A0A1F]">
              {/* Header do App */}
              <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-800">
                <div className="flex items-center gap-3">
<img src="/logo.png" alt="WYNX" className="h-8 w-8 object-contain" />
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white">Visão Geral</h3>
                    <p className="text-[10px] text-gray-500">Bem-vindo de volta, Heitor</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="rounded-lg bg-green-100 px-2 py-1 text-[10px] font-bold text-green-700">Sistema Online</div>
                </div>
              </div>

              {/* Widgets do App */}
              <div className="p-4 grid gap-3">
                {/* Linha 1: Cards de Métricas */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm dark:border-gray-800 dark:bg-[#16142E]">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">Vendas Hoje</p>
                    <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">R$ 4.820</p>
                    <div className="mt-1 flex items-center gap-1 text-[10px] font-medium text-green-500">
                      <TrendingUp size={12} /> +18% vs ontem
                    </div>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm dark:border-gray-800 dark:bg-[#16142E]">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">Estoque Baixo</p>
                    <p className="mt-1 text-xl font-bold text-orange-500">07 itens</p>
                    <div className="mt-1 flex items-center gap-1 text-[10px] font-medium text-orange-500">
                      Requer atenção
                    </div>
                  </div>
                </div>

                {/* Linha 2: Gráfico Grande */}
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-[#16142E]">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-gray-900 dark:text-white">Fluxo de Vendas</p>
                    <p className="text-[10px] text-gray-500">Últimos 7 dias</p>
                  </div>
                  <div className="mt-4 flex h-24 items-end gap-2">
                    {[40, 65, 52, 80, 58, 92, 70].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1, type: "spring" }}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-violet-400 to-pink-400 opacity-80"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── Elementos Flutuantes 3D (Depth) ─── */}
          
          {/* Card flutuante 1 */}
          <motion.div
            style={{ transform: 'translateZ(60px)' }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-12 top-32 flex items-center gap-3 rounded-2xl border border-white/50 bg-white/70 p-3 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#1A1838]/80"
          >
            <div className="grid h-8 w-8 place-items-center rounded-full bg-green-100 text-green-600">
              <TrendingUp size={16} />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-gray-500">Nova Venda</p>
              <p className="text-xs font-bold text-gray-900 dark:text-white">+ R$ 189,90</p>
            </div>
          </motion.div>

          {/* Card flutuante 2 */}
          <motion.div
            style={{ transform: 'translateZ(80px)' }}
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -right-8 bottom-24 flex items-center gap-3 rounded-2xl border border-white/50 bg-white/70 p-3 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#1A1838]/80"
          >
            <div className="grid h-8 w-8 place-items-center rounded-full bg-orange-100 text-orange-600">
              <Box size={16} />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-gray-500">Repor Estoque</p>
              <p className="text-xs font-bold text-gray-900 dark:text-white">Caneta Gel</p>
            </div>
          </motion.div>

        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 opacity-50 md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Explore</span>
        <div className="h-10 w-[1px] bg-gradient-to-b from-[var(--text-primary)] to-transparent" />
      </motion.div>
    </section>
  )
}