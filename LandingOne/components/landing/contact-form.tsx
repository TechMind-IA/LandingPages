"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { CheckCircle2, Loader2, Shield, Clock, Users, ArrowRight } from "lucide-react"

const trustItems = [
  {
    icon: Clock,
    title: "Resposta rápida",
    description: "Retorno em até 24h úteis",
  },
  {
    icon: Users,
    title: "Equipe especializada",
    description: "Engenheiros com décadas de experiência",
  },
  {
    icon: Shield,
    title: "Confidencialidade garantida",
    description: "Seus dados estão seguros conosco",
  },
]

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [btnHovered, setBtnHovered] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <section
      ref={sectionRef}
      id="formulario"
      className="relative py-28 overflow-hidden"
    >
      {/* Mesh gradient animado de fundo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 animate-gradient"
        style={{
          backgroundSize: "400% 400%",
          background: `
            radial-gradient(ellipse at 20% 50%, oklch(0.44 0.13 260 / 0.10) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 20%, oklch(0.46 0.19 25 / 0.06) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 80%, oklch(0.44 0.13 260 / 0.05) 0%, transparent 50%),
            oklch(0.97 0 0)
          `,
        }}
      />

      {/* Padrão de pontos sutil */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-[0.03]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" className="text-foreground" />
      </svg>

      <div className="relative container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-14 items-start max-w-6xl mx-auto">

          {/* Coluna esquerda */}
          <div
            className="transition-all duration-700"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-24px)",
            }}
          >
            <span className="text-primary font-semibold text-xs uppercase tracking-[0.2em]">
              Fale Conosco
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-5 text-balance"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Fale com um especialista técnico
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-10">
              Preencha os dados abaixo para receber um diagnóstico técnico personalizado da sua
              planta. Nossa equipe de engenheiros especializados entrará em contato.
            </p>

            {/* Trust items */}
            <div className="space-y-3">
              {trustItems.map((item, index) => {
                const Icon = item.icon
                return (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border transition-all duration-300 hover:border-primary/30 hover:shadow-sm"
                    style={{
                      transitionDelay: `${index * 80}ms`,
                      opacity: visible ? 1 : 0,
                      transform: visible ? "translateX(0)" : "translateX(-16px)",
                      transition: `opacity 0.6s ease ${index * 80 + 300}ms, transform 0.6s ease ${index * 80 + 300}ms, border-color 0.3s, box-shadow 0.3s`,
                    }}
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{item.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Badge de urgência */}
            <div
              className="mt-8 flex items-center gap-3 p-4 rounded-xl border transition-all duration-700"
              style={{
                opacity: visible ? 1 : 0,
                transitionDelay: "600ms",
                borderColor: "oklch(0.44 0.13 260 / 0.3)",
                background: "oklch(0.44 0.13 260 / 0.06)",
              }}
            >
              <div className="relative flex-shrink-0">
                <div
                  className="w-2.5 h-2.5 rounded-full animate-pulse"
                  style={{ background: "oklch(0.44 0.13 260)" }}
                />
              </div>
              <p className="text-sm text-foreground">
                <span className="font-semibold text-primary">Vagas limitadas</span> — diagnósticos técnicos gratuitos disponíveis este mês.
              </p>
            </div>
          </div>

          {/* Coluna direita: formulário */}
          <div
            className="transition-all duration-700"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transitionDelay: "200ms",
            }}
          >
            <div className="relative">
              {/* Halo decorativo atrás do card */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-2xl opacity-30 blur-2xl"
                style={{ background: "oklch(0.44 0.13 260 / 0.15)" }}
              />

              <div className="relative bg-card rounded-2xl border border-border p-8 shadow-xl">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="relative w-20 h-20 mx-auto mb-6">
                      <div
                        className="absolute inset-0 rounded-full animate-pulse-ring"
                        style={{ background: "oklch(0.75 0.15 145 / 0.3)" }}
                      />
                      <div className="relative w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="h-10 w-10 text-green-600" />
                      </div>
                    </div>
                    <h3
                      className="text-2xl font-bold text-foreground mb-3"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Solicitação enviada!
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Nossa equipe entrará em contato em até 24h úteis para agendar seu diagnóstico técnico.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium">Nome completo</Label>
                      <Input
                        id="name"
                        placeholder="Seu nome"
                        required
                        className="bg-background h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/30"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-sm font-medium">Empresa</Label>
                        <Input
                          id="company"
                          placeholder="Nome da empresa"
                          required
                          className="bg-background h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/30"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="role" className="text-sm font-medium">Cargo</Label>
                        <Input
                          id="role"
                          placeholder="Seu cargo"
                          required
                          className="bg-background h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/30"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-medium">Telefone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="(00) 00000-0000"
                          required
                          className="bg-background h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/30"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-medium">E-mail corporativo</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="seu@empresa.com"
                          required
                          className="bg-background h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/30"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="challenge" className="text-sm font-medium">
                        Descrição do desafio técnico
                      </Label>
                      <Textarea
                        id="challenge"
                        placeholder="Descreva brevemente o desafio técnico que sua planta enfrenta..."
                        rows={4}
                        required
                        className="bg-background resize-none transition-all duration-200 focus:ring-2 focus:ring-primary/30"
                      />
                    </div>

                    {/* CTA com halo animado — vermelho da logo */}
                    <div className="relative">
                      {btnHovered && (
                        <div
                          aria-hidden="true"
                          className="absolute -inset-0.5 rounded-xl animate-pulse opacity-70 blur-sm"
                          style={{ background: "oklch(0.46 0.19 25)" }}
                        />
                      )}
                      <button
                        type="submit"
                        className="relative w-full py-4 text-base font-semibold tracking-wide text-white rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
                        style={{
                          background: btnHovered
                            ? "oklch(0.40 0.19 25)"
                            : "oklch(0.46 0.19 25)",
                          boxShadow: btnHovered
                            ? "0 8px 30px oklch(0.46 0.19 25 / 0.55)"
                            : "0 4px 16px oklch(0.46 0.19 25 / 0.35)",
                        }}
                        disabled={isSubmitting}
                        onMouseEnter={() => setBtnHovered(true)}
                        onMouseLeave={() => setBtnHovered(false)}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-5 w-5 animate-spin" />
                            Enviando...
                          </>
                        ) : (
                          <>
                            Enviar minha solicitação
                            <ArrowRight className="h-5 w-5" />
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-xs text-center text-muted-foreground">
                      Garantimos confidencialidade e resposta em até 24h úteis.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
