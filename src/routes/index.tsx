import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import {
  Check,
  ArrowUpRight,
  MessageCircle,
  Award,
  Target,
  Briefcase,
  ClipboardCheck,
  Settings2,
  Rocket,
  LineChart,
  Brain,
  HeartPulse,
  Activity,
  Users,
} from "lucide-react";
import renan from "@/assets/renan.jpg";
import { DiagnosticModal } from "@/components/DiagnosticModal";
import { CLOSER_OFFER, PLANS, type Plan } from "@/lib/offerings";

const TITLE = "Estratégia Ads Marketing | Tráfego Pago e Inteligência Comercial";
const DESCRIPTION =
  "Gestão estratégica de Meta e Google Ads, autoridade digital e inteligência comercial para clínicas, consultórios, estúdios e empresas de serviços.";
const OG_IMAGE = "https://renan-daniel-marketing.lovable.app/og-image.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
  }),
  component: Index,
});

const ctaStyle = { background: "var(--gradient-cta)", boxShadow: "var(--shadow-glow)" };

const PROOF = [
  "+R$ 5 Milhões gerenciados em mídia",
  "Crescimento de até 4x em autoridade e seguidores (perfis de 30k a 50k+)",
  "9 anos de experiência comercial",
  "Especialista em Saúde, Bem-Estar e Serviços",
];

const PILLARS = [
  {
    icon: Target,
    label: "PILAR 01",
    title: "Gestão de Tráfego Pago, Aquisição & Autoridade",
    subtitle: "Atraímos o cliente certo e construímos posicionamento sólido.",
    items: [
      "Gestão artesanal e estruturada de Google Ads (Rede de Pesquisa e Local) e Meta Ads, com foco em controle manual de verba e público, sem depender apenas de automações genéricas.",
      "Direcionamento estratégico de conteúdo e redes sociais para construção de autoridade e engajamento.",
      "Criação e otimização de Landing Pages de alta conversão.",
    ],
  },
  {
    icon: Briefcase,
    label: "PILAR 02 · SERVIÇO DEDICADO",
    title: "Operação de Closer & Inteligência Comercial",
    subtitle: "De nada adianta gerar leads se o seu comercial não converte.",
    items: [
      "Implementação de scripts de abordagem e quebra de objeções no WhatsApp.",
      "Estruturação de funil de atendimento e CRM.",
      "Operação de Closer dedicado: atuação comercial terceirizada para conduzir o atendimento e fechar vendas de alto ticket, com metodologia validada em clínicas médicas e de estética.",
    ],
  },
];

const CASES = [
  {
    icon: Brain,
    segment: "Psiquiatria & Saúde Mental",
    challenge: "Leads desqualificados e restrições de políticas de anúncios.",
    solution: "Funil de intenção no Google Ads + Landing Page educativa.",
    result: "Aumento expressivo na taxa de comparecimento e consultas particulares.",
  },
  {
    icon: HeartPulse,
    segment: "Psicologia & Terapias",
    challenge: "Instabilidade na agenda semanal.",
    solution: "Campanhas locais segmentadas e script de triagem no WhatsApp.",
    result: "Agenda preenchida com previsibilidade e redução no custo por paciente agendado.",
  },
  {
    icon: Activity,
    segment: "Estúdio de Pilates & Bem-Estar",
    challenge: "Baixa conversão de aulas experimentais e dependência de indicações.",
    solution: "Campanhas locais de raio curto (Meta/Google Ads) + funil de agendamento e follow-up no WhatsApp.",
    result: "Fluxo constante de aulas experimentais e aumento na retenção de alunos em planos recorrentes.",
  },
  {
    icon: Users,
    segment: "Autoridade & Gestão Estratégica de Redes Sociais",
    challenge: "Perfis profissionais estagnados e com baixo engajamento.",
    solution: "Posicionamento editorial, distribuição estratégica e gestão orientada à autoridade.",
    result: "Aumento de 4x no número de seguidores e engajamento qualificado, escalando contas para 30 mil, 40 mil e 50 mil+ seguidores.",
  },
];

