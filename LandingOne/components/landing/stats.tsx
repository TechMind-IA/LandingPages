"use client"

import { useEffect, useRef, useState } from "react"

const stats = [
  {
    value: 42,
    suffix: "+",
    label: "Anos de experiência",
    description: "Em engenharia térmica e industrial",
    icon: "◈",
  },
  {
    value: 400,
    suffix: "+",
    label: "Empresas atendidas",
    description: "Em projetos, montagens e consultorias",
    icon: "◉",
  },
  {
    value: 52,
    suffix: "+",
    label: "Profissionais",
    description: "Técnicos e engenheiros especializados",
    icon: "◎",
  },
  {
    value: 10,
    suffix: "+",
    label: "Setores industriais",
    description: "Atendidos com excelência",
    icon: "◇",
  },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const duration = 2200
          const steps = 60
          const increment = value / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, hasAnimated])

  return (
    <div
      ref={ref}
      className="text-5xl md:text-6xl font-bold text-primary tabular-nums"
      style={{ fontFamily: "var(--font-display)" }}
    >
      {count}{suffix}
    </div>
  )
}

function StatCard({
  stat,
  index,
}: {
  stat: (typeof stats)[0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative p-px rounded-xl cursor-default transition-all duration-500"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transitionDelay: `${index * 120}ms`,
        background: hovered
          ? "linear-gradient(135deg, oklch(0.44 0.13 260), oklch(0.46 0.19 25), oklch(0.44 0.13 260))"
          : "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))",
      }}
    >
      <div className="relative bg-zinc-900 rounded-xl p-8 h-full overflow-hidden text-center">
        {/* Número translúcido de fundo */}
        <div
          aria-hidden="true"
          className="absolute -top-2 -right-2 text-8xl font-black text-white/[0.04] select-none pointer-events-none"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {stat.value}
        </div>

        {/* Glow no hover */}
        <div
          className="absolute inset-0 rounded-xl transition-opacity duration-500"
          style={{
              background:
              "radial-gradient(ellipse at 50% 0%, oklch(0.44 0.13 260 / 0.18), transparent 70%)",
            opacity: hovered ? 1 : 0,
          }}
        />

        <div className="relative">
          <AnimatedCounter value={stat.value} suffix={stat.suffix} />
          <p className="text-base font-semibold text-white mt-3">{stat.label}</p>
          <p className="text-sm text-white/50 mt-1 leading-relaxed">{stat.description}</p>
        </div>
      </div>
    </div>
  )
}

export function Stats() {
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
    <section className="relative py-28 overflow-hidden bg-zinc-950">
      {/* Padrão SVG isométrico de fundo */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-[0.035]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="iso" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
            <line x1="0" y1="0" x2="40" y2="0" stroke="white" strokeWidth="0.5" />
            <line x1="0" y1="0" x2="0" y2="40" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#iso)" />
      </svg>

      {/* Brilho central */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.44 0.13 260 / 0.6), transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2 top-0 w-96 h-64 rounded-full opacity-20 blur-3xl"
        style={{ background: "oklch(0.44 0.13 260)" }}
      />

      <div className="relative container mx-auto px-4">
        {/* Título */}
        <div
          ref={titleRef}
          className="text-center mb-16 transition-all duration-700"
          style={{
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <span className="text-primary font-semibold text-xs uppercase tracking-[0.2em]">
            Nossa Trajetória
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4 text-balance"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Números que comprovam nossa expertise
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm leading-relaxed">
            Mais de 42 anos de atuação em engenharia térmica e industrial. Mais de 400 clientes atendidos em projetos, montagens e consultorias técnicas em diversos segmentos industriais.
          </p>
        </div>

        {/* Grid de cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>

      {/* Linha de brilho na base */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.44 0.13 260 / 0.4), transparent)",
        }}
      />
    </section>
  )
}
