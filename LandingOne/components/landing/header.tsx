"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              src="/images/logo.png"
              alt="Heat Alliance"
              width={260}
              height={80}
              className={`h-16 w-auto transition-all ${isScrolled ? "brightness-0" : "brightness-100"}`}
            />
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("solucoes")}
              className={`text-sm font-medium hover:text-primary transition-colors ${
                isScrolled ? "text-foreground" : "text-white"
              }`}
            >
              Soluções
            </button>
            <button
              onClick={() => scrollToSection("diferenciais")}
              className={`text-sm font-medium hover:text-primary transition-colors ${
                isScrolled ? "text-foreground" : "text-white"
              }`}
            >
              Diferenciais
            </button>
            <button
              onClick={() => scrollToSection("sobre")}
              className={`text-sm font-medium hover:text-primary transition-colors ${
                isScrolled ? "text-foreground" : "text-white"
              }`}
            >
              Quem Somos
            </button>
            <button
              onClick={() => scrollToSection("contato")}
              className={`text-sm font-medium hover:text-primary transition-colors ${
                isScrolled ? "text-foreground" : "text-white"
              }`}
            >
              Contato
            </button>
          </nav>

          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection("formulario")}
              className="px-5 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-300"
              style={{
                background: "oklch(0.46 0.19 25)",
                boxShadow: "0 2px 12px oklch(0.46 0.19 25 / 0.35)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "oklch(0.40 0.19 25)"
                e.currentTarget.style.boxShadow = "0 4px 18px oklch(0.46 0.19 25 / 0.50)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "oklch(0.46 0.19 25)"
                e.currentTarget.style.boxShadow = "0 2px 12px oklch(0.46 0.19 25 / 0.35)"
              }}
            >
              Solicitar Diagnóstico
            </button>
          </div>

          <button
            className={`md:hidden ${isScrolled ? "text-foreground" : "text-white"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background shadow-lg">
            <nav className="flex flex-col p-4">
              <button
                onClick={() => scrollToSection("solucoes")}
                className="py-3 text-foreground hover:text-primary transition-colors text-left"
              >
                Soluções
              </button>
              <button
                onClick={() => scrollToSection("diferenciais")}
                className="py-3 text-foreground hover:text-primary transition-colors text-left"
              >
                Diferenciais
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="py-3 text-foreground hover:text-primary transition-colors text-left"
              >
                Quem Somos
              </button>
              <button
                onClick={() => scrollToSection("contato")}
                className="py-3 text-foreground hover:text-primary transition-colors text-left"
              >
                Contato
              </button>
              <button
                onClick={() => scrollToSection("formulario")}
                className="mt-4 w-full py-3 rounded-lg text-sm font-semibold text-white transition-all duration-300"
                style={{ background: "oklch(0.46 0.19 25)" }}
              >
                Solicitar Diagnóstico
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
