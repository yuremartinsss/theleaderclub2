"use client"

import { useState, useEffect, useRef, useCallback } from "react"

interface Product {
  id: string
  image: string
  category: string
}

const products: Product[] = [
  {
    id: "1",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-Eq0uI8qZEgZbV2Thh2loMpVq4UHvz5.png",
    category: "Camisa Lacoste Preta",
  },
  {
    id: "2",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-i6FSe5gEhcQNLPnLgKu58Oe3kYAhNL.png",
    category: "Moletom Lacoste Preto",
  },
  {
    id: "3",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-j2VjvSTEasHC0x0izjS4qIaDKJ0HnC.png",
    category: "Camisa Lacoste Cinza",
  },
  {
    id: "4",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-JI7FWBidtdbGEyUbPugj5ntmVYqTnO.png",
    category: "Jaqueta Lacoste Azul",
  },
  {
    id: "5",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-xd1ywSY5rdsaNUmPDgcwGQsFlC6pEh.png",
    category: "Boné Lacoste Branco",
  },
  {
    id: "6",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-J7PLTuvnZrIdQziEmhrrFQuiup1i5Z.png",
    category: "Tênis Mizuno Branco",
  },
  {
    id: "7",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-fLL0iVKY5emPTMur2vDu5G2pcIFE9n.png",
    category: "Relógio Rolex Prata",
  },
  {
    id: "8",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8-69JsrkTPCZUo4sxOsiWviCjkhuzOy4.png",
    category: "Conjunto Floral Preto",
  },
  {
    id: "9",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9-5cBMFZSZTzMEKkgJHDjvGEicImat62.png",
    category: "Calça Jeans Floral",
  },
  {
    id: "10",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10-CIi23uIdKnjlcAj6kwHcjE5JlPMxsk.png",
    category: "Moletom Rosa Claro",
  },
  {
    id: "11",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/11-z8YUMQCDqD2lIUaJflA2mO1dQI9ak9.png",
    category: "Camisa Louis Vuitton",
  },
  {
    id: "12",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/12-2CPytAnoiJvEsAnlJiM2OBxYywNiMp.png",
    category: "Bolsa Louis Vuitton",
  },
  {
    id: "13",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/13-ORs812BoNAw1iJ2LKiDprF00zxFLs4.png",
    category: "Tênis Louis Vuitton",
  },
  {
    id: "14",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/14-MG6SG08VOotvgAnnvXebqkqnFraRiI.png",
    category: "Boné Louis Vuitton",
  },
  {
    id: "15",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/15-ZCbILek6eS94vusg08VfXNrtyswqeC.png",
    category: "Boné Gucci",
  },
  {
    id: "16",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/16-B6W3Ld59NPjbwZcWyT6c8uVGnTOTqr.png",
    category: "Perfume Paco Rabanne",
  },
  {
    id: "17",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/17-93d1n80hTv7CXOl86bIHC7J4YKW4Pp.png",
    category: "Chinelo Gucci",
  },
  {
    id: "18",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/18-0RNmMUgFkYn3CfWXGFYaZHUG7hPDOX.png",
    category: "Perfume Hugo Boss",
  },
  {
    id: "19",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/19-DQzwFRMUjgRVsR8B0yNdKIKPJbPPU4.png",
    category: "Calça Jeans Destroyed",
  },
  {
    id: "20",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20-KHJCKNGYFwRqSDFB36yEUBip8X7SYq.png",
    category: "Tênis Jordan",
  },
]

interface ProductCarouselProps {
  autoplayContinuous?: boolean
  speedPxPerSec?: number
}

export function ProductCarousel({ autoplayContinuous = true, speedPxPerSec = 60 }: ProductCarouselProps) {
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
          const totalWidth = (itemWidth + 48) * products.length // item width + gap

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
      setCurrentIndex((prev) => (prev + 1) % products.length)
      return
    }

    const moveDistance = itemWidth + 48
    setTranslateX((prev) => prev - moveDistance)
  }, [autoplayContinuous, itemWidth]) // Removed pauseTemporarily from dependencies

  const goToPrev = useCallback(() => {
    if (!autoplayContinuous) {
      setCurrentIndex((prev) => (prev - 1 + products.length) % products.length)
      return
    }

    const moveDistance = itemWidth + 48
    setTranslateX((prev) => prev + moveDistance)
  }, [autoplayContinuous, itemWidth]) // Removed pauseTemporarily from dependencies

  const getCurrentIndex = useCallback(() => {
    if (!autoplayContinuous) return currentIndex

    const itemDistance = itemWidth + 48
    const position = Math.abs(translateX)
    return Math.floor(position / itemDistance) % products.length
  }, [autoplayContinuous, currentIndex, translateX, itemWidth])

  const duplicatedProducts = [...products, ...products]

  const getDisplayedProducts = () => {
    if (autoplayContinuous) return duplicatedProducts

    const displayed = []
    for (let i = 0; i < visibleItems; i++) {
      const index = (currentIndex + i) % products.length
      displayed.push(products[index])
    }
    return displayed
  }

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 relative">
      <div className="container mx-auto max-w-7xl">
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
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-gray-800/50 to-gray-900/50 flex items-center justify-center">
                          <div className="w-8 h-8 border-2 border-white/20 rounded-full"></div>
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
