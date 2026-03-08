"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

interface Particle {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
  opacity: number
  isRed: boolean
}

function ParticleField() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const generated: Particle[] = Array.from({ length: 24 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1.5,
      duration: Math.random() * 8 + 5,
      delay: Math.random() * 6,
      opacity: Math.random() * 0.35 + 0.1,
      isRed: i % 7 === 0, // alguns vermelhos para pontuar
    }))
    setParticles(generated)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full animate-float"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            background: p.isRed
              ? "oklch(0.46 0.19 25)"
              : "oklch(0.44 0.13 260)",
          }}
        />
      ))}

      {/* Grade técnica de engenharia */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M 72 0 L 0 0 0 72" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
          <pattern id="dots" width="72" height="72" patternUnits="userSpaceOnUse">
            <circle cx="0" cy="0" r="1.5" fill="white" opacity="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>
    </div>
  )
}

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

export function Hero() {
  const { ref, visible } = useScrollReveal()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const handleScroll = () => {
      const scrolled = window.scrollY
      const bg = section.querySelector<HTMLDivElement>("[data-parallax]")
      if (bg) bg.style.transform = `translateY(${scrolled * 0.22}px)`
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToForm = () => {
    document.getElementById("formulario")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Foto de fundo com parallax */}
      <div
        data-parallax
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 will-change-transform"
        style={{ backgroundImage: "url('/images/hero-industrial.jpg')" }}
      />

      {/* Overlay principal — azul naval profundo, mais leve que antes */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(110deg, oklch(0.15 0.06 260 / 0.88) 0%, oklch(0.18 0.05 260 / 0.72) 50%, oklch(0.12 0.04 260 / 0.55) 100%)",
        }}
      />
      {/* Vinheta inferior suave */}
      <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0.05_260)]/60 via-transparent to-transparent" />

      {/* Acento vermelho — faixa fina na borda esquerda */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 h-full w-[3px]"
        style={{
          background: "linear-gradient(to bottom, transparent 5%, oklch(0.46 0.19 25 / 0.9) 40%, oklch(0.46 0.19 25 / 0.9) 60%, transparent 95%)",
        }}
      />

      {/* Glow azul suave — canto superior esquerdo */}
      <div
        aria-hidden="true"
        className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, oklch(0.44 0.13 260 / 0.14) 0%, transparent 65%)",
        }}
      />
      {/* Glow vermelho suave — canto inferior direito */}
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -right-20 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, oklch(0.46 0.19 25 / 0.10) 0%, transparent 65%)",
        }}
      />

      <ParticleField />

      {/* Conteúdo principal */}
      <div ref={ref} className="relative container mx-auto px-4 pt-28 pb-20">
        <div className="max-w-3xl">

          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 border text-white px-4 py-2 rounded-full mb-8 backdrop-blur-sm transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{
              background: "oklch(0.44 0.13 260 / 0.20)",
              borderColor: "oklch(0.44 0.13 260 / 0.45)",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ background: "oklch(0.46 0.19 25)" }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ background: "oklch(0.46 0.19 25)" }}
              />
            </span>
            <span className="text-sm font-medium tracking-wide">+42 anos de experiência na América Latina</span>
          </div>

          {/* Headline com stagger */}
          <h1
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className={`block transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              Pare as paradas
            </span>
            <span className={`block transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              inesperadas.{" "}
              <span
                className="animate-shimmer bg-clip-text text-transparent whitespace-nowrap"
                style={{
                  backgroundImage: "linear-gradient(90deg, oklch(0.55 0.18 260), oklch(0.72 0.14 260), oklch(0.90 0.05 260), oklch(0.55 0.18 260))",
                  backgroundSize: "300% auto",
                }}
              >
                Garanta eficiência
              </span>{" "}
              no seu sistema térmico.
            </span>
          </h1>

          {/* Subtítulo */}
          <p
            className={`text-lg md:text-xl text-white/75 mb-8 leading-relaxed max-w-2xl transition-all duration-700 delay-400 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            Projetamos, instalamos e otimizamos sistemas de fluido térmico, vapor e utilidades — com mais de 40 anos de expertise para indústrias que não podem parar.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 mb-6 transition-all duration-700 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            {/* CTA principal — vermelho da logo */}
            <div className="relative group">
              <div
                className="absolute -inset-0.5 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300 blur-sm"
                style={{ background: "oklch(0.46 0.19 25)" }}
              />
              <button
                onClick={scrollToForm}
                className="relative flex items-center gap-2 text-white text-base md:text-lg px-8 py-4 font-semibold tracking-wide rounded-lg transition-all duration-300"
                style={{
                  background: "oklch(0.46 0.19 25)",
                  boxShadow: "0 4px 20px oklch(0.46 0.19 25 / 0.40)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "oklch(0.40 0.19 25)"
                  e.currentTarget.style.boxShadow = "0 6px 28px oklch(0.46 0.19 25 / 0.55)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "oklch(0.46 0.19 25)"
                  e.currentTarget.style.boxShadow = "0 4px 20px oklch(0.46 0.19 25 / 0.40)"
                }}
              >
                Solicitar diagnóstico técnico
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>

            {/* CTA secundário — azul outline */}
            <button
              onClick={() => document.getElementById("solucoes")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center justify-center gap-2 text-white text-base md:text-lg px-8 py-4 font-medium rounded-lg backdrop-blur-sm transition-all duration-300"
              style={{
                border: "1px solid oklch(0.44 0.13 260 / 0.55)",
                background: "oklch(0.44 0.13 260 / 0.15)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "oklch(0.44 0.13 260 / 0.30)"
                e.currentTarget.style.borderColor = "oklch(0.44 0.13 260 / 0.80)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "oklch(0.44 0.13 260 / 0.15)"
                e.currentTarget.style.borderColor = "oklch(0.44 0.13 260 / 0.55)"
              }}
            >
              Ver soluções
            </button>
          </div>

          <p
            className={`text-sm text-white/45 mb-10 transition-all duration-700 delay-600 ${visible ? "opacity-100" : "opacity-0"}`}
          >
            Sem compromisso. Especialista entrará em contato em até 24h úteis.
          </p>

          {/* Trust badges */}
          <div
            className={`flex flex-wrap gap-x-8 gap-y-3 transition-all duration-700 delay-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            {["+400 clientes atendidos", "América Latina", "Engenharia especializada"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-white/70">
                <CheckCircle2 className="h-4 w-4 flex-shrink-0" style={{ color: "oklch(0.46 0.19 25)" }} />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50">
        <div className="w-5 h-9 border-2 border-white/40 rounded-full flex justify-center pt-1.5">
          <div className="w-0.5 h-2.5 bg-white rounded-full animate-bounce" />
        </div>
        <span className="text-white/50 text-xs tracking-widest uppercase">scroll</span>
      </div>
    </section>
  )
}