const STEPS = [
  { icon: ClipboardCheck, title: "Diagnóstico & Plano de Ação", desc: "Análise do funil atual, gargalos e metas." },
  { icon: Settings2, title: "Setup & Inteligência Comercial", desc: "Configuração de contas, páginas, tags e scripts." },
  { icon: Rocket, title: "Ativação & Captação", desc: "Entrada das campanhas no ar com controle rigoroso de verba." },
  { icon: LineChart, title: "Otimização & Escala", desc: "Análise semanal de métricas reais: custo por agendamento e ROI." },
];

function Header({ onCta }: { onCta: () => void }) {
  return (
    <header className="sticky top-12 z-40 mx-auto w-[min(1200px,calc(100%-2rem))]">
      <div className="flex items-center justify-between rounded-full border border-border/70 bg-white/80 px-5 py-3 shadow-[var(--shadow-soft)] backdrop-blur-xl">
        <Link to="/" className="font-semibold text-ink">
          Estratégia<span className="text-primary"> Ads</span> Marketing
        </Link>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          <a href="#servicos" className="transition-colors hover:text-ink">Serviços</a>
          <a href="#sobre" className="transition-colors hover:text-ink">Sobre</a>
          <a href="#planos" className="transition-colors hover:text-ink">Planos</a>
          <a href="#processo" className="transition-colors hover:text-ink">Processo</a>
        </nav>
        <button
          type="button"
          onClick={onCta}
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03]"
          style={{ background: "var(--gradient-cta)" }}
        >
          Diagnóstico <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </header>
  );
}

