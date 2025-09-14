"use client"

import { useState, useEffect, useRef, useCallback } from "react"

interface Product {
  id: string
  image: string
  category: string
}

const secondaryProducts: Product[] = [
  {
    id: "method-china",
    image: "/images/method-china.png",
    category: "Como Comprar Método China",
  },
  {
    id: "method-peru",
    image: "/images/method-peru.png",
    category: "Como Comprar Método Peru",
  },
  {
    id: "method-brasil",
    image: "/images/method-brasil.png",
    category: "Como Comprar Método Brasil",
  },
  {
    id: "1",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-bjLm3PvpLFgpnExTBWB8PI8lLaffnl.png",
    category: "Tráfego Pago",
  },
  {
    id: "6",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-1wUGXX62L9msn0POTYPnovkdeN0sxK.png",
    category: "Criação de Site",
  },
  {
    id: "2",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-OgocCGalSAT1HsduRs0xm6VG4s0L5u.png",
    category: "Gestão 6V",
  },
  {
    id: "3",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-iXGCL6GWHDElbBJP1CI5fO9KwChddA.png",
    category: "Instagram Turbo",
  },
  {
    id: "5",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-QVpZkEQju0Y1NPncvAemWSVrHm7o2A.png",
    category: "Diferenciação",
  },
  {
    id: "8",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8-0EaH3Nk76vK2blhQCRlxzvX7t9halx.png",
    category: "Gestão Financeira",
  },
  {
    id: "4",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-U6liMjsyvaLyrM9fqw4DkFxfNU9u9N.png",
    category: "Ecommerce",
  },
  {
    id: "7",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-G7cCjOKwqD8BNZsl2w54ft2pEr9jYs.png",
    category: "Gestão de Estoque",
  },
]

interface ProductCarouselSecondaryProps {
  autoplayContinuous?: boolean
  speedPxPerSec?: number
}

export function ProductCarouselSecondary({
  autoplayContinuous = true,
  speedPxPerSec = 55, // Increased speed from 35 to 55 pixels per second
}: ProductCarouselSecondaryProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [translateX, setTranslateX] = useState(0)
  const [itemWidth, setItemWidth] = useState(0)
  const [visibleItems, setVisibleItems] = useState(5)

  const carouselRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number>()
  const lastTimeRef = useRef<number>(0)

  const getVisibleItems = useCallback(() => {
    if (typeof window !== "undefined") {
      if (window.innerWidth >= 1280) return 5
      if (window.innerWidth >= 1024) return 4
      if (window.innerWidth >= 768) return 3
      return 1.8
    }
    return 5
  }, [])

  const updateDimensions = useCallback(() => {
    if (carouselRef.current) {
      const containerWidth = carouselRef.current.offsetWidth
      const gap = 48 // 3rem gap
      const newVisibleItems = getVisibleItems()
      const newItemWidth = (containerWidth - gap * (newVisibleItems - 1)) / newVisibleItems

      setVisibleItems(newVisibleItems)
      setItemWidth(newItemWidth)
    }
  }, [getVisibleItems])

  const animate = useCallback(
    (currentTime: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = currentTime

      const deltaTime = currentTime - lastTimeRef.current
      lastTimeRef.current = currentTime

      if (isPlaying && itemWidth > 0) {
        const moveDistance = (speedPxPerSec * deltaTime) / 1000

        setTranslateX((prev) => {
          const newTranslateX = prev - moveDistance
          const totalWidth = (itemWidth + 48) * secondaryProducts.length // Using secondaryProducts

          if (Math.abs(newTranslateX) >= totalWidth) {
            return 0
          }

          return newTranslateX
        })
      }

      animationRef.current = requestAnimationFrame(animate)
    },
    [isPlaying, itemWidth, speedPxPerSec], // Removed isPaused from dependencies
  )

  useEffect(() => {
    if (autoplayContinuous) {
      animationRef.current = requestAnimationFrame(animate)
      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current)
        }
      }
    }
  }, [animate, autoplayContinuous])

  useEffect(() => {
    updateDimensions()
    const handleResize = () => updateDimensions()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [updateDimensions])

  const goToNext = useCallback(() => {
    if (!autoplayContinuous) {
      setCurrentIndex((prev) => (prev + 1) % secondaryProducts.length) // Using secondaryProducts
      return
    }

    const moveDistance = itemWidth + 48
    setTranslateX((prev) => prev - moveDistance)
  }, [autoplayContinuous, itemWidth]) // Removed pauseTemporarily from dependencies

  const goToPrev = useCallback(() => {
    if (!autoplayContinuous) {
      setCurrentIndex((prev) => (prev - 1 + secondaryProducts.length) % secondaryProducts.length) // Using secondaryProducts
      return
    }

    const moveDistance = itemWidth + 48
    setTranslateX((prev) => prev + moveDistance)
  }, [autoplayContinuous, itemWidth]) // Removed pauseTemporarily from dependencies

  const getCurrentIndex = useCallback(() => {
    if (!autoplayContinuous) return currentIndex

    const itemDistance = itemWidth + 48
    const position = Math.abs(translateX)
    return Math.floor(position / itemDistance) % secondaryProducts.length // Using secondaryProducts
  }, [autoplayContinuous, currentIndex, translateX, itemWidth])

  const duplicatedProducts = [...secondaryProducts, ...secondaryProducts] // Using secondaryProducts

  const getDisplayedProducts = () => {
    if (autoplayContinuous) return duplicatedProducts

    const displayed = []
    for (let i = 0; i < visibleItems; i++) {
      const index = (currentIndex + i) % secondaryProducts.length // Using secondaryProducts
      displayed.push(secondaryProducts[index])
    }
    return displayed
  }

  return (
    <section id="aulas-gravadas" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 relative">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-[-0.02em] text-balance">
            Aulas gravadas direto ao ponto
          </h2>
        </div>

        <div className="relative" ref={carouselRef}>
          <div className="overflow-hidden">
            <div
              ref={trackRef}
              className={`flex gap-12 transition-transform ${autoplayContinuous ? "duration-0" : "duration-500 ease-in-out"}`}
              style={{
                transform: autoplayContinuous
                  ? `translate3d(${translateX}px, 0, 0)`
                  : `translateX(-${(currentIndex * 100) / visibleItems}%)`,
                willChange: autoplayContinuous ? "transform" : "auto",
              }}
            >
              {getDisplayedProducts().map((product, index) => (
                <div
                  key={`${product.id}-${index}`}
                  className="group cursor-pointer flex-shrink-0"
                  style={{ width: autoplayContinuous ? `${itemWidth}px` : `${100 / visibleItems}%` }}
                >
                  <div className="relative mb-4 sm:mb-6">
                    <div className="aspect-square bg-gradient-to-br from-gray-900 to-black rounded-2xl sm:rounded-3xl overflow-hidden border border-white/5 shadow-[0_0_30px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_40px_rgba(255,255,255,0.1)] transition-all duration-300">
                      {product.image ? (
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.category}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-gray-800/50 to-gray-900/50 flex items-center justify-center">
                          <div className="w-6 h-6 border border-white/30 rounded-sm rotate-45"></div>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
