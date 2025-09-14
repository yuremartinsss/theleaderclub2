"use client"

import React, { useEffect, useRef } from "react"
import { useScrollReveal } from "@/hooks/useScrollReveal"

interface RevealProps {
  children: React.ReactNode
  as?: keyof React.JSX.IntrinsicElements
  effect?: "fade" | "slide-up" | "slide-right" | "slide-left" | "zoom"
  delay?: number
  duration?: number
  distance?: number
  once?: boolean
  threshold?: number
  stagger?: number
  className?: string
}

export function Reveal({
  children,
  as: Component = "div",
  effect = "slide-up",
  delay = 0,
  duration = 700,
  distance = 24,
  once = true,
  threshold = 0.2,
  stagger,
  className = "",
  ...props
}: RevealProps) {
  const elementRef = useRef<HTMLElement>(null)
  const { register } = useScrollReveal()

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    // Handle stagger for children
    if (stagger && stagger > 0) {
      const childrenElements = Array.from(element.children) as HTMLElement[]
      childrenElements.forEach((child, index) => {
        child.setAttribute("data-reveal", effect)
        child.setAttribute("data-reveal-delay", `${delay + index * stagger}`)
        child.setAttribute("data-reveal-duration", `${duration}`)
        child.setAttribute("data-reveal-distance", `${distance}`)
        child.setAttribute("data-reveal-once", `${once}`)
        child.setAttribute("data-reveal-threshold", `${threshold}`)
      })
    } else {
      // Register the main element
      register(element, {
        effect,
        delay,
        duration,
        distance,
        once,
        threshold,
      })
    }
  }, [register, effect, delay, duration, distance, once, threshold, stagger])

  return React.createElement(
    Component,
    {
      ref: elementRef,
      className,
      "data-reveal": effect,
      "data-reveal-delay": delay,
      "data-reveal-duration": duration,
      "data-reveal-distance": distance,
      "data-reveal-once": once,
      "data-reveal-threshold": threshold,
      ...props,
    },
    children,
  )
}
