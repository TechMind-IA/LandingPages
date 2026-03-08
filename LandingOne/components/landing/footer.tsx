"use client"

import Image from "next/image"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer id="contato" className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <Image
              src="/images/logo.png"
              alt="Heat Alliance"
              width={260}
              height={80}
              className="h-16 w-auto mb-4"
            />
            <p className="text-background/70 text-sm leading-relaxed mt-4">
              Especialistas em engenharia de montagens industriais, sistemas de fluido térmico e utilidades.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Links Rápidos</h4>
            <nav className="space-y-3">
              <button
                onClick={() => scrollToSection("solucoes")}
                className="block text-background/70 hover:text-primary transition-colors text-sm"
              >
                Soluções
              </button>
              <button
                onClick={() => scrollToSection("diferenciais")}
                className="block text-background/70 hover:text-primary transition-colors text-sm"
              >
                Diferenciais
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="block text-background/70 hover:text-primary transition-colors text-sm"
              >
                Quem Somos
              </button>
              <button
                onClick={() => scrollToSection("formulario")}
                className="block text-background/70 hover:text-primary transition-colors text-sm"
              >
                Contato
              </button>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contato</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-background/70 text-sm">
                  Rua Soraya Gonzales, 201<br />
                  Sumaré, SP - CEP: 13178-452
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-background/70">(19) 2222-9000</p>
                  <p className="text-background/70">(19) 99939-6958</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-background/70 text-sm">comercial@heatalliance.com.br</p>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Horário de Atendimento</h4>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div className="text-sm text-background/70">
                <p>Segunda a Sexta</p>
                <p className="font-medium text-background">08h00 - 18h00</p>
              </div>
            </div>

            {/* Map */}
            <div className="mt-6">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-background/10">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.5!2d-47.26!3d-22.83!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDUwJzAwLjAiUyA0N8KwMTYnMDAuMCJX!5e0!3m2!1sen!2sbr!4v1609459200000!5m2!1sen!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização Heat Alliance"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/50 text-sm">
              © {new Date().getFullYear()} Heat Alliance. Todos os direitos reservados.
            </p>
            <p className="text-background/50 text-sm">
              +42 anos de experiência em engenharia térmica industrial
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
