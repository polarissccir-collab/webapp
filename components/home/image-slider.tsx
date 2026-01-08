"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Pause, Play, Maximize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/contexts/language-context"

const slides = [
  {
    id: 1,
    image: "/futuristic-technology-abstract-blue-cyan-neon.jpg",
    title: { en: "Innovation", fa: "نوآوری" },
    subtitle: { en: "Leading the future of technology", fa: "پیشرو در آینده فناوری" },
  },
  {
    id: 2,
    image: "/data-analytics-dashboard-dark-mode-purple.jpg",
    title: { en: "Analytics", fa: "تحلیل داده" },
    subtitle: { en: "Data-driven decisions", fa: "تصمیمات مبتنی بر داده" },
  },
  {
    id: 3,
    image: "/cloud-computing-network-teal-green-abstract.jpg",
    title: { en: "Cloud", fa: "ابری" },
    subtitle: { en: "Scalable infrastructure", fa: "زیرساخت مقیاس‌پذیر" },
  },
  {
    id: 4,
    image: "/digital-transformation-futuristic-gradient.jpg",
    title: { en: "Transform", fa: "تحول" },
    subtitle: { en: "Digital transformation journey", fa: "سفر تحول دیجیتال" },
  },
  {
    id: 5,
    image: "/ai-neural-network-abstract-cyan-pink.jpg",
    title: { en: "AI Future", fa: "آینده هوش مصنوعی" },
    subtitle: { en: "Intelligent automation", fa: "اتوماسیون هوشمند" },
  },
]

export function ImageSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const { language, dir } = useLanguage()

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index)
  }, [])

  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [nextSlide, isPlaying])

  return (
    <div
      className="relative w-full h-full rounded-3xl overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Outer glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-30 blur-xl rounded-3xl animate-pulse" />

      {/* Main container */}
      <div className="relative w-full h-full rounded-3xl overflow-hidden border border-border/50 bg-card">
        {/* Animated border */}
        <div className="absolute inset-0 rounded-3xl gradient-border pointer-events-none z-10" />

        {/* Slides */}
        <div className="relative w-full h-full">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={cn(
                "absolute inset-0 transition-all duration-1000 ease-out",
                index === currentSlide
                  ? "opacity-100 scale-100"
                  : index === (currentSlide - 1 + slides.length) % slides.length
                    ? "opacity-0 scale-105 -translate-x-full"
                    : "opacity-0 scale-95 translate-x-full",
              )}
            >
              <Image
                src={slide.image || "/placeholder.svg"}
                alt={slide.title[language]}
                fill
                className="object-cover"
                priority={index === 0}
              />

              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />

              {/* Content */}
              <div
                className={cn(
                  "absolute bottom-16 px-12 transition-all duration-700 delay-200",
                  dir === "rtl" ? "right-0 text-right" : "left-0 text-left",
                  index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0",
                )}
              >
                <div className="inline-block px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 mb-4">
                  <span className="text-sm font-medium text-primary">{`0${index + 1} / 0${slides.length}`}</span>
                </div>
                <h3 className="text-6xl font-bold mb-3 text-shadow">
                  <span className="text-gradient">{slide.title[language]}</span>
                </h3>
                <p className="text-xl text-muted-foreground text-shadow max-w-lg">{slide.subtitle[language]}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <Button
          variant="secondary"
          size="icon"
          onClick={dir === "rtl" ? nextSlide : prevSlide}
          className={cn(
            "absolute top-1/2 -translate-y-1/2 z-20 h-14 w-14 rounded-full glass hover:bg-white/20 transition-all duration-300",
            "opacity-0 group-hover:opacity-100",
            dir === "rtl" ? "right-6 group-hover:right-8" : "left-6 group-hover:left-8",
          )}
        >
          <ChevronLeft className="h-7 w-7" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          onClick={dir === "rtl" ? prevSlide : nextSlide}
          className={cn(
            "absolute top-1/2 -translate-y-1/2 z-20 h-14 w-14 rounded-full glass hover:bg-white/20 transition-all duration-300",
            "opacity-0 group-hover:opacity-100",
            dir === "rtl" ? "left-6 group-hover:left-8" : "right-6 group-hover:right-8",
          )}
        >
          <ChevronRight className="h-7 w-7" />
        </Button>

        {/* Controls Bar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-6 z-20 glass px-6 py-3 rounded-full">
          {/* Play/Pause */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsPlaying(!isPlaying)}
            className="h-10 w-10 rounded-full hover:bg-white/10"
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </Button>

          {/* Progress Dots */}
          <div className="flex gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className="relative h-2 rounded-full overflow-hidden bg-muted/50 transition-all duration-500"
                style={{ width: index === currentSlide ? "48px" : "8px" }}
              >
                {index === currentSlide && (
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                    style={{
                      animation: isPlaying ? "progressBar 5s linear forwards" : "none",
                    }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Fullscreen */}
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-white/10">
            <Maximize2 className="h-5 w-5" />
          </Button>
        </div>

        {/* Thumbnail strip */}
        <div
          className={cn(
            "absolute top-6 flex gap-2 z-20 transition-all duration-500",
            dir === "rtl" ? "left-6" : "right-6",
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4",
          )}
        >
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(index)}
              className={cn(
                "relative w-16 h-12 rounded-lg overflow-hidden transition-all duration-300",
                index === currentSlide ? "ring-2 ring-primary scale-110" : "opacity-60 hover:opacity-100",
              )}
            >
              <Image
                src={slide.image || "/placeholder.svg"}
                alt={slide.title[language]}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes progressBar {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  )
}
