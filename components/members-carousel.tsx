"use client"

import { useEffect, useRef } from "react"

interface Member {
  name: string
  image: string
  subtitle?: string
}

const members: Member[] = [
  { name: "GUILHERME\nTOSONI", image: "/guilherme-member.jpg" },
  { name: "ALEX ALVES", image: "/alex-member.jpg", subtitle: "Está na LIDERANÇA\nhá 2 anos" },
  { name: "VINÍCIUS\nTRONCOSO", image: "/vinicius-member.jpg" },
  { name: "MINEIRO DAS\nVENDAS", image: "/mineiro-member.jpg" },
  { name: "IGOR\nKADOOKA", image: "/igor-member.jpg" },
]

export function MembersCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let scrollAmount = 0
    const scrollSpeed = 0.5

    const scroll = () => {
      scrollAmount += scrollSpeed
      if (scrollContainer) {
        scrollContainer.scrollLeft = scrollAmount

        // Reset when we've scrolled past the first set
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0
        }
      }
    }

    const intervalId = setInterval(scroll, 16) // ~60fps

    return () => clearInterval(intervalId)
  }, [])

  // Duplicate members for infinite scroll
  const duplicatedMembers = [...members, ...members]

  return (
    <div className="relative overflow-hidden py-8">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
        <h2
          className="text-[8rem] sm:text-[12rem] md:text-[16rem] lg:text-[20rem] font-bold text-white select-none whitespace-nowrap"
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 900,
            letterSpacing: "-0.05em",
            WebkitTextStroke: "2px rgba(255,255,255,0.1)",
            WebkitTextFillColor: "transparent",
          }}
        >
          Membros
        </h2>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 md:gap-8 overflow-x-hidden relative z-10"
        style={{
          scrollBehavior: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {duplicatedMembers.map((member, i) => (
          <div key={i} className="flex-shrink-0 text-center group w-48 md:w-56">
            <div className="relative mb-3 sm:mb-4">
              <img
                src={member.image || "/placeholder.svg"}
                alt={member.name}
                className="w-full aspect-[3/4] object-cover rounded-2xl sm:rounded-3xl border border-white/10 group-hover:border-white/20 transition-all duration-300"
              />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm md:text-base font-bold text-white leading-tight whitespace-pre-line">
                {member.name}
              </h3>
              {member.subtitle && (
                <p className="text-xs text-white/60 leading-tight whitespace-pre-line">{member.subtitle}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