function Index() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <main className="min-h-screen">
      <div className="sticky top-0 z-50 bg-ink py-2.5 text-center text-xs font-medium text-white/90">
        Tráfego pago não basta — <span className="font-semibold text-white">funil de vendas + comercial alinhado = conversão real.</span>
      </div>

      <Header onCta={openModal} />

      {/* HERO */}
      <section className="px-6 pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/70 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-muted-foreground backdrop-blur">
            <span className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.7_0.2_25)]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.82_0.15_85)]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.62_0.18_250)]" />
            </span>
            TRÁFEGO · AUTORIDADE · VENDAS
          </div>

          <h1 className="mt-8 max-w-5xl font-serif text-5xl leading-[1.04] text-ink md:text-7xl">
            Transforme investimento em mídia paga em{" "}
            <span className="italic text-primary">previsibilidade de caixa</span> e{" "}
            <span className="italic text-[oklch(0.7_0.2_25)]">vendas reais</span>.
          </h1>

          <div className="mt-10 grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Gestão estratégica de tráfego (Meta e Google Ads), posicionamento digital e inteligência comercial para escalar clínicas, consultórios, estúdios e empresas de serviços — <strong className="text-ink">sem desperdício de verba com leads desqualificados.</strong>
            </p>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
                style={ctaStyle}
              >
                Solicitar Diagnóstico Estratégico <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-14 grid gap-3 rounded-3xl border border-border/70 bg-white/65 p-4 backdrop-blur sm:grid-cols-2 lg:grid-cols-4" style={{ boxShadow: "var(--shadow-soft)" }}>
            {PROOF.map((item) => (
              <div key={item} className="flex items-start gap-2.5 rounded-2xl px-3 py-2 text-sm leading-snug text-ink/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={3} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="scroll-mt-32 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-primary">SERVIÇOS</p>
            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-ink md:text-6xl">
              Dois pilares para gerar demanda e <span className="italic text-primary">converter</span>.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
              Contrate de forma independente ou combine os dois pilares para unir aquisição, autoridade e fechamento.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {PILLARS.map(({ icon: Icon, label, title, subtitle, items }) => (
              <article
                key={title}
                className="group flex flex-col rounded-3xl border border-border/70 bg-white/75 p-8 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:bg-white md:p-10"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-primary">{label}</span>
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-border/70 bg-white transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5 text-primary" />
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-3xl leading-tight text-ink">{title}</h3>
                <p className="mt-3 font-medium text-[oklch(0.7_0.2_25)]">{subtitle}</p>
                <ul className="mt-7 flex-1 space-y-4">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={3} />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={openModal}
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
                  style={ctaStyle}
                >
                  Solicitar Diagnóstico Estratégico <ArrowUpRight className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE / AUTORIDADE */}
      <section id="sobre" className="scroll-mt-32 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center gap-14 md:flex-row md:items-center">
            <div className="flex flex-shrink-0 flex-col items-center">
              <div className="relative">
                <div className="absolute -inset-4 rounded-[2rem] opacity-60 blur-2xl" style={{ background: "linear-gradient(135deg, oklch(0.7 0.2 25 / 0.5), oklch(0.62 0.18 250 / 0.5))" }} />
                <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-white" style={{ boxShadow: "var(--shadow-card)" }}>
                  <img src={renan} alt="Renan Daniel" className="h-[420px] w-[280px] object-cover" />
                </div>
              </div>
              <p className="mt-6 text-center font-serif text-3xl text-ink">Renan Daniel</p>
            </div>

            <div className="flex-1">
              <p className="text-xs font-semibold tracking-[0.25em] text-primary">SOBRE</p>
              <h2 className="mt-5 font-serif text-4xl leading-tight text-ink md:text-5xl">
                Por que unir Marketing, <span className="italic text-primary">Autoridade</span> e Vendas?
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                Porque crescimento previsível exige mais do que anúncios no ar. Minha trajetória une a construção de autoridade digital, a análise de dados de mídia paga e a prática real de fechamento comercial como Closer. Assim, cada etapa — da atração ao atendimento — trabalha para transformar atenção em agendamentos e vendas.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  "Graduação em Marketing",
                  "Pós-graduação em Social Media — PUC",
                  "MBA em Gestão Estratégica de Negócios — USP",
                  "Certificado Google e Meta Ads",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={3} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-24 text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-primary">PROVA SOCIAL</p>
            <h3 className="mt-5 font-serif text-4xl text-ink md:text-5xl">
              Cenários e <span className="italic text-[oklch(0.7_0.2_25)]">Resultados Reais</span>
            </h3>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {CASES.map(({ icon: Icon, segment, challenge, solution, result }) => (
              <article key={segment} className="rounded-3xl border border-border/70 bg-white/75 p-7 backdrop-blur" style={{ boxShadow: "var(--shadow-soft)" }}>
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border/70 bg-white">
                    <Icon className="h-5 w-5 text-primary" />
                  </span>
                  <h4 className="font-serif text-2xl leading-tight text-ink">{segment}</h4>
                </div>
                <dl className="mt-6 space-y-4 text-sm leading-relaxed">
                  <div><dt className="text-[10px] font-semibold tracking-[0.18em] text-muted-foreground">DESAFIO</dt><dd className="mt-1 text-ink/80">{challenge}</dd></div>
                  <div><dt className="text-[10px] font-semibold tracking-[0.18em] text-muted-foreground">SOLUÇÃO</dt><dd className="mt-1 text-ink/80">{solution}</dd></div>
                  <div className="rounded-xl border border-primary/10 bg-primary/[0.04] px-4 py-3"><dt className="text-[10px] font-semibold tracking-[0.18em] text-primary">RESULTADO</dt><dd className="mt-1 font-medium text-ink">{result}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" className="scroll-mt-32 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-primary">PLANOS</p>
            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-ink md:text-6xl">
              Planos de Gestão de <span className="italic text-[oklch(0.7_0.2_25)]">Tráfego Pago</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
              Escolha a estrutura ideal para o momento do seu negócio, com estratégia, controle de verba e acompanhamento sênior.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan, index) => <PlanCard key={plan.name} plan={plan} index={index} onCta={openModal} />)}
          </div>

          <div className="relative mt-10 overflow-hidden rounded-3xl border border-border/70 p-8 md:p-10" style={{ background: "linear-gradient(135deg, oklch(0.22 0.04 260), oklch(0.32 0.08 270))", boxShadow: "var(--shadow-card)" }}>
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ background: "radial-gradient(closest-side, oklch(0.7 0.2 25 / 0.7), transparent)" }} />
            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-white backdrop-blur">
                  {CLOSER_OFFER.priceRange} ({CLOSER_OFFER.condition})
                </span>
                <h3 className="mt-4 font-serif text-3xl leading-tight text-white md:text-4xl">Operação Comercial Dedicada (Closer)</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75 md:text-base">
                  Serviço independente ou complementar ao tráfego pago: assumo o atendimento comercial estratégico dos seus leads qualificados para aumentar sua taxa de agendamento e fechamento. Metodologia validada em clínicas médicas e de estética.
                </p>
              </div>
              <button type="button" onClick={openModal} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]" style={{ boxShadow: "var(--shadow-glow)" }}>
                Solicitar Diagnóstico Estratégico <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESSO */}
      <section id="processo" className="relative scroll-mt-32 overflow-hidden px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-primary">PROCESSO</p>
            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-ink md:text-6xl">
              Jornada de <span className="italic text-[oklch(0.7_0.2_25)]">conversão</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-muted-foreground md:text-lg">
              Quatro etapas estratégicas para sair do diagnóstico à escala com clareza.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="group rounded-3xl border border-border/70 bg-white/80 p-6 backdrop-blur transition-all hover:-translate-y-1.5 hover:border-ink/30" style={{ boxShadow: "var(--shadow-soft)" }}>
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full font-serif text-base font-semibold text-primary-foreground" style={ctaStyle}>{String(i + 1).padStart(2, "0")}</span>
                  <Icon className="h-6 w-6 text-ink/40 transition-colors group-hover:text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 font-serif text-xl text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <button type="button" onClick={openModal} className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]" style={ctaStyle}>
              Solicitar Diagnóstico Estratégico <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/70 px-6 py-10 text-center text-xs text-muted-foreground">
        © 2027 Estratégia Ads Marketing. Todos os direitos reservados.
      </footer>

      <button
        type="button"
        onClick={openModal}
        aria-label="Solicitar Diagnóstico Estratégico"
        className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full text-white transition-transform hover:scale-110"
        style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", boxShadow: "0 15px 40px -10px rgba(37,211,102,0.5)" }}
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[oklch(0.78_0.17_145)]/40" />
      </button>

      <DiagnosticModal open={modalOpen} onClose={closeModal} />
    </main>
  );
}

