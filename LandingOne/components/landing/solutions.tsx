"use client"

import { useState, useRef, useEffect, MouseEvent } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Thermometer,
  Wrench,
  Settings,
  Play,
  RefreshCw,
  Package,
  ArrowRight,
} from "lucide-react"

const solutions = [
  {
    icon: Thermometer,
    number: "01",
    title: "Consultoria Técnica em Sistemas de Fluido Térmico",
    shortTitle: "Consultoria Técnica",
    description: "Diagnóstico completo do sistema e análise físico-química do fluido térmico.",
    fullContent: {
      intro:
        "Problemas recorrentes em sistemas de fluido térmico não são aleatórios. Eles normalmente indicam falhas de projeto, degradação do fluido, dimensionamento incorreto ou ausência de monitoramento técnico.",
      services: [
        "Diagnóstico completo do sistema",
        "Análise físico-química do fluido térmico",
        "Verificação de pontos críticos de aquecimento e circulação",
        "Identificação de perdas térmicas e riscos operacionais",
      ],
      conclusion:
        "Nosso objetivo não é apenas identificar falhas, mas estruturar um plano técnico para recuperar eficiência, estabilidade e segurança operacional.",
      cta: "Solicitar diagnóstico técnico",
    },
  },
  {
    icon: Wrench,
    number: "02",
    title: "Montagem Industrial e Tubulações",
    shortTitle: "Montagem Industrial",
    description: "Execução de tubulações, fabricação de tanques e suportes com foco em segurança.",
    fullContent: {
      intro: "A eficiência de um sistema térmico começa na execução correta da montagem.",
      services: [
        "Montagem de redes de tubulação industrial",
        "Fabricação e instalação de suportes e estruturas",
        "Soldagem técnica especializada",
        "Adequação às normas técnicas e de segurança",
      ],
      conclusion:
        "Cada projeto é executado com foco em confiabilidade estrutural, estanqueidade e longevidade operacional.",
      cta: "Falar com especialista em montagem industrial",
    },
  },
  {
    icon: Settings,
    number: "03",
    title: "Desenvolvimento de Projetos para Caldeiras e Aquecedores",
    shortTitle: "Projetos Térmicos",
    description: "Desenvolvemos fluxogramas, dimensionamento e análise de redes.",
    fullContent: {
      intro: "Projetos mal dimensionados geram consumo excessivo, instabilidade térmica e risco operacional.",
      services: [
        "Sistemas de aquecimento com fluido térmico",
        "Caldeiras e utilidades industriais",
        "Integração com processos produtivos",
        "Adequação e modernização de sistemas existentes",
      ],
      conclusion:
        "Analisamos carga térmica, vazão, pressão e comportamento do processo para garantir eficiência energética e estabilidade operacional.",
      cta: "Quero avaliar meu projeto térmico",
    },
  },
  {
    icon: RefreshCw,
    number: "04",
    title: "Retrofit e Modernização de Sistemas",
    shortTitle: "Retrofit",
    description: "Melhorias em sistemas existentes para aumentar vida útil e reduzir custos.",
    fullContent: {
      intro:
        "Nem sempre é necessário substituir toda a estrutura. Muitas vezes, o problema está em componentes específicos ou no projeto original.",
      services: [
        "Atualizar sistemas antigos",
        "Corrigir gargalos técnicos",
        "Melhorar eficiência térmica",
        "Aumentar a vida útil da estrutura existente",
      ],
      conclusion: "É engenharia estratégica para reduzir investimento desnecessário e aumentar performance.",
      cta: "Solicitar análise de retrofit",
    },
  },
  {
    icon: Play,
    number: "05",
    title: "Comissionamento e Partida Técnica",
    shortTitle: "Comissionamento",
    description: "Verificação completa do sistema, instrumentação e treinamento operacional.",
    fullContent: {
      intro: "Um sistema pode estar perfeitamente montado — e ainda assim operar abaixo da capacidade ideal.",
      services: [
        "Testes completos de operação",
        "Verificação de instrumentação",
        "Ajustes finos de desempenho",
        "Validação de segurança operacional",
      ],
      conclusion: "Além disso, realizamos treinamento técnico da equipe para operação segura e eficiente.",
      cta: "Agendar comissionamento técnico",
    },
  },
  {
    icon: Package,
    number: "06",
    title: "Fornecimento Técnico Integrado ao Projeto",
    shortTitle: "Fornecimento Técnico",
    description: "Válvulas, componentes e materiais técnicos integrados aos projetos.",
    fullContent: {
      intro: "Fornecemos válvulas, componentes e materiais técnicos integrados aos projetos desenvolvidos.",
      services: [
        "Compatibilidade total com o sistema",
        "Redução de risco de falhas por especificação incorreta",
        "Padronização técnica",
        "Maior confiabilidade na operação",
      ],
      conclusion: "Não trabalhamos com venda isolada. Fornecemos soluções integradas à engenharia do projeto.",
      cta: "Quero falar sobre meu projeto",
    },
  },
]

