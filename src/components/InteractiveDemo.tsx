import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import {
  BarChart3, Package, ArrowLeftRight, AlertTriangle, FileText,
  Users, DollarSign, Plus, Search, Download, 
  ArrowUpRight, ArrowDownRight
} from 'lucide-react'
import DemoPaywall from './DemoPaywall'

type TabId = 'dashboard' | 'produtos' | 'movimentacoes' | 'alertas' | 'fornecedores' | 'financeiro'

const tabs: { id: TabId; label: string; icon: typeof BarChart3 }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'produtos', label: 'Produtos', icon: Package },
  { id: 'movimentacoes', label: 'Movimentações', icon: ArrowLeftRight },
  { id: 'alertas', label: 'Alertas', icon: AlertTriangle },
  { id: 'fornecedores', label: 'Fornecedores', icon: Users },
  { id: 'financeiro', label: 'Financeiro', icon: DollarSign },
]

export default function InteractiveDemo() {
  const [tab, setTab] = useState<TabId>('dashboard')
  const [paywallOpen, setPaywallOpen] = useState(false)
  const [blockedAction, setBlockedAction] = useState('')

  const triggerAction = (actionName: string) => {
    setBlockedAction(actionName)
    setPaywallOpen(true)
  }

  return (
    <section id="plataforma" className="relative scroll-mt-24 px-4 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Conheça a plataforma
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-tight">
            Uma interface, <span className="text-gradient">todo o controle.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[var(--text-secondary)] md:text-base">
            Navegue pelas áreas da WYNX e veja como cada informação aparece no
            lugar certo. As ações de escrita são exclusivas para assinantes.
          </p>
        </motion.div>

        {/* Abas Superiores (Mobile) / Sidebar (Desktop) */}
        <div className="mt-10 flex flex-col gap-6 md:flex-row">
          {/* Menu Lateral */}
          <div className="flex flex-row items-center gap-2 overflow-x-auto pb-2 md:flex-col md:items-stretch md:overflow-visible md:pb-0 md:w-56 flex-shrink-0">
            {tabs.map((t) => {
              const active = t.id === tab
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all whitespace-nowrap border border-transparent ${
  active
    ? 'bg-gradient-to-r from-brand-pink to-brand-violet text-[#0A0A1F] shadow-glow-violet border-white/20'
    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-soft)] hover:text-[var(--text-primary)]'
}`}
                >
                  <t.icon size={18} className={active ? 'text-[#0A0A1F]' : 'text-[var(--text-muted)]'} />
                  {t.label}
                </button>
              )
            })}
          </div>

          {/* Janela do Sistema */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex-1"
          >
            <div className="absolute -inset-1 -z-10 rounded-[2rem] bg-[var(--brand-gradient)] opacity-20 blur-2xl" />
            <div className="glass-crystal flex h-[600px] flex-col overflow-hidden rounded-3xl shadow-glass-lg">
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-6 py-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                    <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                    <span className="h-3 w-3 rounded-full bg-[#28C840]" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    WYNX · {tabs.find(t => t.id === tab)?.label}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden items-center gap-1 text-[10px] font-medium text-emerald-500 sm:flex">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Online
                  </span>
                  <button
                    onClick={() => triggerAction('Sair do sistema')}
                    className="grid h-8 w-8 place-items-center rounded-full bg-[var(--bg-soft)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <Download size={14} />
                  </button>
                </div>
              </div>

              {/* Conteúdo da Aba */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    {tab === 'dashboard' && <DashboardView onAction={triggerAction} />}
                    {tab === 'produtos' && <ProdutosView onAction={triggerAction} />}
                    {tab === 'movimentacoes' && <MovimentacoesView onAction={triggerAction} />}
                    {tab === 'alertas' && <AlertasView onAction={triggerAction} />}
                    {tab === 'fornecedores' && <FornecedoresView onAction={triggerAction} />}
                    {tab === 'financeiro' && <FinanceiroView onAction={triggerAction} />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          Dados ilustrativos · demonstração de interface
        </p>
      </div>

      <DemoPaywall
        isOpen={paywallOpen}
        onClose={() => setPaywallOpen(false)}
        actionName={blockedAction}
      />
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   TELAS DO SISTEMA (Views)
   ══════════════════════════════════════════════════════════════ */

function DashboardView({ onAction }: { onAction: (a: string) => void }) {
  const metrics = [
    { label: 'Vendas hoje', value: 'R$ 4.820', trend: '+18%', positive: true, icon: DollarSign },
    { label: 'Produtos ativos', value: '1.284', trend: '+12', positive: true, icon: Package },
    { label: 'Estoque baixo', value: '07', trend: 'atenção', positive: false, icon: AlertTriangle },
    { label: 'Movimentações', value: '342', trend: '+8%', positive: true, icon: ArrowLeftRight },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-2xl font-bold">Visão geral</h3>
        <button
          onClick={() => onAction('Exportar Relatório')}
          className="flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--bg-soft)]"
        >
          <FileText size={14} /> Exportar
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 p-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">{m.label}</p>
              <m.icon size={14} className="text-[var(--text-muted)]" />
            </div>
            <p className="mt-2 font-display text-xl font-bold">{m.value}</p>
            <p className={`mt-1 text-[10px] font-bold ${m.positive ? 'text-emerald-500' : 'text-amber-500'}`}>
              {m.trend}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="col-span-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold">Fluxo de vendas</p>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">Últimos 7 dias</span>
          </div>
          <div className="mt-6 flex h-40 items-end gap-2">
            {[40, 65, 52, 80, 58, 92, 70].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 rounded-t-lg bg-[var(--brand-gradient)] opacity-80 hover:opacity-100"
              />
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 p-5">
          <p className="text-sm font-bold">Top categorias</p>
          <div className="mt-4 space-y-3">
            {[
              { name: 'Papelaria', pct: 68 },
              { name: 'Boutique', pct: 45 },
              { name: 'Mercado', pct: 32 },
            ].map((c) => (
              <div key={c.name}>
                <div className="flex justify-between text-[11px]">
                  <span>{c.name}</span>
                  <span className="text-[var(--text-muted)]">{c.pct}%</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--bg-soft)]">
                  <div className="h-full rounded-full bg-[var(--brand-gradient)]" style={{ width: `${c.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProdutosView({ onAction }: { onAction: (a: string) => void }) {
  const items = [
    { name: 'Caderno A5 premium', sku: 'CAD-001', qty: 42, price: 'R$ 24,90', status: 'ok' },
    { name: 'Caneta gel preta', sku: 'CAN-014', qty: 8, price: 'R$ 6,50', status: 'low' },
    { name: 'Mochila urbana', sku: 'MOC-203', qty: 15, price: 'R$ 189,00', status: 'ok' },
    { name: 'Estojo escolar', sku: 'EST-088', qty: 3, price: 'R$ 34,90', status: 'critical' },
    { name: 'Agenda 2025', sku: 'AGR-125', qty: 27, price: 'R$ 49,90', status: 'ok' },
  ]

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h3 className="font-display text-2xl font-bold">Produtos</h3>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={14} />
            <input
              type="text"
              placeholder="Buscar..."
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] py-2 pl-9 pr-4 text-xs outline-none focus:border-brand-violet sm:w-48"
            />
          </div>
          <button
            onClick={() => onAction('Cadastrar novo produto')}
            className="flex items-center gap-1.5 rounded-xl bg-[var(--brand-gradient)] px-3 py-2 text-xs font-bold text-[#0A0A1F]"
          >
            <Plus size={14} /> Novo
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)]">
        <table className="w-full text-left text-xs">
          <thead className="bg-[var(--bg-soft)]/50 text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            <tr>
              <th className="px-4 py-3 font-semibold">Produto</th>
              <th className="px-4 py-3 font-semibold">SKU</th>
              <th className="px-4 py-3 font-semibold">Qtd.</th>
              <th className="px-4 py-3 text-right font-semibold">Preço</th>
              <th className="px-4 py-3 text-right font-semibold">Ações</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.sku} className="border-t border-[var(--border-subtle)] hover:bg-[var(--bg-soft)]/30">
                <td className="px-4 py-3 font-medium">{item.name}</td>
                <td className="px-4 py-3 font-mono text-[var(--text-muted)]">{item.sku}</td>
                <td className={`px-4 py-3 font-bold ${
                  item.status === 'critical' ? 'text-red-500' :
                  item.status === 'low' ? 'text-amber-500' : ''
                }`}>{item.qty}</td>
                <td className="px-4 py-3 text-right">{item.price}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => onAction(`Editar ${item.name}`)}
                    className="text-[10px] font-semibold text-brand-violet hover:underline"
                  >
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function MovimentacoesView({ onAction }: { onAction: (a: string) => void }) {
  const entries = [
    { time: '14:32', type: 'entrada', product: 'Caderno A5 premium', qty: '+24', doc: 'NF-e 1234' },
    { time: '13:18', type: 'saída', product: 'Caneta gel preta', qty: '−6', doc: 'Venda PDV' },
    { time: '12:05', type: 'entrada', product: 'Agenda 2025', qty: '+30', doc: 'NF-e 1233' },
    { time: '11:42', type: 'saída', product: 'Mochila urbana', qty: '−2', doc: 'Venda PDV' },
  ]

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-2xl font-bold">Movimentações</h3>
        <button
          onClick={() => onAction('Registrar nova entrada')}
          className="flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--bg-soft)]"
        >
          <Plus size={14} /> Registrar
        </button>
      </div>

      <div className="space-y-2">
        {entries.map((e, i) => (
          <div key={i} className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 p-4">
            <span className="font-mono text-[10px] text-[var(--text-muted)] w-10">{e.time}</span>
            <span className={`rounded-md px-2 py-0.5 text-[9px] font-bold uppercase ${
              e.type === 'entrada' ? 'bg-emerald-500/15 text-emerald-500' : 'bg-amber-500/15 text-amber-500'
            }`}>{e.type}</span>
            <div className="flex-1">
              <p className="text-xs font-medium">{e.product}</p>
              <p className="text-[10px] text-[var(--text-muted)]">{e.doc}</p>
            </div>
            <span className={`font-mono text-sm font-bold ${
              e.type === 'entrada' ? 'text-emerald-500' : 'text-amber-500'
            }`}>{e.qty}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function AlertasView({ onAction }: { onAction: (a: string) => void }) {
  const alerts = [
    { level: 'Crítico', product: 'Estojo escolar', qty: 3, min: 10 },
    { level: 'Atenção', product: 'Caneta gel preta', qty: 8, min: 15 },
  ]

  return (
    <div className="space-y-5">
      <h3 className="font-display text-2xl font-bold">Alertas de estoque</h3>
      <div className="space-y-3">
        {alerts.map((a) => (
          <div key={a.product} className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 p-4">
            <div className={`grid h-10 w-10 place-items-center rounded-xl ${
              a.level === 'Crítico' ? 'bg-red-500/15 text-red-500' : 'bg-amber-500/15 text-amber-500'
            }`}>
              <AlertTriangle size={18} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold">{a.product}</p>
                <span className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                  a.level === 'Crítico' ? 'bg-red-500/15 text-red-500' : 'bg-amber-500/15 text-amber-500'
                }`}>{a.level}</span>
              </div>
              <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                Estoque atual: <strong>{a.qty}</strong> · Mínimo: {a.min}
              </p>
            </div>
            <button
              onClick={() => onAction(`Repor estoque de ${a.product}`)}
              className="rounded-lg bg-[var(--text-primary)] px-3 py-1.5 text-[10px] font-semibold text-[var(--bg-surface)]"
            >
              Repor
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function FornecedoresView({ onAction }: { onAction: (a: string) => void }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-2xl font-bold">Fornecedores</h3>
        <button
          onClick={() => onAction('Cadastrar fornecedor')}
          className="flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold hover:bg-[var(--bg-soft)]"
        >
          <Plus size={14} /> Novo
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {['Papelaria Central', 'Distribuidora Sul', 'Têxtil Brasil'].map((f, i) => (
          <div key={i} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 p-4">
            <p className="text-sm font-bold">{f}</p>
            <p className="text-[10px] text-[var(--text-muted)]">CNPJ: 12.345.678/0001-90</p>
            <div className="mt-2 flex items-center gap-2 text-[10px] text-brand-violet font-semibold">
              <span>4 produtos</span> · <span>Última compra: 12/05</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function FinanceiroView({ onAction }: { onAction: (a: string) => void }) {
  return (
    <div className="space-y-5">
      <h3 className="font-display text-2xl font-bold">Financeiro</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 p-5">
          <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Receita (mês)</p>
          <p className="mt-2 font-display text-2xl font-bold text-emerald-500">R$ 42.350</p>
          <div className="mt-1 flex items-center gap-1 text-[10px] text-emerald-500">
            <ArrowUpRight size={12} /> +12% vs. anterior
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 p-5">
          <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Despesas (mês)</p>
          <p className="mt-2 font-display text-2xl font-bold text-red-500">R$ 18.200</p>
          <div className="mt-1 flex items-center gap-1 text-[10px] text-red-500">
            <ArrowDownRight size={12} /> -3% vs. anterior
          </div>
        </div>
      </div>
      <button
        onClick={() => onAction('Exportar balanço financeiro')}
        className="w-full rounded-xl border border-[var(--border-strong)] py-3 text-xs font-semibold hover:bg-[var(--bg-soft)]"
      >
        Exportar relatório completo
      </button>
    </div>
  )
}