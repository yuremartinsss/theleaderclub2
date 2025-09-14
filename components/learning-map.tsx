"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Box, Settings, Headphones, Megaphone, DollarSign } from "lucide-react"

interface Pillar {
  id: string
  title: string
  description: string
  icon: React.ReactNode
}

interface Playbook {
  id: string
  pillar: string
  title: string
  bullets: string[]
  duration: string
}

const pillars: Pillar[] = [
  {
    id: "produto",
    title: "Produtos & Fontes",
    description: "O que vender e onde comprar.",
    icon: <Box className="w-6 h-6" />,
  },
  {
    id: "operacao",
    title: "Operação & Vendas",
    description: "Estoque, logística, escala.",
    icon: <Settings className="w-6 h-6" />,
  },
  {
    id: "estrutura",
    title: "Estrutura & Criação de Site",
    description: "Lojas que vendem: Criação do 0, Checkout e integrações.",
    icon: <Headphones className="w-6 h-6" />,
  },
  {
    id: "trafego",
    title: "Tráfego Pago & Escala",
    description: "Estratégia, criativos e mídia para escalar com segurança.",
    icon: <Megaphone className="w-6 h-6" />,
  },
  {
    id: "gestao",
    title: "Gestão Financeira & Estoque",
    description: "Precificação, fluxo de caixa e giro saudável.",
    icon: <DollarSign className="w-6 h-6" />,
  },
]

const playbooks: Playbook[] = [
  // Operação & Vendas
  {
    id: "estoque-logistica",
    pillar: "operacao",
    title: "Playbook: Estoque & Logística",
    bullets: ["Gestão de estoque", "Otimização logística", "Controle de SLA"],
    duration: "2.5h",
  },
  {
    id: "vendas-escala",
    pillar: "operacao",
    title: "Playbook: Vendas & Escala",
    bullets: ["Técnicas de venda", "Atendimento ao cliente", "Processos de escala"],
    duration: "3h",
  },

  // Estrutura & Criação de Site
  {
    id: "criacao-loja",
    pillar: "estrutura",
    title: "Playbook: Criação da Loja",
    bullets: ["Setup inicial", "Design responsivo", "UX/UI otimizada"],
    duration: "4h",
  },
  {
    id: "checkout-integracoes",
    pillar: "estrutura",
    title: "Playbook: Checkout & Integrações",
    bullets: ["Otimização de checkout", "Gateways de pagamento", "Integrações essenciais"],
    duration: "3h",
  },

  // Tráfego Pago & Escala
  {
    id: "estrategia-trafego",
    pillar: "trafego",
    title: "Playbook: Estratégia de Tráfego",
    bullets: ["Planejamento de campanhas", "Segmentação de público", "Budget allocation"],
    duration: "3.5h",
  },
  {
    id: "criativos-midia",
    pillar: "trafego",
    title: "Playbook: Criativos & Mídia",
    bullets: ["Produção de criativos", "Testes A/B", "Otimização de performance"],
    duration: "4h",
  },

  // Gestão Financeira & Estoque
  {
    id: "precificacao",
    pillar: "gestao",
    title: "Playbook: Precificação",
    bullets: ["Estratégias de preço", "Margem competitiva", "Análise de custos"],
    duration: "2.5h",
  },
  {
    id: "fluxo-caixa",
    pillar: "gestao",
    title: "Playbook: Fluxo de Caixa",
    bullets: ["Controle financeiro", "Projeções", "Giro saudável de estoque"],
    duration: "3h",
  },
]

