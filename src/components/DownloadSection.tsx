import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useState, useRef, type MouseEvent } from 'react'
import { Monitor, Smartphone, Globe, Download, ExternalLink, HardDrive, Cpu, ShieldCheck, CheckCircle2 } from 'lucide-react'

type Platform = 'windows' | 'android' | 'web'

export default function DownloadSection() {
  const [active, setActive] = useState<Platform>('windows')
  const containerRef = useRef<HTMLDivElement>(null)

  // Parallax 3D do mouse para a área do dispositivo
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 })
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 })
  const rotateX = useTransform(springY, [-0.5, 0.5], ['15deg', '-15deg'])
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-15deg', '15deg'])

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const platforms = {
    windows: {
      label: 'Windows',
      icon: Monitor,
      action: 'Baixar Instalador',
      href: '/downloads/wynx-windows.exe',
      isExternal: false,
      size: '84.2 MB',
      version: 'v1.2.0',
      requirements: 'Windows 10 ou superior (64-bit)',
      color: 'from-blue-500 to-brand-violet',
      glow: 'bg-brand-violet/30',
    },
    android: {
      label: 'Android',
      icon: Smartphone,
      action: 'Baixar APK',
      href: '/downloads/wynx-android.apk',
      isExternal: false,
      size: '32.5 MB',
      version: 'v1.2.0',
      requirements: 'Android 8.0 ou superior',
      color: 'from-emerald-400 to-brand-cyan',
      glow: 'bg-brand-cyan/30',
    },
    web: {
      label: 'Web',
      icon: Globe,
      action: 'Acessar Plataforma',
      href: 'https://wynx-pi.vercel.app/',
      isExternal: true,
      size: 'Acesso Direto',
      version: 'Cloud',
      requirements: 'Qualquer navegador moderno',
      color: 'from-brand-pink to-brand-violet',
      glow: 'bg-brand-pink/30',
    },
  }

  const current = platforms[active]

  return (
    <section id="download" className="relative scroll-mt-24 overflow-hidden bg-[var(--bg-base)] py-32">
      
      {/* ─── Fundo Ambiental ─── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className={`absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full ${current.glow} blur-[150px] transition-colors duration-1000`} />
      </div>

      <div className="mx-auto max-w-7xl px-4 relative z-10">
        
        {/* Cabeçalho */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-violet"
          >
            Centro de Instalação
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-[var(--text-primary)]"
          >
            Pronto para <span className="text-gradient">ligar a máquina?</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ─── Lado Esquerdo: Controles e Informações ─── */}
          <div className="lg:col-span-5 flex flex-col gap-6 order-2 lg:order-1">
            
            {/* Seletor de Plataforma */}
            <div className="flex flex-col gap-3">
              {(Object.keys(platforms) as Platform[]).map((key) => {
                const p = platforms[key]
                const isActive = active === key
                return (
                  <button
                    key={key}
                    onClick={() => setActive(key)}
                    className={`group relative flex items-center justify-between overflow-hidden rounded-2xl border p-4 text-left transition-all duration-500 ${
                      isActive
                        ? 'border-brand-violet/50 bg-[var(--bg-surface)] shadow-[0_0_30px_-5px_rgba(196,181,253,0.3)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/30 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]/60'
                    }`}
                  >
                    {isActive && <div className="absolute inset-0 bg-gradient-to-r from-brand-violet/10 to-transparent opacity-50" />}
                    <div className="relative flex items-center gap-4 z-10">
                      <div className={`grid h-12 w-12 place-items-center rounded-xl transition-all duration-500 ${
                        isActive ? `bg-gradient-to-br ${p.color} text-white shadow-lg` : 'bg-[var(--bg-soft)] text-[var(--text-muted)]'
                      }`}>
                        <p.icon size={22} />
                      </div>
                      <div>
                        <p className={`font-display text-lg font-bold ${isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>
                          WYNX para {p.label}
                        </p>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5 flex items-center gap-2">
                          <span className="font-mono bg-[var(--bg-soft)] px-1.5 py-0.5 rounded text-[10px]">{p.version}</span>
                          {p.size}
                        </p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Detalhes técnicos */}
            <motion.div 
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/30 p-5 space-y-4"
            >
              <h4 className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Requisitos do Sistema</h4>
              
              <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                <Cpu size={16} className="text-brand-violet" />
                <span>{current.requirements}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                <HardDrive size={16} className="text-brand-violet" />
                <span>{current.size === 'Acesso Direto' ? 'Não requer instalação' : `Espaço em disco: ${current.size}`}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                <ShieldCheck size={16} className="text-emerald-500" />
                <span>Assinatura digital verificada</span>
              </div>
            </motion.div>
          </div>

          {/* ─── Lado Direito: O Showcase Imersivo ─── */}
          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { mouseX.set(0); mouseY.set(0) }}
            className="lg:col-span-7 order-1 lg:order-2 perspective-[1200px]"
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative flex min-h-[400px] md:min-h-[500px] w-full items-center justify-center"
            >
              {/* Base Holográfica */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[300px] md:w-[400px] h-[60px]">
                <div className={`absolute inset-0 rounded-[100%] ${current.glow} blur-2xl`} />
                {/* Anéis da base */}
                <motion.div 
                  animate={{ rotateZ: 360 }} 
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-[100%] border border-brand-violet/30 opacity-50"
                />
                <motion.div 
                  animate={{ rotateZ: -360 }} 
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-4 rounded-[100%] border border-brand-cyan/30 opacity-50"
                />
                <div className="absolute inset-8 rounded-[100%] border border-white/10 bg-[var(--bg-surface)]/20 backdrop-blur-md" />
              </div>

              {/* Partículas de Dados */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [100, -200],
                    opacity: [0, 1, 0],
                    scale: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "easeIn"
                  }}
                  className="absolute bottom-1/3 left-1/2 h-1 w-1 rounded-full bg-white shadow-[0_0_10px_#fff]"
                />
              ))}

              {/* ── VISUAL: DISPOSITIVOS ── */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 0.8, y: 50, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.8, y: -50, filter: "blur(10px)" }}
                  transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
                  style={{ transform: "translateZ(50px)" }}
                  className="relative z-10 w-full flex justify-center"
                >
                  {/* WINDOWS MONITOR */}
                  {active === 'windows' && (
                    <div className="relative w-[320px] md:w-[420px]">
                      {/* Tela */}
                      <div className="aspect-[16/10] w-full rounded-2xl border-[10px] border-[#1A1A1A] bg-[#0A0514] shadow-2xl overflow-hidden relative">
                         {/* Reflexo do vidro */}
                         <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/20 pointer-events-none z-20" />
                         {/* Interface interna */}
                         <div className="p-4 flex flex-col h-full bg-[#0A0514]">
                            <div className="flex gap-1.5 mb-4 z-10 relative">
                              <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
                              <div className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                              <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
                            </div>
                            <div className="flex-1 rounded-lg border border-white/10 bg-white/5 flex flex-col items-center justify-center gap-3 relative overflow-hidden">
                               <div className="absolute inset-0 bg-grid-pattern opacity-20" />
                               <Monitor size={56} className="text-brand-violet z-10" />
                               <p className="text-white font-bold z-10">WYNX Desktop</p>
                               <a href={current.href} download className="z-10 mt-2 rounded-full bg-brand-violet px-4 py-1.5 text-xs font-bold text-white shadow-lg hover:bg-brand-pink transition-colors">Instalar agora</a>
                            </div>
                         </div>
                      </div>
                      {/* Base do Monitor */}
                      <div className="mx-auto h-10 w-20 bg-gradient-to-b from-[#2a2a2a] to-[#111] rounded-b-xl" />
                      <div className="mx-auto h-2 w-48 bg-[#111] rounded-full shadow-[0_15px_30px_rgba(0,0,0,0.8)]" />
                    </div>
                  )}

                  {/* ANDROID PHONE */}
                  {active === 'android' && (
                    <div className="relative w-[200px] md:w-[240px]">
                      {/* Corpo do Celular */}
                      <div className="aspect-[9/19] w-full rounded-[2.5rem] border-[8px] border-[#1A1A1A] bg-[#0A0514] shadow-2xl overflow-hidden relative">
                        {/* Botões laterais */}
                        <div className="absolute -right-[10px] top-20 h-8 w-[3px] bg-[#333] rounded-r" />
                        <div className="absolute -right-[10px] top-32 h-12 w-[3px] bg-[#333] rounded-r" />
                        {/* Notch */}
                        <div className="absolute top-3 left-1/2 -translate-x-1/2 h-5 w-20 rounded-full bg-[#1A1A1A] z-20" />
                        {/* Tela */}
                        <div className="absolute inset-0 bg-[#0A0514] flex flex-col items-center justify-center p-4">
                          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
                          <Smartphone size={56} className="text-brand-cyan z-10 mb-3" />
                          <p className="text-white font-bold z-10">WYNX Mobile</p>
                          <p className="text-white/50 text-[10px] z-10">Leitor de código de barras</p>
                          <a href={current.href} download className="z-10 mt-4 rounded-full bg-brand-cyan px-4 py-1.5 text-xs font-bold text-[#0A0514] shadow-lg hover:bg-brand-pink transition-colors">Instalar APK</a>
                        </div>
                         {/* Reflexo */}
                         <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/20 pointer-events-none z-20" />
                      </div>
                    </div>
                  )}

                  {/* WEB BROWSER */}
                  {active === 'web' && (
                    <div className="relative w-[320px] md:w-[450px]">
                       <div className="aspect-[16/10] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden relative">
                          {/* Barra do Navegador */}
                          <div className="h-10 border-b border-[var(--border-subtle)] bg-[var(--bg-soft)] flex items-center px-4 gap-2">
                             <div className="flex gap-1.5">
                                <div className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                                <div className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                                <div className="h-3 w-3 rounded-full bg-[#28C840]" />
                             </div>
                             <div className="mx-auto flex h-6 w-2/3 items-center justify-center rounded-md bg-[var(--bg-base)] text-[9px] text-[var(--text-muted)] font-mono border border-[var(--border-subtle)]">
                               https://wynx-pi.vercel.app/
                             </div>
                          </div>
                          {/* Conteúdo Web */}
                          <div className="flex flex-col items-center justify-center h-[calc(100%-40px)] bg-[var(--bg-base)] relative">
                             <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                             <Globe size={56} className="text-brand-pink z-10 mb-3" />
                             <p className="text-[var(--text-primary)] font-bold z-10">WYNX Web App</p>
                             <a href={current.href} target="_blank" rel="noopener noreferrer" className="z-10 mt-4 flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-1.5 text-xs font-bold text-[var(--bg-base)] shadow-lg hover:bg-brand-pink hover:text-white transition-colors">
                               Acessar <ExternalLink size={12} />
                             </a>
                          </div>
                       </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

            </motion.div>

            {/* ─── O GRANDE CTA (MAGNÉTICO) ─── */}
            <div className="mt-12 flex justify-center w-full relative z-20">
              <motion.a
                href={current.href}
                target={current.isExternal ? "_blank" : undefined}
                rel={current.isExternal ? "noopener noreferrer" : undefined}
                download={!current.isExternal}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`group relative flex items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r ${current.color} px-10 py-4 text-sm font-bold text-white shadow-[0_10px_40px_-10px_rgba(196,181,253,0.8)] transition-all duration-300`}
              >
                {/* Brilho interno passando */}
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
                
                {current.isExternal ? <Globe size={20} /> : <Download size={20} />}
                {current.action}
                <CheckCircle2 size={16} className="ml-2 opacity-50" />
              </motion.a>
            </div>
            <p className="text-center text-[10px] text-[var(--text-muted)] mt-3 font-mono">
              Versão {current.version} · Lançamento oficial
            </p>

          </div>
        </div>
      </div>
    </section>
  )
}