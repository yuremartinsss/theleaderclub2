"use client"

import { useEffect, useRef, useCallback } from "react"

interface RevealOptions {
  effect?: "fade" | "slide-up" | "slide-right" | "slide-left" | "zoom"
  delay?: number
  duration?: number
  distance?: number
  once?: boolean
  threshold?: number
}

class ScrollRevealManager {
  private observer: IntersectionObserver | null = null
  private elements = new Map<Element, RevealOptions>()
  private initialized = false
  private customObservers = new Set<IntersectionObserver>()

  constructor() {
    if (typeof window !== "undefined") {
      this.init()
    }
  }

  private init() {
    if (this.initialized || typeof window === "undefined") return

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) {
      this.initialized = true
      return
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement
          const options = this.elements.get(element)

          if (entry.isIntersecting) {
            this.revealElement(element, options)

            if (options?.once !== false) {
              this.observer?.unobserve(element)
              this.elements.delete(element)
            }
          }
        })
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -10% 0px",
      },
    )

    this.initialized = true
  }

  private revealElement(element: HTMLElement, options?: RevealOptions) {
    const delay = options?.delay || 0

    setTimeout(() => {
      element.classList.remove("reveal-init")
      element.classList.add("reveal-in")

      const duration = options?.duration || 700
      setTimeout(() => {
        element.style.willChange = "auto"
        element.style.removeProperty("--rv-dist")
        element.style.removeProperty("transition-duration")
      }, duration)
    }, delay)
  }

  register(element: HTMLElement, options: RevealOptions = {}) {
    if (!this.initialized || !this.observer) return

    element.classList.add("reveal-init")

    if (options.duration) {
      element.style.transitionDuration = `${options.duration}ms`
    }
    if (options.distance && ["slide-up", "slide-right", "slide-left"].includes(options.effect || "slide-up")) {
      element.style.setProperty("--rv-dist", `${options.distance}px`)
    }
    if (options.threshold) {
      const customObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.revealElement(element, options)
              if (options.once !== false) {
                customObserver.unobserve(element)
                this.customObservers.delete(customObserver)
                customObserver.disconnect()
              }
            }
          })
        },
        {
          threshold: options.threshold,
          rootMargin: "0px 0px -10% 0px",
        },
      )
      this.customObservers.add(customObserver)
      customObserver.observe(element)
      return
    }

    element.style.willChange = "transform, opacity"

    this.elements.set(element, options)
    this.observer.observe(element)
  }

  unregister(element: HTMLElement) {
    if (this.observer) {
      this.observer.unobserve(element)
      this.elements.delete(element)
    }
    element.style.willChange = "auto"
    element.classList.remove("reveal-init", "reveal-in")
  }

  cleanup() {
    if (this.observer) {
      this.observer.disconnect()
      this.observer = null
    }
    this.customObservers.forEach((observer) => {
      observer.disconnect()
    })
    this.customObservers.clear()
    this.elements.clear()
    this.initialized = false
  }

  applyRevealAttributes(container: HTMLElement) {
    const selectors = [".hero", ".section", "h1", "h2", ".steps-title"]

    let delay = 0
    selectors.forEach((selector) => {
      const elements = container.querySelectorAll(selector)
      const limitedElements = Array.from(elements).slice(0, 10)
      limitedElements.forEach((el, index) => {
        const element = el as HTMLElement
        if (!element.hasAttribute("data-reveal") && !element.classList.contains("reveal-init")) {
          element.setAttribute("data-reveal", "slide-up")
          element.setAttribute("data-reveal-delay", `${delay + index * 80}`)
          this.registerFromAttributes(element)
        }
      })
      if (limitedElements.length > 0) {
        delay += limitedElements.length * 80
      }
    })
  }

  registerFromAttributes(element: HTMLElement) {
    const effect = (element.getAttribute("data-reveal") as RevealOptions["effect"]) || "slide-up"
    const delay = Number.parseInt(element.getAttribute("data-reveal-delay") || "0")
    const duration = Number.parseInt(element.getAttribute("data-reveal-duration") || "700")
    const distance = Number.parseInt(element.getAttribute("data-reveal-distance") || "24")
    const once = element.getAttribute("data-reveal-once") !== "false"
    const threshold = Number.parseFloat(element.getAttribute("data-reveal-threshold") || "0.2")

    element.setAttribute("data-reveal", effect)

    this.register(element, {
      effect,
      delay,
      duration,
      distance,
      once,
      threshold,
    })
  }
}

let scrollRevealManager: ScrollRevealManager | null = null

export function useScrollReveal() {
  const managerRef = useRef<ScrollRevealManager | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return

    if (!scrollRevealManager) {
      scrollRevealManager = new ScrollRevealManager()
    }
    managerRef.current = scrollRevealManager

    const timer = setTimeout(() => {
      if (managerRef.current) {
        managerRef.current.applyRevealAttributes(document.body)
      }
    }, 500)

    return () => {
      clearTimeout(timer)
      if (managerRef.current) {
        managerRef.current.cleanup()
      }
    }
  }, [])

  const register = useCallback((element: HTMLElement, options: RevealOptions = {}) => {
    managerRef.current?.register(element, options)
  }, [])

  const unregister = useCallback((element: HTMLElement) => {
    managerRef.current?.unregister(element)
  }, [])

  const registerFromAttributes = useCallback((element: HTMLElement) => {
    managerRef.current?.registerFromAttributes(element)
  }, [])

  return { register, unregister, registerFromAttributes }
}
