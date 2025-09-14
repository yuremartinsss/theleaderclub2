"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Package, Settings, Headphones, TrendingUp, DollarSign } from "lucide-react"

const pillars = [
  {
    code: "produtos",
    label: "Produtos & Fontes",
    icon: Package,
    description: "O que vender e onde comprar.",
    threshold: 0.0,
  },
  {
    code: "operacao-vendas",
    label: "Operação & Vendas",
    icon: Settings,
    description: "Estoque, logística, precificação e atendimento que converte.",
    threshold: 0.25,
  },
  {
    code: "estrutura-site",
    label: "Estrutura & Criação de Site",
    icon: Headphones,
    description: "Loja/LPs que vendem: arquitetura, UX, checkout e integrações.",
    threshold: 0.5,
  },
  {
    code: "trafego-escala",
    label: "Tráfego Pago & Escala",
    icon: TrendingUp,
    description: "Estratégia, criativos e mídia para escalar com segurança.",
    threshold: 0.75,
  },
  {
    code: "financas-estoque",
    label: "Gestão Financeira & Estoque",
    icon: DollarSign,
    description: "CMV, precificação, fluxo de caixa e giro saudável.",
    threshold: 1.0,
  },
]

export function MasterCard() {
  const [progress, setProgress] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set())
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = cardRef.current
    if (!container) return

    const updateProgress = () => {
      const rect = container.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const containerTop = rect.top
      const containerHeight = rect.height

      // Calculate progress based on container position in viewport
      const scrollProgress = Math.max(0, Math.min(1, (viewportHeight / 2 - containerTop) / containerHeight))

      setProgress(scrollProgress)

      // Mark steps as completed based on progress
      const newCompletedSteps = new Set<number>()
      pillars.forEach((_, index) => {
        const stepThreshold = (index + 1) / pillars.length
        if (scrollProgress >= stepThreshold) {
          newCompletedSteps.add(index)
        }
      })
      setCompletedSteps(newCompletedSteps)
    }

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    let rafId: number
    const handleScroll = () => {
      rafId = requestAnimationFrame(updateProgress)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll, { passive: true })

    // Initial calculation
    updateProgress()

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={cardRef}
      className="relative overflow-hidden rounded-[32px] group transition-all duration-300"
      style={
        {
          width: "min(1100px, 86vw)",
          background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.65) 65%, rgba(0,0,0,0.6) 100%)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "1px solid rgba(255,255,255,0.08)",
          padding: "clamp(20px, 4vw, 44px)",
          "--progress": progress,
        } as React.CSSProperties
      }
      onMouseEnter={(e) => {
        const innerFrame = e.currentTarget.querySelector(".inner-frame") as HTMLElement
        if (innerFrame) {
          innerFrame.style.borderColor = "rgba(255,255,255,0.24)"
        }
        const sweep = e.currentTarget.querySelector(".diagonal-sweep") as HTMLElement
        if (sweep) {
          sweep.style.transform = "rotate(-45deg) translateX(10px)"
        }
      }}
      onMouseLeave={(e) => {
        const innerFrame = e.currentTarget.querySelector(".inner-frame") as HTMLElement
        if (innerFrame) {
          innerFrame.style.borderColor = "rgba(255,255,255,0.18)"
        }
        const sweep = e.currentTarget.querySelector(".diagonal-sweep") as HTMLElement
        if (sweep) {
          sweep.style.transform = "rotate(-45deg) translateX(0px)"
        }
      }}
    >
      <div
        className="inner-frame absolute inset-[1px] rounded-[30px] pointer-events-none transition-all duration-300"
        style={{
          border: "1px solid rgba(255,255,255,0.18)",
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 30%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.22) 100%)",
          padding: "2px",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "xor",
          WebkitMaskComposite: "xor",
        }}
      />

      <div
        className="diagonal-sweep absolute w-[300%] h-[300%] opacity-11 pointer-events-none transition-transform duration-500"
        style={{
          background: "radial-gradient(ellipse 800px 400px at center, rgba(255,255,255,0.5) 0%, transparent 70%)",
          filter: "blur(140px)",
          transform: "rotate(-45deg) translateX(0px)",
          top: "-100%",
          left: "-100%",
          zIndex: 1,
        }}
      />

      <div
        className="absolute w-6 h-full opacity-14 pointer-events-none"
        style={{
          background: "linear-gradient(45deg, rgba(255,255,255,0.3) 0%, transparent 100%)",
          filter: "blur(35px)",
          top: 0,
          left: "25%",
          zIndex: 1,
        }}
      />
      <div
        className="absolute w-6 h-full opacity-16 pointer-events-none"
        style={{
          background: "linear-gradient(-45deg, rgba(255,255,255,0.25) 0%, transparent 100%)",
          filter: "blur(30px)",
          top: 0,
          right: "30%",
          zIndex: 1,
        }}
      />

      <div
        className="absolute top-0 left-0 w-1/2 h-1/2 opacity-12 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at top left, rgba(0,0,0,0.12) 0%, transparent 70%)",
          filter: "blur(180px)",
          zIndex: 1,
        }}
      />
      <div
        className="absolute top-0 right-0 w-1/2 h-1/2 opacity-12 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at top right, rgba(0,0,0,0.12) 0%, transparent 70%)",
          filter: "blur(180px)",
          zIndex: 1,
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-1/2 h-1/2 opacity-12 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at bottom left, rgba(0,0,0,0.12) 0%, transparent 70%)",
          filter: "blur(180px)",
          zIndex: 1,
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-1/2 h-1/2 opacity-12 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at bottom right, rgba(0,0,0,0.12) 0%, transparent 70%)",
          filter: "blur(180px)",
          zIndex: 1,
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundSize: "256px 256px",
          zIndex: 2,
        }}
      />

      <div
        className="absolute inset-0 rounded-[30px]"
        style={{
          background: "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.35) 65%, rgba(0,0,0,0.3) 100%)",
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(2px)",
          zIndex: -1,
        }}
      />

      <div
        className="relative z-10 flex flex-col rounded-[28px]"
        style={{
          minHeight: "100%",
          background: "transparent",
          padding: "clamp(16px, 3vw, 24px)",
        }}
      >
        <div className="text-center space-y-[10px]">
          <h2
            className="font-extrabold text-white leading-[1.1] tracking-[-0.005em]"
            style={{
              fontSize: "clamp(28px, 3.5vw, 48px)",
              fontWeight: 800,
            }}
          >
            O que você quer aprender hoje?
          </h2>

          <p
            className="text-white/90 leading-[1.35] mx-auto font-medium"
            style={{
              maxWidth: "40ch",
              fontSize: "clamp(14px, 2vw, 18px)",
            }}
          >
            Aulas gravadas e reuniões ao vivo que vão te ensinar as estratégias pouco exploradas para levar a sua loja a
            faturar no mínimo R$ 100.000 por mês
          </p>
        </div>

        <div
          className="w-full h-px"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.14), transparent)",
            margin: "clamp(16px,3vw,18px) 0",
          }}
        />

        {/* Desktop Layout */}
        <div className="hidden md:block">
          <div className="relative max-w-6xl mx-auto" role="list" style={{ width: "clamp(520px, 72%, 880px)" }}>
            <div className="absolute top-10 left-0 right-0 h-0.5 bg-white/25 rounded-full" />
            <div
              className="absolute top-10 left-0 h-0.5 bg-white rounded-full transition-all duration-150 ease-linear"
              style={{
                width: `${progress * 100}%`,
                willChange: "width",
              }}
            />

            {/* Progress dots between steps */}
            <div className="absolute top-9 left-0 right-0 flex justify-between px-20">
              {Array.from({ length: pillars.length - 1 }).map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    progress >= (index + 1.5) / pillars.length ? "bg-white shadow-lg shadow-white/30" : "bg-white/25"
                  }`}
                />
              ))}
            </div>

            <div className="grid grid-cols-5 gap-6">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon
                const isCompleted = completedSteps.has(index)
                return (
                  <div key={index} className="relative text-center group flex flex-col h-full" role="listitem">
                    <div
                      className={`relative z-10 w-14 h-14 mx-auto mb-4 backdrop-blur-md rounded-2xl flex items-center justify-center border transition-all duration-300 ease-out group-hover:scale-110 ${
                        isCompleted
                          ? "bg-white/10 border-white shadow-lg shadow-white/40"
                          : "bg-white/5 border-white/10 group-hover:bg-white/10 group-hover:border-white/30 group-hover:shadow-lg group-hover:shadow-white/20"
                      }`}
                    >
                      <div
                        className={`transition-all duration-300 ease-out group-hover:scale-110 ${
                          isCompleted ? "text-white" : "text-white group-hover:text-white"
                        }`}
                      >
                        <Icon size={26} />
                      </div>
                    </div>

                    <h3
                      className={`text-xs font-bold leading-tight mb-2 transition-colors duration-300 ease-out ${
                        isCompleted ? "text-white" : "text-white group-hover:text-white"
                      }`}
                      aria-label={pillar.label}
                    >
                      {pillar.label}
                    </h3>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden space-y-4" role="list">
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-white/25" />
            <div
              className="absolute left-6 top-0 w-0.5 bg-white transition-all duration-150 ease-linear"
              style={{
                height: `${progress * 100}%`,
                willChange: "height",
              }}
            />

            {pillars.map((pillar, index) => {
              const Icon = pillar.icon
              const isCompleted = completedSteps.has(index)
              return (
                <div key={index} className="relative flex items-start gap-4 pb-4 last:pb-0 group" role="listitem">
                  <div
                    className={`relative z-10 flex-shrink-0 w-12 h-12 backdrop-blur-md rounded-xl flex items-center justify-center border transition-all duration-300 ease-out group-hover:scale-110 ${
                      isCompleted
                        ? "bg-white/10 border-white shadow-lg shadow-white/40"
                        : "bg-white/5 border-white/10 group-hover:bg-white/10 group-hover:border-white/30 group-hover:shadow-lg group-hover:shadow-white/20"
                    }`}
                  >
                    <div
                      className={`transition-all duration-300 ease-out group-hover:scale-110 ${
                        isCompleted ? "text-white" : "text-white group-hover:text-white"
                      }`}
                    >
                      <Icon size={20} />
                    </div>
                  </div>

                  <div className="flex-1 pt-1">
                    <h3
                      className={`text-sm font-bold leading-tight mb-1 transition-colors duration-300 ease-out ${
                        isCompleted ? "text-white" : "text-white group-hover:text-white"
                      }`}
                      aria-label={pillar.label}
                    >
                      {pillar.label}
                    </h3>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="text-center relative" style={{ paddingTop: "clamp(24px, 4vw, 28px)" }}>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            width: "200px",
            height: "80px",
            background: "radial-gradient(ellipse, rgba(255,255,255,0.14) 0%, transparent 70%)",
            filter: "blur(100px)",
            zIndex: 1,
          }}
        />

        <button
          className="relative bg-white text-black font-bold rounded-full px-6 md:px-7 text-sm md:text-base transition-all duration-200 hover:-translate-y-px active:translate-y-0 focus:outline-none"
          style={{
            height: "52px",
            borderRadius: "9999px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            zIndex: 10,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-1px)"
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.12)"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)"
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)"
          }}
          onFocus={(e) => {
            e.currentTarget.style.outline = "2px solid rgba(255,255,255,0.32)"
            e.currentTarget.style.outlineOffset = "3px"
          }}
          onBlur={(e) => {
            e.currentTarget.style.outline = "none"
          }}
          onClick={() => {
            const aulasGravadasSection = document.getElementById("aulas-gravadas")
            if (aulasGravadasSection) {
              aulasGravadasSection.scrollIntoView({
                behavior: "smooth",
                block: "start",
              })
            }
          }}
        >
          COMEÇAR AGORA
        </button>
      </div>
    </div>
  )
}