export function LearningMap() {
  const [activePillar, setActivePillar] = useState("produto")
  const [progress, setProgress] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  const filteredPlaybooks = playbooks.filter((p) => p.pillar === activePillar)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const sectionTop = rect.top
      const sectionHeight = rect.height

      if (sectionTop <= windowHeight && sectionTop + sectionHeight >= 0) {
        const visibleHeight = Math.min(windowHeight - sectionTop, sectionHeight)
        const scrollProgress = Math.max(0, Math.min(1, visibleHeight / (sectionHeight * 0.6)))

        const activePillarIndex = pillars.findIndex((p) => p.id === activePillar)
        const targetProgress = (activePillarIndex + 1) / pillars.length
        const finalProgress = Math.max(scrollProgress * targetProgress, targetProgress)

        setProgress(finalProgress)
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [activePillar])

  const handlePillarChange = (pillarId: string) => {
    setActivePillar(pillarId)
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: "smooth" })
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent, pillarId: string) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault()
      const currentIndex = pillars.findIndex((p) => p.id === activePillar)
      let newIndex = currentIndex

      if (e.key === "ArrowLeft") {
        newIndex = currentIndex > 0 ? currentIndex - 1 : pillars.length - 1
      } else {
        newIndex = currentIndex < pillars.length - 1 ? currentIndex + 1 : 0
      }

      handlePillarChange(pillars[newIndex].id)

      // Focus the new pillar
      const newPillarElement = document.querySelector(`[data-pillar="${pillars[newIndex].id}"]`) as HTMLElement
      if (newPillarElement) {
        newPillarElement.focus()
      }
    }
  }

  return (
    <section ref={sectionRef} className="py-8 sm:py-12 md:py-20 px-4 sm:px-6 relative z-10">
      <div className="container mx-auto">
        {/* Steps Line */}
        <div className="mb-12 sm:mb-16 md:mb-20">
          <div className="relative max-w-5xl mx-auto" role="tablist" aria-label="Pilares do aprendizado">
            {/* Progress Track */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/14 -translate-y-1/2 hidden md:block">
              <div
                className="h-full bg-white transition-all duration-700 ease-out"
                style={{ width: `${progress * 100}%` }}
              />
            </div>

            {/* Vertical Track for Mobile */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/14 -translate-x-1/2 md:hidden">
              <div
                className="w-full bg-white transition-all duration-700 ease-out"
                style={{ height: `${progress * 100}%` }}
              />
            </div>

            <div className="flex flex-col md:flex-row md:justify-between gap-8 md:gap-4 relative">
              {pillars.map((pillar, index) => {
                const isActive = pillar.id === activePillar
                const isCompleted = pillars.findIndex((p) => p.id === activePillar) >= index

                return (
                  <div key={pillar.id} className="flex flex-col items-center text-center md:flex-1">
                    <button
                      data-pillar={pillar.id}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`panel-${pillar.id}`}
                      tabIndex={isActive ? 0 : -1}
                      className={`
                        relative w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-2xl
                        backdrop-blur-[8px] border-2 transition-all duration-300
                        hover:translate-y-[-2px] focus:translate-y-[-2px]
                        focus:outline-none focus:ring-2 focus:ring-white/32 focus:ring-offset-4 focus:ring-offset-transparent
                        ${
                          isActive
                            ? "bg-white/10 border-white/22 shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                            : "bg-white/5 border-white/18 hover:border-white/22"
                        }
                      `}
                      onClick={() => handlePillarChange(pillar.id)}
                      onKeyDown={(e) => handleKeyDown(e, pillar.id)}
                    >
                      <div className="flex items-center justify-center w-full h-full text-white">{pillar.icon}</div>

                      {/* Inner border */}
                      <div
                        className={`
                        absolute inset-1 rounded-xl border transition-all duration-300
                        ${isActive ? "border-white/18" : "border-white/8"}
                      `}
                      />
                    </button>

                    <div className="mt-4 sm:mt-6">
                      <div className="bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/10">
                        <h3 className="text-sm sm:text-base md:text-lg font-bold text-white mb-1 sm:mb-2">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-white/70 max-w-[140px] sm:max-w-[160px] leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Filterable Carousel */}
        <div className="relative">
          <div
            ref={carouselRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory scrollbar-hide"
            id={`panel-${activePillar}`}
            role="tabpanel"
            aria-labelledby={`tab-${activePillar}`}
          >
            {filteredPlaybooks.map((playbook, index) => (
              <Card
                key={playbook.id}
                className={`
                  min-w-[280px] sm:min-w-[320px] md:min-w-[360px] snap-start
                  bg-black/60 backdrop-blur-[6px] rounded-3xl p-6 sm:p-8
                  border-2 border-white/16 relative overflow-hidden
                  hover:border-white/24 transition-all duration-300
                  shadow-[0_0_40px_rgba(0,0,0,0.3)]
                `}
                style={{
                  width: "clamp(280px, 20vw, 360px)",
                }}
                aria-current={index === 0 ? "true" : "false"}
              >
                {/* Inner border */}
                <div className="absolute inset-2 rounded-2xl border border-white/6 pointer-events-none" />

                {/* Scrim gradient for text legibility */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

                <div className="relative z-10">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">{playbook.title}</h3>

                  <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                    {playbook.bullets.map((bullet, i) => (
                      <li key={i} className="text-sm sm:text-base text-white/80 flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-white/60 rounded-full mt-2 flex-shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full">
                    <div className="w-2 h-2 bg-white/60 rounded-full" />
                    <span className="text-xs sm:text-sm text-white/80 font-medium">
                      tempo médio: {playbook.duration}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
