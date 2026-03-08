"use client"

import { useEffect, useRef, useState } from "react"
import { Globe, Shield, TrendingDown, Cog, Flame } from "lucide-react"

const differentials = [
  {
    icon: Cog,
    title: "Atuamos do projeto à operação",
    description:
      "Acompanhamos todo o ciclo de vida do sistema térmico industrial, do primeiro fluxograma à partida técnica e operação contínua.",
  },
  {
    icon: Shield,
    title: "Foco em eficiência e segurança",
    description:
      "Nossos projetos priorizam performance com máxima segurança operacional e conformidade às normas técnicas.",
  },
  {
    icon: TrendingDown,
    title: "Redução de falhas e paradas não programadas",
    description:
      "Eliminamos paradas inesperadas com engenharia preventiva, diagnóstico preciso e soluções estruturadas.",
  },
  {
    icon: Flame,
    title: "Engineering driven solutions",
    description:
      "Soluções baseadas em engenharia aplicada, com conhecimento técnico profundo e mais de 42 anos de prática industrial.",
  },
  {
    icon: Globe,
    title: "Atendimento especializado em fluido térmico, vapor e utilidades",
    description:
      "Especialistas presentes em toda a América Latina para projetos industriais de qualquer porte.",
  },
]

function DifferentialItem({
  item,
  index,
}: {
  item: (typeof differentials)[0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const Icon = item.icon

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-start gap-5 transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : "translateX(30px)",
        transitionDelay: `${index * 100}ms`,
      }}
    >
      {/* Linha conectora vertical */}
      {index < differentials.length - 1 && (
        <div
          aria-hidden="true"
          className="absolute left-5 top-12 w-px transition-all duration-500"
          style={{
            height: "calc(100% + 1rem)",
            background: hovered
              ? "linear-gradient(to bottom, oklch(0.44 0.13 260 / 0.5), oklch(0.44 0.13 260 / 0.05))"
              : "linear-gradient(to bottom, oklch(0.44 0.13 260 / 0.2), transparent)",
          }}
        />
      )}

      {/* Ícone */}
      <div
        className="relative flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 z-10"
        style={{
          background: hovered
            ? "oklch(0.44 0.13 260 / 0.18)"
            : "oklch(0.44 0.13 260 / 0.08)",
          boxShadow: hovered ? "0 0 20px oklch(0.44 0.13 260 / 0.25)" : "none",
        }}
      >
        <Icon
          className="h-5 w-5 transition-colors duration-300"
          style={{ color: "oklch(0.44 0.13 260)" }}
        />
      </div>

      {/* Texto */}
      <div className="pb-8">
        <h3
          className="text-base font-semibold text-foreground mb-1 leading-snug"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {item.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
      </div>
    </div>
  )
}

export function Differentials() {
  const leftRef = useRef<HTMLDivElement>(null)
  const [leftVisible, setLeftVisible] = useState(false)
  const imgRef = useRef<HTMLDivElement>(null)
  const [imgVisible, setImgVisible] = useState(false)

  useEffect(() => {
    const observers = [
      { el: leftRef.current, set: setLeftVisible },
      { el: imgRef.current, set: setImgVisible },
    ]
    observers.forEach(({ el, set }) => {
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) { set(true); obs.disconnect() } },
        { threshold: 0.15 }
      )
      obs.observe(el)
    })
  }, [])

  return (
    <section id="diferenciais" className="py-28 bg-muted/40">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Coluna esquerda: texto + imagem */}
          <div
            ref={leftRef}
            className="transition-all duration-700"
            style={{
              opacity: leftVisible ? 1 : 0,
              transform: leftVisible ? "translateX(0)" : "translateX(-24px)",
            }}
          >
            <span className="text-primary font-semibold text-xs uppercase tracking-[0.2em]">
              Nossos Diferenciais
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-5 text-balance"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Por que escolher a Heat Alliance?
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-10">
              Somos referência em engenharia de montagens industriais e sistemas térmicos com mais de
              40 anos de experiência, atendimento em toda a América Latina e soluções completas que
              unem segurança, performance e redução de custos operacionais.
            </p>

            {/* Imagem com overlay e label */}
            <div
              ref={imgRef}
              className="relative rounded-xl overflow-hidden transition-all duration-1000"
              style={{
                opacity: imgVisible ? 1 : 0,
                transform: imgVisible ? "scale(1)" : "scale(0.97)",
              }}
            >
              <div
                className="aspect-[4/3] bg-cover bg-center"
                style={{ backgroundImage: "url('/images/engineering.jpg')" }}
              />
              {/* Overlay gradiente */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              {/* Tag de credibilidade */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-white font-bold text-lg leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                    +42 anos
                  </p>
                  <p className="text-white/70 text-xs">de expertise em engenharia térmica</p>
                </div>
                <div
                  className="px-3 py-1.5 rounded-full text-xs font-semibold text-white"
                  style={{ background: "oklch(0.44 0.13 260 / 0.85)", backdropFilter: "blur(8px)" }}
                >
                  América Latina
                </div>
              </div>
            </div>
          </div>

          {/* Coluna direita: lista com reveal escalonado */}
          <div className="space-y-0">
            {differentials.map((item, index) => (
              <DifferentialItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
