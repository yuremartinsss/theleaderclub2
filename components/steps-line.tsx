"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

import { Calendar, Shirt, Send, Truck } from "lucide-react"

interface Step {
  icon: React.ReactNode
  title: string
  description?: string
}

interface StepsLineProps {
  steps?: Step[]
}

const defaultSteps: Step[] = [
  {
    icon: <Calendar className="w-6 h-6 sm:w-7 sm:h-7" />,
    title: "Lançamentos diários nas fontes",
    description: "Novidades frescas todos os dias, direto das fábricas.",
  },
  {
    icon: <Shirt className="w-6 h-6 sm:w-7 sm:h-7" />,
    title: "Montar o seu pedido",
    description: "Escolha os produtos que combinam com sua loja.",
  },
  {
    icon: <Send className="w-6 h-6 sm:w-7 sm:h-7" />,
    title: "Enviar o pedido com o método privado",
    description: "Use o método exclusivo do Liderança Club.",
  },
  {
    icon: <Truck className="w-6 h-6 sm:w-7 sm:h-7" />,
    title: "Receber em até 1 dia útil",
    description: "Entrega rápida para manter seu estoque sempre atualizado.",
  },
]

export function StepsLine({ steps = defaultSteps }: StepsLineProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set())

  useEffect(() => {
    const container = containerRef.current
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
      steps.forEach((_, index) => {
        const stepThreshold = (index + 1) / steps.length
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
  }, [steps.length])

  return (
    <section className="py-2 sm:py-3 md:py-4 px-4 sm:px-6 relative" ref={containerRef}>
      <div className="container mx-auto relative" style={{ zIndex: 1 }}>
        {/* Desktop Layout */}
        <div className="hidden md:block">
          <div className="relative max-w-6xl mx-auto" role="list">
            <div className="absolute top-10 left-0 right-0 h-1 bg-white/25 rounded-full" />
            <div
              className="absolute top-10 left-0 h-1 bg-white rounded-full transition-all duration-150 ease-linear"
              style={{
                width: `${progress * 100}%`,
                willChange: "width",
              }}
            />

            {/* Progress dots between steps */}
            <div className="absolute top-9 left-0 right-0 flex justify-between px-20">
              {Array.from({ length: steps.length - 1 }).map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                    progress >= (index + 1.5) / steps.length ? "bg-white shadow-lg shadow-white/30" : "bg-white/25"
                  }`}
                />
              ))}
            </div>

            <div className="grid grid-cols-4 gap-6">
              {steps.map((step, index) => {
                const isCompleted = completedSteps.has(index)
                return (
                  <div key={index} className="relative text-center group flex flex-col h-full" role="listitem">
                    <div
                      className={`relative z-10 w-20 h-20 mx-auto mb-4 backdrop-blur-md rounded-2xl flex items-center justify-center border transition-all duration-300 ease-out group-hover:scale-110 ${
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
                        {step.icon}
                      </div>
                    </div>

                    <h3
                      className={`text-sm font-bold leading-tight mb-2 transition-colors duration-300 ease-out ${
                        isCompleted ? "text-white" : "text-white group-hover:text-white"
                      }`}
                      aria-label={step.title}
                    >
                      {step.title}
                    </h3>

                    {step.description && (
                      <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto flex-1">
                        {step.description}
                      </p>
                    )}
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

            {steps.map((step, index) => {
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
                      {step.icon}
                    </div>
                  </div>

                  <div className="flex-1 pt-1">
                    <h3
                      className={`text-sm font-bold leading-tight mb-1 transition-colors duration-300 ease-out ${
                        isCompleted ? "text-white" : "text-white group-hover:text-white"
                      }`}
                      aria-label={step.title}
                    >
                      {step.title}
                    </h3>

                    {step.description && <p className="text-xs text-gray-400 leading-relaxed">{step.description}</p>}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