const ICON_COLORS = [
  "linear-gradient(135deg, oklch(0.65 0.13 50), oklch(0.55 0.13 45))",
  "linear-gradient(135deg, oklch(0.62 0.18 250), oklch(0.5 0.18 255))",
  "linear-gradient(135deg, oklch(0.82 0.15 85), oklch(0.7 0.16 70))",
  "linear-gradient(135deg, oklch(0.7 0.2 25), oklch(0.6 0.2 20))",
];

function PlanCard({ plan, index, onCta }: { plan: Plan; index: number; onCta: () => void }) {
  const isHighlight = plan.highlight;
  return (
    <div
      className={`relative flex flex-col rounded-3xl border bg-white/85 p-7 backdrop-blur transition-all ${isHighlight ? "border-ink/80 lg:-translate-y-3" : "border-border/70 hover:-translate-y-1"}`}
      style={{ boxShadow: isHighlight ? "var(--shadow-card)" : "var(--shadow-soft)" }}
    >
      {isHighlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-4 py-1.5 text-[10px] font-bold uppercase leading-none tracking-[0.18em] text-white">
          Mais Escolhido
        </span>
      )}
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-white" style={{ background: ICON_COLORS[index] }}>
          <Award className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-serif text-2xl leading-tight text-ink">{plan.name}</h3>
          <p className="mt-1 text-[10px] font-semibold tracking-[0.16em] text-muted-foreground">{plan.tagline}</p>
        </div>
      </div>
      <div className="mt-6 border-t border-border/60 pt-5">
        <p className="font-serif text-4xl text-ink">{plan.price}</p>
        <p className="text-xs text-muted-foreground">/mês</p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{plan.description}</p>
      </div>
      <ul className="mt-6 flex-1 space-y-3 text-sm">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-ink/85">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={3} />
            {feature}
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onCta}
        className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.02] ${isHighlight ? "bg-ink text-white" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
      >
        Solicitar Diagnóstico <ArrowUpRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
