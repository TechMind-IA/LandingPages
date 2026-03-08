"use client"

import { useEffect, useRef, useState } from "react"

// Lista de clientes com URLs de logos
const clientLogos = [
  { name: "BASF", logo: "https://logospng.org/download/basf/logo-basf-preta-512.png" },
  { name: "Petrobras", logo: "https://logospng.org/download/petrobras/logo-petrobras-256.png" },
  { name: "Braskem", logo: "https://logospng.org/download/braskem/logo-braskem-256.png" },
  { name: "Vale", logo: "https://logospng.org/download/vale/logo-vale-256.png" },
  { name: "Gerdau", logo: "https://logospng.org/download/gerdau/logo-gerdau-256.png" },
  { name: "Unilever", logo: "https://logospng.org/download/unilever/unilever-768.png" },
  { name: "Ambev", logo: "https://logospng.org/download/ambev/logo-ambev-256.png" },
  { name: "Suzano", logo: "https://logospng.org/download/suzano/logo-suzano-256.png" },
  { name: "Embraer", logo: "https://logospng.org/download/embraer/logo-embraer-768.png" },
  { name: "JBS", logo: "https://logospng.org/download/jbs/logo-jbs-256.png" },
]

// Duplicar para criar o efeito de loop contínuo sem gap
const track = [...clientLogos, ...clientLogos]

export function Clients() {
  const titleRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = titleRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div
          ref={titleRef}
          className="text-center mb-14 transition-all duration-700"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <span className="text-primary font-semibold text-xs uppercase tracking-[0.2em]">
            Confiam no nosso trabalho
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4 text-balance"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Empresas que confiam na nossa expertise
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto leading-relaxed">
            Marcas que já confiaram em nossos serviços técnicos e projetos industriais.
          </p>
        </div>
      </div>

      {/* Marquee com fade nas bordas */}
      <div className="relative">
        {/* Máscara esquerda */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 w-32 h-full z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to right, var(--background), transparent)",
          }}
        />
        {/* Máscara direita */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 w-32 h-full z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to left, var(--background), transparent)",
          }}
        />

        {/* Trilho animado */}
        <div
          className="flex gap-6 animate-marquee w-max"
          style={{ animationDuration: "32s" }}
        >
          {track.map((client, index) => (
            <div
              key={index}
              className="group flex-shrink-0 flex items-center justify-center px-10 h-32 rounded-xl border transition-all duration-300"
              style={{
                background: "oklch(0.97 0 0)",
                borderColor: "oklch(0.88 0 0)",
                minWidth: "220px",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.borderColor = "oklch(0.44 0.13 260 / 0.4)"
                el.style.background = "oklch(0.44 0.13 260 / 0.06)"
                el.style.transform = "translateY(-2px)"
                el.style.boxShadow = "0 8px 24px oklch(0.44 0.13 260 / 0.12)"
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.borderColor = "oklch(0.88 0 0)"
                el.style.background = "oklch(0.97 0 0)"
                el.style.transform = "translateY(0)"
                el.style.boxShadow = "none"
              }}
            >
              <img
                src={client.logo}
                alt={client.name}
                className="max-h-24 max-w-[200px] object-contain transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Nota de rodapé */}
      <div className="container mx-auto px-4">
      </div>
    </section>
  )
}
