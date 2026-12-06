import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Box, ScanBarcode, Network, BrainCircuit, LayoutGrid, ArrowUpRight } from 'lucide-react'

export default function ScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null)

  // Controla o progresso da linha vertical neon
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  })

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="experiencia" ref={containerRef} className="relative bg-[var(--bg-base)] py-32 overflow-hidden">
      
      {/* Background Noturno Premium */}
      <div className="absolute inset-0 bg-noise pointer-events-none opacity-50" />
      <div className="absolute left-0 top-0 h-[500px] w-[500px] bg-brand-violet/10 blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-[500px] w-[500px] bg-brand-cyan/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Cabeçalho da Seção */}
        <div className="mx-auto max-w-3xl text-center mb-24 relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand-violet"
          >
            A Jornada WYNX
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-[var(--text-primary)]"
          >
            Do físico ao inteligente, <br />
            <span className="text-gradient">sem atrito.</span>
          </motion.h2>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          
          {/* ─── Lado Esquerdo: Textos Fixos (Sticky) ─── */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="sticky top-32 space-y-32 pb-32">
              <StoryText
                num="01"
                tag="O Físico"
                title="Tudo começa no produto."
                desc="Cada caixa, etiqueta e código de barras representa uma informação. Na WYNX, o movimento físico vira dado no milissegundo em que você escaneia."
                icon={ScanBarcode}
              />
              <StoryText
                num="02"
                tag="O Organizado"
                title="O caos vira estrutura."
                desc="Produtos se agrupam, o estoque se organiza e os números começam a fazer sentido. O que era uma bagunça invisível se torna um mapa claro."
                icon={LayoutGrid}
              />
              <StoryText
                num="03"
                tag="O Inteligente"
                title="A estrutura vira decisão."
                desc="Você deixa de apagar incêndio. Relatórios, tendências e alertas se conectam para te dizer exatamente o que fazer a seguir."
                icon={BrainCircuit}
              />
            </div>
          </div>

          {/* ─── Lado Direito: Visuais Animados (Scroll) ─── */}
          <div className="lg:col-span-7 relative">
            
            {/* Linha Neon Vertical (Desktop) */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-[var(--border-subtle)] hidden lg:block" />
            <motion.div 
              style={{ height: lineHeight }} 
              className="absolute left-[-1px] top-0 w-[3px] bg-gradient-to-b from-brand-pink via-brand-violet to-brand-cyan hidden lg:block rounded-full shadow-[0_0_15px_#C4B5FD]" 
            />

            <div className="space-y-32 lg:pl-16">
              
              {/* VISUAL 01: Caixa 3D e Scanner */}
              <div className="relative">
                <div className="lg:hidden mb-8">
                  <StoryText num="01" tag="O Físico" title="Tudo começa no produto." desc="Cada caixa, etiqueta e código de barras representa uma informação." icon={ScanBarcode} />
                </div>
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="glass-crystal relative aspect-video rounded-3xl overflow-hidden flex items-center justify-center bg-[var(--bg-surface)]/40"
                >
                  {/* Efeito de Grid */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-30" />
                  
                  {/* Caixa 3D Falsa */}
                  <motion.div
                    animate={{ 
                      rotateY: [0, 10, -10, 0],
                      rotateX: [0, -5, 5, 0],
                      y: [0, -10, 0]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="relative z-10 grid h-32 w-32 place-items-center rounded-2xl border border-brand-pink/30 bg-[var(--bg-soft)] shadow-2xl"
                  >
                    <Box size={48} className="text-brand-pink" />
                    {/* Laser Scanner */}
                    <motion.div
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 h-1 w-full bg-brand-cyan shadow-[0_0_20px_#67E8F9]"
                    />
                    {/* Etiqueta de Dados */}
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      className="absolute -right-12 top-4 rounded bg-[var(--bg-surface)] px-2 py-1 text-[10px] font-mono text-brand-cyan border border-brand-cyan/30 shadow-lg"
                    >
                      SKU: 8492
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>

              {/* VISUAL 02: Organização de Dados */}
              <div className="relative">
                <div className="lg:hidden mb-8">
                  <StoryText num="02" tag="O Organizado" title="O caos vira estrutura." desc="Produtos se agrupam e o estoque se organiza em um mapa claro." icon={LayoutGrid} />
                </div>
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="glass-crystal relative aspect-video rounded-3xl overflow-hidden flex items-center justify-center p-8 bg-[var(--bg-surface)]/40"
                >
                  {/* Grid de Itens */}
                  <div className="grid grid-cols-4 gap-3 w-full">
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.5, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05, duration: 0.5 }}
                        className={`aspect-square rounded-lg border border-[var(--border-strong)] flex items-center justify-center ${
                          i % 3 === 0 ? 'bg-brand-violet/20 border-brand-violet/50' : 'bg-[var(--bg-soft)]'
                        }`}
                      >
                         {i % 4 === 0 && <Network size={14} className="text-brand-violet" />}
                      </motion.div>
                    ))}
                  </div>
                  
                  {/* Linhas Conectando (Simulação) */}
                  <svg className="absolute inset-0 h-full w-full pointer-events-none opacity-30">
                     <motion.path 
                        d="M 150 150 Q 250 50 350 150 T 550 200"
                        fill="none" stroke="#C4B5FD" strokeWidth="2"
                        initial={{ pathLength: 0 } as any}
                        whileInView={{ pathLength: 1 } as any}
                        transition={{ duration: 2, delay: 0.5 }}
                     />
                  </svg>
                </motion.div>
              </div>

              {/* VISUAL 03: Gráfico Inteligente */}
              <div className="relative">
                 <div className="lg:hidden mb-8">
                  <StoryText num="03" tag="O Inteligente" title="A estrutura vira decisão." desc="Relatórios e alertas se conectam para te dizer o que fazer." icon={BrainCircuit} />
                </div>
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="glass-crystal relative aspect-video rounded-3xl overflow-hidden flex items-center justify-center bg-[var(--bg-surface)]/40"
                >
                  <div className="w-full h-full p-8 flex flex-col justify-end">
                    {/* Barras do Gráfico */}
                    <div className="flex items-end justify-between gap-2 h-full">
                       {[30, 50, 40, 70, 60, 90, 85, 100].map((h, i) => (
                         <motion.div
                           key={i}
                           initial={{ height: 0 }}
                           whileInView={{ height: `${h}%` }}
                           viewport={{ once: true }}
                           transition={{ duration: 0.8, delay: i * 0.1, type: "spring" }}
                           className="w-full rounded-t-md bg-gradient-to-t from-brand-blue to-brand-cyan relative group"
                         >
                           {i === 7 && (
                             <div className="absolute -top-10 left-1/2 -translate-x-1/2 rounded bg-[var(--text-primary)] px-2 py-1 text-[10px] font-bold text-[var(--bg-base)] shadow-lg">
                               + 24%
                             </div>
                           )}
                         </motion.div>
                       ))}
                    </div>
                  </div>
                  {/* Alert flutuante */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute right-6 top-6 rounded-xl border border-brand-cyan/30 bg-[var(--bg-surface)]/80 p-3 shadow-xl backdrop-blur-md flex items-center gap-2"
                  >
                    <ArrowUpRight className="text-brand-cyan" size={16} />
                    <div>
                      <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase">Previsão</p>
                      <p className="text-xs font-bold text-[var(--text-primary)]">Aumentar estoque</p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Componente auxiliar para o texto
function StoryText({ num, tag, title, desc, icon: Icon }: { num: string, tag: string, title: string, desc: string, icon: any }) {
  return (
    <div className="relative">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-sm font-bold text-brand-violet">{num}</span>
        <div className="h-px w-8 bg-brand-violet" />
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">{tag}</span>
      </div>
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--bg-soft)] text-brand-violet mb-4">
         <Icon size={20} />
      </div>
      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] md:text-3xl">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">{desc}</p>
    </div>
  )
}