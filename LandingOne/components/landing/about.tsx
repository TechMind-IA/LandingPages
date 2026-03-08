"use client"

import { Cog, Shield, Zap, Users } from "lucide-react"

const values = [
  {
    icon: Cog,
    title: "Engenharia Aplicada",
    description: "Soluções técnicas baseadas em conhecimento profundo e experiência prática."
  },
  {
    icon: Shield,
    title: "Segurança Operacional",
    description: "Projetos que priorizam a integridade das operações e das pessoas."
  },
  {
    icon: Zap,
    title: "Eficiência Industrial",
    description: "Otimização de processos para máxima performance e redução de custos."
  },
  {
    icon: Users,
    title: "Solução Consultiva",
    description: "Não apenas execução, mas parceria estratégica em cada projeto."
  }
]

export function About() {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Quem Somos</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Quem somos
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            A Heat Alliance é especialista em engenharia de montagens industriais, sistemas de fluido térmico e utilidades com mais de 40 anos de experiência no mercado. Atuamos do fornecimento de materiais ao desenvolvimento e execução de projetos completos, incluindo montagem, comissionamento, retrofitting, manutenção e treinamento operacional com foco em eficiência e segurança.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <div 
                key={index}
                className="text-center p-6 bg-card rounded-lg border border-border hover:shadow-md hover:border-primary/30 transition-all"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