// Card com 3D tilt + spotlight seguindo o cursor
function SolutionCard({
  solution,
  onCtaClick,
  index,
}: {
  solution: (typeof solutions)[0]
  onCtaClick: () => void
  index: number
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const cardRef = useRef<HTMLDivElement>(null)
  const observerRef = useRef<HTMLDivElement>(null)
  const Icon = solution.icon

  // Scroll reveal
  useEffect(() => {
    const el = observerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    setSpotlight({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 })
    setTilt({ x: ((y - cy) / cy) * -6, y: ((x - cx) / cx) * 6 })
  }

  const handleMouseLeave = () => {
    setHovered(false)
    setTilt({ x: 0, y: 0 })
  }

  return (
    <div
      ref={observerRef}
      className="perspective-1000 transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transitionDelay: `${index * 80}ms`,
      }}
    >
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={handleMouseLeave}
            className="group relative bg-card border border-border rounded-xl p-6 cursor-pointer overflow-hidden transform-style-3d backface-hidden transition-shadow duration-300"
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              boxShadow: hovered
                ? "0 20px 60px -12px rgba(0,0,0,0.18), 0 0 0 1px oklch(0.44 0.13 260 / 0.25)"
                : "0 1px 4px rgba(0,0,0,0.06)",
              transition: "transform 0.15s ease, box-shadow 0.3s ease",
            }}
          >
            {/* Spotlight que segue o cursor */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-300"
              style={{
                opacity: hovered ? 1 : 0,
                background: `radial-gradient(200px circle at ${spotlight.x}% ${spotlight.y}%, oklch(0.44 0.13 260 / 0.12), transparent 70%)`,
              }}
            />

            {/* Número translúcido */}
            <div
              aria-hidden="true"
              className="absolute top-4 right-5 text-6xl font-black text-foreground/[0.04] select-none pointer-events-none leading-none"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {solution.number}
            </div>

            <div className="relative">
              {/* Ícone com fundo animado */}
              <div className="relative w-12 h-12 mb-5">
                <div
                  className="absolute inset-0 rounded-lg transition-all duration-300"
                  style={{
                    background: hovered
                      ? "oklch(0.44 0.13 260 / 0.18)"
                      : "oklch(0.44 0.13 260 / 0.08)",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
              </div>

              <h3
                className="text-base font-semibold text-foreground mb-2 leading-snug"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {solution.shortTitle}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {solution.description}
              </p>

              <div className="mt-5 flex items-center text-primary text-sm font-medium gap-1">
                <span>Saiba mais</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </div>
            </div>
          </div>
        </DialogTrigger>

        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <DialogTitle className="text-xl leading-snug">{solution.title}</DialogTitle>
            <DialogDescription className="text-base mt-3 leading-relaxed">
              {solution.fullContent.intro}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2">
            <p className="text-sm font-semibold text-foreground mb-3">O que realizamos:</p>
            <ul className="space-y-2">
              {solution.fullContent.services.map((service, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                  {service}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
              {solution.fullContent.conclusion}
            </p>
          </div>
          <div className="mt-6">
            <Button
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              onClick={() => { setIsOpen(false); onCtaClick() }}
            >
              {solution.fullContent.cta}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export function Solutions() {
  const scrollToForm = () => {
    document.getElementById("formulario")?.scrollIntoView({ behavior: "smooth" })
  }

  const titleRef = useRef<HTMLDivElement>(null)
  const [titleVisible, setTitleVisible] = useState(false)

  useEffect(() => {
    const el = titleRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setTitleVisible(true); observer.disconnect() } },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="solucoes" className="py-28 bg-background">
      <div className="container mx-auto px-4">
        <div
          ref={titleRef}
          className="text-center mb-16 transition-all duration-700"
          style={{
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <span className="text-primary font-semibold text-xs uppercase tracking-[0.2em]">
            Nossas Soluções
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4 text-balance"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Soluções completas para sistemas térmicos industriais — do projeto à operação contínua.
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
            Engenharia especializada para sua planta industrial, com foco em performance, segurança e eficiência operacional.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {solutions.map((solution, index) => (
            <SolutionCard
              key={index}
              solution={solution}
              onCtaClick={scrollToForm}
              index={index}
            />
          ))}
        </div>

        <div className="text-center mt-14">
          <div className="relative inline-block group">
            <div
              className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-50 blur transition-all duration-300"
              style={{ background: "oklch(0.46 0.19 25)" }}
            />
            <button
              onClick={scrollToForm}
              className="relative flex items-center gap-2 text-white text-base font-semibold px-8 py-4 rounded-xl transition-all duration-300"
              style={{
                background: "oklch(0.46 0.19 25)",
                boxShadow: "0 4px 20px oklch(0.46 0.19 25 / 0.35)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "oklch(0.40 0.19 25)"
                e.currentTarget.style.boxShadow = "0 6px 28px oklch(0.46 0.19 25 / 0.50)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "oklch(0.46 0.19 25)"
                e.currentTarget.style.boxShadow = "0 4px 20px oklch(0.46 0.19 25 / 0.35)"
              }}
            >
              Quero entender qual solução é ideal para minha planta
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
