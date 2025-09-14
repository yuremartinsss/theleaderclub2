"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

const images = [
  "https://64.media.tumblr.com/db8472cfbb89a155148003b053d5f3de/4d6d987e0cee7307-8e/s400x225/158142e8e876044a6191733a02f6ee5ac1643b58.gif",
  "https://i.pinimg.com/originals/14/f4/35/14f435eaaf8d107cca5055ce150eaf47.gif",
]

export function AutoSliderBanner() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [imagesLoaded, setImagesLoaded] = useState<boolean[]>(new Array(images.length).fill(false))
  const [imageErrors, setImageErrors] = useState<boolean[]>(new Array(images.length).fill(false))

  useEffect(() => {
    console.log("[v0] Starting to preload images:", images)

    images.forEach((src, index) => {
      const img = new Image()

      img.onload = () => {
        console.log(`[v0] Image ${index} loaded successfully:`, src)
        setImagesLoaded((prev) => {
          const newState = [...prev]
          newState[index] = true
          return newState
        })
      }

      img.onerror = (error) => {
        console.error(`[v0] Image ${index} failed to load:`, src, error)
        setImageErrors((prev) => {
          const newState = [...prev]
          newState[index] = true
          return newState
        })
      }

      img.src = src
    })
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const newIndex = (prevIndex + 1) % images.length
        console.log(`[v0] Switching to image index:`, newIndex)
        return newIndex
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleScrollToPlans = () => {
    console.log("[v0] COMEÇAR AGORA button clicked - attempting to scroll to networking section")
    const networkingSection = document.getElementById("networking")
    console.log("[v0] Found networking section:", networkingSection)
    if (networkingSection) {
      console.log("[v0] Scrolling to networking section...")
      networkingSection.scrollIntoView({ behavior: "smooth" })
    } else {
      console.error("[v0] Networking section not found!")
    }
  }

  const hasLoadedImages = imagesLoaded.some((loaded) => loaded)
  const allImagesFailed = imageErrors.every((error) => error) && imageErrors.length > 0

  console.log(
    "[v0] Current state - Index:",
    currentIndex,
    "Loaded:",
    imagesLoaded,
    "Errors:",
    imageErrors,
    "Has loaded images:",
    hasLoadedImages,
  )

  return (
    <div className="relative w-full h-[85vh] sm:h-[80vh] md:h-[85vh] lg:h-[80vh] overflow-hidden">
      {!hasLoadedImages && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800 z-0">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-purple-500 rounded-full blur-xl animate-bounce"></div>
            <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-green-500 rounded-full blur-xl animate-ping"></div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>
        </div>
      )}

      {images.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 z-1 transition-opacity duration-1000 ${
            index === currentIndex && imagesLoaded[index] && !imageErrors[index] ? "opacity-15" : "opacity-0"
          }`}
        >
          <img
            src={src || "/placeholder.svg"}
            alt={`Banner ${index + 1}`}
            className="w-full h-full object-cover"
            onLoad={() => {
              console.log(`[v0] Image ${index} rendered and displayed successfully`)
            }}
            onError={(e) => {
              console.error(`[v0] Image ${index} render error:`, e)
              setImageErrors((prev) => {
                const newState = [...prev]
                newState[index] = true
                return newState
              })
            }}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent z-5"></div>
      <div className="absolute bottom-0 left-0 right-0 h-40 sm:h-32 bg-gradient-to-t from-black via-black/90 to-transparent z-6"></div>

      <div className="absolute inset-0 flex flex-col justify-center items-start text-left z-10 px-6 sm:px-8 md:px-12 lg:items-center">
        <div className="max-w-[420px] w-[90%] mx-auto sm:mx-0 py-12 sm:py-16 lg:mx-auto lg:text-center">
          <h1 className="font-inter font-[800] text-[clamp(28px,5.6vw,36px)] leading-[1.1] tracking-[-0.02em] max-w-[20ch] mb-4 sm:mb-6 bg-gradient-to-b from-[#EDEDED] via-[#D9D9D9] via-[#C6C6C6] to-[#B0B0B0] bg-clip-text [-webkit-text-fill-color:transparent] lg:text-center">
            Clube privado para
            <br />
            donos de loja de roupas
          </h1>

          <p className="font-inter font-medium text-[clamp(14px,3.6vw,16px)] leading-[1.45] text-[#CFCFCF] max-w-[32ch] mb-4 sm:mb-5 lg:text-center lg:mx-auto">
            O LIDERANÇA CLUB reúne donos de lojas de múltiplos 7 dígitos do Brasil com um único objetivo: te ajudar a
            crescer com consistência e faturar alto todos os meses.
          </p>

          <Button
            onClick={handleScrollToPlans}
            className="bg-white text-black hover:bg-gray-100 rounded-full px-[22px] font-[700] text-sm sm:text-base shadow-[0_10px_46px_rgba(255,255,255,0.25)] hover:shadow-[0_12px_50px_rgba(255,255,255,0.35)] transition-all mb-5 sm:mb-6 h-[56px] ml-0 lg:mx-auto lg:block"
          >
            COMEÇAR AGORA
          </Button>

          <div className="flex items-center gap-3 lg:justify-center">
            <div className="flex -space-x-1.5">
              {[
                "/member-1-luxury-car.png",
                "/member-2-lv-hoodie.png",
                "/member-3-money-counting.png",
                "/member-4-streetwear.jpeg",
                "/member-5-elevator-selfie.png",
              ].map((src, i) => (
                <div
                  key={i}
                  className="w-[28px] h-[28px] sm:w-[32px] sm:h-[32px] rounded-full border-2 border-white overflow-hidden bg-gray-700 shadow-[0_0_8px_rgba(255,255,255,0.3)]"
                >
                  <img src={src || "/placeholder.svg"} alt={`Member ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-white tracking-[-0.01em]">+3.000 MEMBROS ATIVOS</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
