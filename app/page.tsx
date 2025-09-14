"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Play, Key, Instagram, ChevronDown } from "lucide-react"
import { AutoSliderBanner } from "@/components/auto-slider-banner"
import { ProductCarousel } from "@/components/product-carousel"
import { ProductCarouselSecondary } from "@/components/product-carousel-secondary"
import { StepsLine } from "@/components/steps-line"
import { useState, useEffect } from "react"
import { CountryFlags } from "@/components/country-dropdown"
import { MasterCard } from "@/components/master-card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Reveal } from "@/components/Reveal"
import { VideoModal } from "@/components/video-modal"
import { NetworkingCommunity } from "@/components/networking-community"

export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isNavbarVisible, setIsNavbarVisible] = useState(false)
  const [selectedVideo, setSelectedVideo] = useState<{ videoId: string; title: string } | null>(null)
  const [isFaqOpen, setIsFaqOpen] = useState(false)
  const [openFaqItem, setOpenFaqItem] = useState<number | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsNavbarVisible(true)
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
    setIsMobileMenuOpen(false)
  }

  const faqData = [
    {
      question: "O que é o Liderança Club?",
      answer:
        "O Liderança Club é uma comunidade privada que conecta donos de lojas de roupas de todo o Brasil a fornecedores estratégicos e estratégias de crescimento avançadas. Nosso objetivo é acelerar o crescimento da sua loja, reduzindo erros, aumentando a lucratividade e garantindo que você tenha acesso às mesmas ferramentas usadas por grandes marcas.",
    },
    {
      question: "O que eu encontro dentro da comunidade?",
      answer:
        "Networking de alto nível: Grupo privado de networking pesado com diversos lojistas que faturam milhões por ano.\n\nMétodo de crescimento validado: estratégias de marketing e gestão que já geraram múltiplos 7 dígitos para lojas.\n\nConteúdo prático: Videoaulas gravadas e reuniões ao vivo mostrando como funciona uma loja de 7 dígitos na prática\n\nAplicativo Liderança: Aplicativo com atualizações diárias com novidades de todos os fornecedores privados da comunidade.\n\nSuporte contínuo: Suporte privado para tirar dúvidas, compartilhar resultados e receber insights.",
    },
    {
      question: "É apenas uma lista de fornecedores?",
      answer:
        "Não. Fornecedores são apenas o começo. Dentro do Liderança Club você aprende como vender mais, precificar corretamente, atrair clientes e escalar seu negócio com consistência. É um ecossistema completo para donos de lojas que querem se tornar referência no mercado.",
    },
    {
      question: "Serve para iniciantes?",
      answer:
        "Sim! O conteúdo é pensado para quem está começando ou para quem já tem loja e quer escalar para o próximo nível. Você pode começar do zero ou aplicar as estratégias para multiplicar os resultados que já tem.",
    },
    {
      question: "Terei acesso vitalício?",
      answer:
        "O acesso é anual. Enquanto a sua assinatura estiver ativa, você terá acesso completo ao conteúdo e aos contatos. O mercado muda rapidamente e nossa equipe mantém tudo sempre atualizado para você ter a melhor informação possível.",
    },
    {
      question: "Em quanto tempo verei resultados?",
      answer:
        "Depende do estágio atual da sua loja e do quanto você aplica. Muitos membros relatam resultados já nas primeiras semanas apenas aplicando o método e utilizando os contatos certos.",
    },
    {
      question: "Posso cancelar se não gostar?",
      answer:
        "Sim. Se em até 7 dias você sentir que o conteúdo não é para você, basta solicitar o cancelamento e seu investimento será devolvido.",
    },
  ]

  const toggleFaq = () => {
    console.log("[v0] toggleFaq called, current isFaqOpen:", isFaqOpen)
    setIsFaqOpen(!isFaqOpen)
    if (isFaqOpen) {
      console.log("[v0] Closing FAQ - resetting openFaqItem to null")
      setOpenFaqItem(null)
    }
    if (!isFaqOpen) {
      setTimeout(() => {
        const faqElement = document.getElementById("faq-section")
        if (faqElement) {
          faqElement.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      }, 100)
    }
  }

  const toggleFaqItem = (index: number) => {
    console.log("[v0] toggleFaqItem called with index:", index, "current openFaqItem:", openFaqItem)
    setOpenFaqItem(openFaqItem === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden font-inter">
      <header
        className={`absolute top-2 sm:top-3 md:top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] sm:w-[92%] md:w-[90%] max-w-[1240px] transition-all duration-300 ${
          isNavbarVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
        }`}
        style={{
          top: "clamp(6px, 1.5vh, 16px)",
        }}
      >
        <div
          className="bg-black/60 rounded-full border border-white/10 backdrop-blur-[12px]"
          style={{
            boxShadow: "0 10px 40px rgba(0,0,0,0.3), 0 2px 12px rgba(0,0,0,0.2)",
          }}
        >
          <div className="px-4 sm:px-6 md:px-8 lg:px-10 py-3 sm:py-4 md:py-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="md:hidden flex items-center gap-2 sm:gap-3">
                  <img src="/images/lideranca-logo.png" alt="Liderança Club" className="h-6 sm:h-7 w-auto" />
                </div>

                <nav className="hidden md:flex items-center gap-6 lg:gap-8">
                  <button
                    onClick={() => scrollToSection("depoimentos")}
                    className="text-white hover:text-white/80 transition-colors text-sm font-medium cursor-pointer"
                  >
                    Depoimentos
                  </button>
                  <button
                    onClick={() => scrollToSection("planos")}
                    className="text-white hover:text-white/80 transition-colors text-sm font-medium cursor-pointer"
                  >
                    Planos
                  </button>
                  <button
                    onClick={() => scrollToSection("suporte")}
                    className="text-white hover:text-white/80 transition-colors text-sm font-medium cursor-pointer"
                  >
                    Suporte
                  </button>
                </nav>
              </div>

              <div className="hidden md:flex items-center justify-center absolute left-1/2 transform -translate-x-1/2">
                <img src="/images/lideranca-logo.png" alt="Liderança Club" className="h-8 lg:h-10 w-auto" />
              </div>

              <div className="flex items-center">
                <div className="md:hidden">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white p-2 hover:bg-white/10 rounded-lg min-h-[44px] min-w-[44px]"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  >
                    {isMobileMenuOpen ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 6h16M4 12h16M4 18h16"
                        />
                      </svg>
                    )}
                  </Button>
                </div>

                <div className="hidden md:block">
                  <Button
                    className="bg-white text-black hover:bg-gray-100 rounded-full px-4 lg:px-6 py-2.5 lg:py-3 text-sm font-bold transition-all duration-300"
                    style={{
                      boxShadow: "0 6px 24px rgba(255,255,255,0.35)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = "0 8px 32px rgba(255,255,255,0.5)"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "0 6px 24px rgba(255,255,255,0.35)"
                    }}
                    onClick={() => window.open("https://members.theleaderclub.com.br", "_blank")}
                  >
                    <Key className="w-4 h-4 mr-2" />
                    ENTRAR
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-white/10 bg-black/70 backdrop-blur-[12px] rounded-b-3xl">
              <nav className="px-4 sm:px-5 py-4 flex flex-col gap-2">
                <button
                  onClick={() => scrollToSection("depoimentos")}
                  className="text-white hover:text-white/80 transition-colors text-center py-3 text-sm rounded-lg hover:bg-white/5 font-medium cursor-pointer min-h-[44px]"
                >
                  Depoimentos
                </button>
                <button
                  onClick={() => scrollToSection("planos")}
                  className="text-white hover:text-white/80 transition-colors text-center py-3 text-sm rounded-lg hover:bg-white/5 font-medium cursor-pointer min-h-[44px]"
                >
                  Planos
                </button>
                <button
                  onClick={() => scrollToSection("suporte")}
                  className="text-white hover:text-white/80 transition-colors text-center py-3 text-sm rounded-lg hover:bg-white/5 font-medium cursor-pointer min-h-[44px]"
                >
                  Suporte
                </button>
                <Button
                  className="bg-white text-black hover:bg-gray-100 rounded-full px-6 py-4 text-sm font-bold mx-2 mt-2 transition-all duration-300 min-h-[44px]"
                  style={{
                    boxShadow: "0 6px 24px rgba(255,255,255,0.35)",
                  }}
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    window.open("https://members.theleaderclub.com.br", "_blank")
                  }}
                >
                  <Key className="w-4 h-4 mr-2" />
                  ENTRAR
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <AutoSliderBanner />

      <div id="networking" className="networking-and-carousel-section relative">
        <div className="absolute top-0 left-0 right-0 h-16 sm:h-24 md:h-32 lg:h-40 bg-gradient-to-b from-black via-black/80 to-transparent z-10 pointer-events-none"></div>

        <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 md:h-40 lg:h-48 bg-gradient-to-t from-black via-black/80 to-transparent z-10 pointer-events-none"></div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
          <img
            src="/images/tech-globe.png"
            alt=""
            className="w-[140%] sm:w-[120%] md:w-[900px] lg:w-[1100px] xl:w-[1800px] h-auto opacity-20 sm:opacity-15"
            style={{
              filter: "brightness(1.3) contrast(1.2) drop-shadow(0 0 40px rgba(255,255,255,0.1))",
              objectFit: "contain",
              minWidth: "600px",
            }}
            loading="lazy"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20"
            style={{
              background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.3) 70%)",
            }}
          />
        </div>

        <section className="steps-section relative pt-4 sm:pt-2 md:pt-4 lg:pt-6 pb-1 px-3 sm:px-4 md:px-6 z-20">
          <div className="container mx-auto text-center relative">
            <Reveal effect="slide-up" delay={0} duration={800}>
              <h2
                className="steps-title text-2xl sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-4 sm:mb-2 text-balance leading-[1.1] tracking-[-0.02em] text-white relative max-w-4xl mx-auto px-2"
                style={{
                  textShadow: "0 4px 12px rgba(0,0,0,0.8), 0 2px 6px rgba(0,0,0,0.9)",
                  fontSize: "clamp(1.5rem, 5vw, 2.5rem)",
                }}
              >
                Networking que te conecta aos principais fornecedores do Brasil
              </h2>
            </Reveal>
          </div>
        </section>

        <Reveal effect="fade" delay={200} duration={600}>
          <div className="steps-container relative z-20">
            <StepsLine />
          </div>
        </Reveal>

        <Reveal effect="slide-up" delay={400} duration={700}>
          <div className="carousel-container relative z-20">
            <ProductCarousel />
          </div>
        </Reveal>
      </div>

      <Reveal effect="slide-up" delay={0} duration={700}>
        <section className="py-1 sm:py-2 px-3 sm:px-4 md:px-6 relative z-10">
          <div className="container mx-auto max-w-lg">
            <div className="text-center space-y-2 sm:space-y-3">
              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">Networking Global</h3>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white font-medium">
                  Fornecedores além do Brasil ao seu alcance
                </p>
              </div>
              <div className="pt-1 sm:pt-2">
                <CountryFlags onSelectCountry={(code) => console.log("Selected country:", code)} />
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal effect="zoom" delay={200} duration={800}>
        <section className="py-8 sm:py-10 md:py-12 px-3 sm:px-4 md:px-6 relative z-10">
          <div className="container mx-auto flex justify-center">
            <div className="relative">
              <div
                className="absolute inset-0 rounded-[32px]"
                style={{
                  background: "rgba(0,0,0,0.10)",
                  filter: "blur(180px)",
                  transform: "scale(1.2)",
                  zIndex: -1,
                }}
              />

              <div
                className="absolute -top-4 sm:-top-6 left-1/2 transform -translate-x-1/2 z-20"
                style={{
                  width: "50px",
                  height: "50px",
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.10)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.24), inset 0 1px 2px rgba(255,255,255,0.1)",
                }}
              >
                <div
                  className="absolute inset-[1px] rounded-full"
                  style={{
                    border: "1px solid rgba(255,255,255,0.22)",
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-white opacity-90"
                    >
                      <polygon points="3,11 22,2 13,21 11,13 3,11" />
                    </svg>
                  </div>
                </div>
              </div>

              <MasterCard />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal effect="slide-up" delay={0} duration={700}>
        <div className="carousel-container relative z-10">
          <ProductCarouselSecondary />
        </div>
      </Reveal>

      <Reveal effect="slide-up" delay={0} duration={700}>
        <section
          id="depoimentos"
          className="py-6 sm:py-8 md:py-12 lg:py-16 xl:py-20 px-3 sm:px-4 md:px-6 relative z-10"
        >
          <div
            className="absolute inset-0 flex justify-center items-start pointer-events-none z-0 overflow-hidden"
            aria-hidden="true"
            style={{ willChange: "opacity, transform" }}
          >
            <img
              src="/images/light-beam.png"
              alt=""
              className="w-[120%] sm:w-[1000px] md:w-[1400px] lg:w-[1800px] xl:w-[2200px] h-auto opacity-25 mix-blend-screen animate-breathe"
              style={{
                filter: "blur(12px)",
                maskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 60%, rgba(0,0,0,0.3) 85%, rgba(0,0,0,0) 100%), radial-gradient(ellipse at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0) 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 60%, rgba(0,0,0,0.3) 85%, rgba(0,0,0,0) 100%), radial-gradient(ellipse at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0) 100%)",
                transform: "translateY(-60px)",
              }}
              loading="lazy"
            />
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
                  style={{
                    left: `${20 + i * 8}%`,
                    top: `${30 + (i % 3) * 15}%`,
                    animationDelay: `${i * 0.8}s`,
                    animationDuration: `${4 + (i % 3)}s`,
                  }}
                />
              ))}
            </div>
          </div>
          <div className="container mx-auto relative z-10">
            <div className="text-center mb-2 sm:mb-3">
              <span className="text-white text-xs font-medium tracking-wider uppercase">DEPOIMENTOS</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-6xl font-bold text-center mb-3 sm:mb-4 md:mb-6 text-balance leading-tight tracking-[-0.01em] text-white">
              Estão falando de nós.
              <br />E bem.
            </h2>

            <div className="mt-4 sm:mt-6 md:mt-8 lg:mt-12 xl:mt-16 max-w-7xl mx-auto">
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                  slidesToScroll: 1,
                }}
                className="w-full"
              >
                <CarouselContent className="-ml-1 sm:-ml-2 md:-ml-4">
                  {[
                    {
                      name: "Kevyn Borges",
                      videoId: "T1mHCYyEKR8",
                      videoUrl: "https://youtube.com/shorts/T1mHCYyEKR8?feature=share",
                      testimonial:
                        "Desde que conheci ele começamos a trabalhar com produtos bem exclusivos e aumentamos as nossas vendas.",
                      membershipTime: "8 meses",
                    },
                    {
                      name: "João Vitor",
                      videoId: "IN3sF8CKa7c",
                      videoUrl: "https://youtube.com/shorts/IN3sF8CKa7c?feature=share",
                      testimonial:
                        "Depois que eu conheci a Liderança Club minha loja só decolou, e após atingir meus R$ 100 k minha visão mudou totalmente.",
                      membershipTime: "12 meses",
                    },
                    {
                      name: "David Sena",
                      videoId: "W6eUExSZXyw",
                      videoUrl: "https://youtube.com/shorts/W6eUExSZXyw?feature=share",
                      testimonial: "Graças a ele, a gente consegue oferecer o que há de melhor no mercado.",
                      membershipTime: "6 meses",
                    },
                    {
                      name: "Mateus Coelho",
                      videoId: "OjAWMUNgtT0",
                      videoUrl: "https://youtube.com/shorts/OjAWMUNgtT0?feature=share",
                      testimonial:
                        "Participar da comunidade do Yure pra mim fez toda a diferença. O que eu faria em um ano sozinho, fiz em 6 meses.",
                      membershipTime: "10 meses",
                    },
                    {
                      name: "Victor Barbosa",
                      videoId: "4w7LghCty_w",
                      videoUrl: "https://youtube.com/shorts/4w7LghCty_w?feature=share",
                      testimonial: "Tive acesso a fornecedores que nunca pensei em poder trabalhar.",
                      membershipTime: "4 meses",
                    },
                    {
                      name: "Walteno Alves",
                      videoId: "JGySpUkpF88",
                      videoUrl: "https://youtube.com/shorts/JGySpUkpF88?feature=share",
                      testimonial: "Em menos de 2 meses, minhas vendas dispararam, meu lucro também.",
                      membershipTime: "7 meses",
                    },
                    {
                      name: "Vitor Eugênio",
                      videoId: "y9Mx9NhlJkE",
                      videoUrl: "https://youtube.com/shorts/y9Mx9NhlJkE?feature=share",
                      testimonial:
                        "Sou aqui do Piaui. Minha loja vendia 2 a 3 mil no mês, e já estou chegando nos 10k todos os meses.",
                      membershipTime: "1 mês",
                    },
                  ].map((testimonial, i) => (
                    <CarouselItem
                      key={i}
                      className="pl-1 sm:pl-2 md:pl-4 basis-[98%] sm:basis-[90%] md:basis-1/2 lg:basis-1/3"
                    >
                      <Card
                        className="h-full rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02]"
                        style={{
                          background: "linear-gradient(135deg, #000000 0%, #0B0B0B 100%)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          boxShadow:
                            "inset 0 8px 16px rgba(255,255,255,0.15), inset 0 -8px 16px rgba(255,255,255,0.1), inset 0 4px 8px rgba(255,255,255,0.2), inset 0 -4px 8px rgba(255,255,255,0.12), inset 0 1px 2px rgba(255,255,255,0.25)",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.boxShadow =
                            "inset 0 12px 24px rgba(255,255,255,0.2), inset 0 -12px 24px rgba(255,255,255,0.15), inset 0 6px 12px rgba(255,255,255,0.25), inset 0 -6px 12px rgba(255,255,255,0.18), inset 0 1px 2px rgba(255,255,255,0.3)"
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.boxShadow =
                            "inset 0 8px 16px rgba(255,255,255,0.15), inset 0 -8px 16px rgba(255,255,255,0.1), inset 0 4px 8px rgba(255,255,255,0.2), inset 0 -4px 8px rgba(255,255,255,0.12), inset 0 1px 2px rgba(255,255,255,0.25)"
                        }}
                      >
                        {/* Making mobile cards use same horizontal layout as desktop */}
                        <div className="flex flex-row h-full min-h-[200px]">
                          <div className="flex-shrink-0 w-[120px] sm:w-[140px] md:w-[160px] lg:w-[180px] h-full">
                            <div className="p-2 sm:p-3 h-full">
                              <div
                                className="w-full h-full bg-gray-800 relative cursor-pointer group overflow-hidden rounded-xl mx-auto"
                                onClick={() =>
                                  setSelectedVideo({ videoId: testimonial.videoId, title: testimonial.name })
                                }
                                style={{
                                  aspectRatio: "9/16",
                                  maxHeight: "100%",
                                  width: "auto",
                                  maxWidth: "120px",
                                }}
                              >
                                <img
                                  src={`https://img.youtube.com/vi/${testimonial.videoId}/maxresdefault.jpg`}
                                  alt={testimonial.name}
                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                  onError={(e) => {
                                    e.currentTarget.src = `https://img.youtube.com/vi/${testimonial.videoId}/mqdefault.jpg`
                                  }}
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300">
                                    <Play className="w-4 h-4 sm:w-5 sm:h-5 text-black ml-1" fill="black" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex-1 min-w-0 px-3 sm:px-4 py-3 sm:py-4 flex flex-col justify-start gap-2">
                            <p
                              className="text-white text-xs sm:text-sm font-medium leading-relaxed hyphens-auto"
                              style={{
                                wordWrap: "break-word",
                                overflowWrap: "break-word",
                                lineHeight: "1.5",
                                maxWidth: "100%",
                              }}
                            >
                              "{testimonial.testimonial}"
                            </p>

                            <div
                              className="text-white text-sm sm:text-base font-bold mt-1"
                              style={{
                                wordWrap: "break-word",
                                overflowWrap: "break-word",
                              }}
                            >
                              {testimonial.name}
                            </div>

                            <div
                              className="flex items-center gap-2 text-xs text-white"
                              style={{
                                opacity: 0.9,
                                fontSize: "0.75rem",
                              }}
                            >
                              <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span>Membro LIDERANÇA há {testimonial.membershipTime}</span>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>

                <CarouselPrevious className="left-2 sm:left-4 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/80 hover:bg-black/90 border-white/20 text-white hover:text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:brightness-110">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </CarouselPrevious>
                <CarouselNext className="right-2 sm:right-4 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/80 hover:bg-black/90 border-white/20 text-white hover:text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:brightness-110">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </CarouselNext>
              </Carousel>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal effect="slide-up" delay={0} duration={700}>
        <NetworkingCommunity />
      </Reveal>

      <Reveal effect="slide-up" delay={0} duration={700}>
        <section id="planos" className="py-6 sm:py-8 md:py-12 lg:py-16 xl:py-20 px-3 sm:px-4 md:px-6 relative z-10">
          <div className="container mx-auto relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-6 sm:mb-8 md:mb-12">
                <div className="inline-block mb-3 sm:mb-4">
                  <span className="text-white text-xs font-medium tracking-wider uppercase">The Leader</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-[-0.02em] text-balance">
                  Yure Martins
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-start">
                <div className="relative order-1 md:order-1 block md:hidden">
                  <div
                    className="relative rounded-2xl sm:rounded-3xl overflow-hidden max-w-sm mx-auto"
                    style={{
                      background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
                      backdropFilter: "blur(20px)",
                      WebkitBackdropFilter: "blur(20px)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      boxShadow: "0 20px 60px rgba(0,0,0,0.3), inset 0 1px 2px rgba(255,255,255,0.1)",
                    }}
                  >
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20PLZ%20%289%29-Y8XN3UMH8yeP1FuIbxd5AMxPxqfPs8.png"
                      alt="Yure Martins"
                      className="w-full h-[280px] sm:h-[320px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                </div>

                <div className="relative order-2 md:order-1 hidden md:block">
                  <div
                    className="relative rounded-2xl sm:rounded-3xl overflow-hidden"
                    style={{
                      background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
                      backdropFilter: "blur(20px)",
                      WebkitBackdropFilter: "blur(20px)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      boxShadow: "0 20px 60px rgba(0,0,0,0.3), inset 0 1px 2px rgba(255,255,255,0.1)",
                    }}
                  >
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LOGO%20PLZ%20%289%29-Y8XN3UMH8yeP1FuIbxd5AMxPxqfPs8.png"
                      alt="Yure Martins"
                      className="w-full h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                </div>

                <div className="space-y-4 sm:space-y-6 order-2 md:order-2">
                  <div className="space-y-3 sm:space-y-4">
                    <p className="text-white text-sm sm:text-base md:text-lg leading-relaxed font-medium">
                      Fundador do <span className="text-white font-bold">LIDERANÇA CLUB</span>, a comunidade privada que
                      conecta os principais donos de lojas de roupas do Brasil e revela os bastidores do mercado para
                      quem quer jogar no nível mais alto.
                    </p>

                    <p className="text-white text-xs sm:text-sm md:text-base leading-relaxed">
                      Com mais de 7 anos vivendo o mercado de vestuário e acessórios, ajudo milhares de empresários a
                      escalar seus negócios com acesso direto a fornecedores premium, contatos estratégicos de alto
                      valor e estratégias pouco exploradas, as mesmas que me fazem faturar milhões com minha própria
                      loja.
                    </p>

                    <p className="text-white text-xs sm:text-sm md:text-base leading-relaxed">
                      Minha missão é quebrar o monopólio de informação, democratizar o acesso às melhores fontes do
                      mercado e criar uma rede global de empreendedores que se apoiam e crescem juntos. Aqui, ninguém
                      joga pequeno: o objetivo é transformar lojistas comuns em empresários que faturam alto de forma
                      previsível e sustentável.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-3 sm:pt-4">
                    <div
                      className="text-center p-3 sm:p-4 rounded-xl sm:rounded-2xl"
                      style={{
                        background: "rgba(0,0,0,0.4)",
                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1">3000+</div>
                      <div className="text-xs sm:text-sm text-white font-medium">Membros Ativos</div>
                    </div>
                    <div
                      className="text-center p-3 sm:p-4 rounded-xl sm:rounded-2xl"
                      style={{
                        background: "rgba(0,0,0,0.4)",
                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1">3+</div>
                      <div className="text-xs sm:text-sm text-white font-medium">Países Conectados</div>
                    </div>
                  </div>

                  <div className="pt-3 sm:pt-4">
                    <Button
                      className="w-full sm:w-auto bg-white text-black hover:bg-gray-100 rounded-full px-6 sm:px-8 py-4 sm:py-5 text-sm sm:text-base font-bold transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.5)] min-h-[44px]"
                      onClick={() => {
                        console.log("[v0] QUERO TER ACESSO button clicked - scrolling to plans")
                        scrollToSection("plano-anual")
                      }}
                    >
                      QUERO TER ACESSO →
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal effect="zoom" delay={0} duration={800}>
        <section id="plano-anual" className="py-6 sm:py-8 md:py-12 lg:py-16 xl:py-20 px-3 sm:px-4 md:px-6 relative">
          <div className="container mx-auto text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-center mb-3 sm:mb-4 md:mb-6 lg:mb-8 tracking-[-0.01em] text-white">
              Compre sua chave de acesso
            </h2>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-white mb-6 sm:mb-8 md:mb-12 lg:mb-16 max-w-4xl mx-auto leading-[1.4] font-medium">
              Ao comprar sua chave de acesso, automaticamente você receberá o direito de entrar nos grupos, além de
              acesso ao software e à área de membros.
            </p>

            <div className="relative flex justify-center">
              <div
                className="absolute inset-0 flex justify-center items-center pointer-events-none z-0"
                style={{
                  transform: "translateY(80%)",
                }}
              >
                <img
                  src="/images/abstract-gradient.webp"
                  alt=""
                  className="w-full max-w-lg h-auto opacity-40 mix-blend-screen"
                  style={{
                    filter: "blur(2px) brightness(1.2)",
                    maxHeight: "600px",
                    objectFit: "contain",
                    transform: "scale(1.4)",
                  }}
                  loading="lazy"
                />
              </div>

              <Card
                className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl mx-auto bg-black border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 relative z-10"
                style={{
                  boxShadow:
                    "inset 0 8px 16px rgba(255,255,255,0.15), inset 0 -8px 16px rgba(255,255,255,0.1), inset 0 4px 8px rgba(255,255,255,0.2), inset 0 -4px 8px rgba(255,255,255,0.12), inset 0 1px 2px rgba(255,255,255,0.25)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "inset 0 12px 24px rgba(255,255,255,0.2), inset 0 -12px 24px rgba(255,255,255,0.15), inset 0 6px 12px rgba(255,255,255,0.25), inset 0 -6px 12px rgba(255,255,255,0.18), inset 0 2px 4px rgba(255,255,255,0.3)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow =
                    "inset 0 8px 16px rgba(255,255,255,0.15), inset 0 -8px 16px rgba(255,255,255,0.1), inset 0 4px 8px rgba(255,255,255,0.2), inset 0 -4px 8px rgba(255,255,255,0.12), inset 0 1px 2px rgba(255,255,255,0.25)"
                }}
              >
                <div className="mb-4 sm:mb-6 md:mb-8">
                  <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4 md:mb-6 tracking-[-0.01em] text-white">
                    CHAVE ANUAL
                  </h3>
                  <div className="w-24 h-32 sm:w-32 sm:h-40 md:w-40 md:h-48 lg:w-48 lg:h-60 xl:w-56 xl:h-72 mx-auto mb-4 sm:mb-6 md:mb-8 relative">
                    <img
                      src="/images/access-key-3d.png"
                      alt="Chave de Acesso Liderança Club"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <div className="text-left space-y-1.5 sm:space-y-2 md:space-y-3 lg:space-y-4 mb-3 sm:mb-4 md:mb-6 lg:mb-8">
                  <div className="text-xs sm:text-sm text-white font-medium leading-[1.4]">
                    Acesso à área de membros por um ano
                  </div>
                  <div className="text-xs sm:text-sm text-white font-medium leading-[1.4]">
                    Acesso ao grupo exclusivo no WhatsApp por um ano
                  </div>
                  <div className="text-xs sm:text-sm text-white font-medium leading-[1.4]">
                    Acesso as mentorias ao vivo por um ano
                  </div>
                  <div className="text-xs sm:text-sm text-white font-medium leading-[1.4]">
                    Acesso a mais de 100 fornecedores do Brasil, Peru e China por um ano
                  </div>
                  <div className="text-xs sm:text-sm text-white font-medium leading-[1.4]">
                    Acesso ao aplicativo com atualização diária das novidades dos fornecedores por um ano
                  </div>
                </div>
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3 md:mb-4 lg:mb-6 tracking-[-0.01em] text-white">
                  R$ 297/ANO
                </div>
                <Button
                  className="w-full bg-white text-black hover:bg-gray-100 rounded-full py-4 sm:py-5 text-sm sm:text-base font-bold transition-all min-h-[44px] touch-manipulation"
                  onClick={() => {
                    console.log("[v0] FAZER PARTE button clicked - redirecting to checkout")
                    window.open("https://lastlink.com/p/C54908ADC/checkout-payment", "_blank")
                  }}
                >
                  FAZER PARTE
                </Button>
              </Card>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal effect="slide-up" delay={0} duration={700}>
        <section className="py-6 sm:py-8 md:py-12 lg:py-16 xl:py-20 px-3 sm:px-4 md:px-6 relative z-10">
          <div className="container mx-auto text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4 tracking-[-0.01em]">
              Ficou alguma dúvida?
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-white/80 max-w-2xl mx-auto mb-6 sm:mb-8 md:mb-12">
              Você pode visitar nossa página de Perguntas Frequentes ou falar diretamente com nosso suporte
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 justify-center max-w-2xl mx-auto">
              <Button
                className="bg-white text-black hover:bg-gray-100 rounded-full px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all min-h-[44px] touch-manipulation flex-1 sm:flex-none"
                onClick={toggleFaq}
              >
                PERGUNTAS FREQUENTES →
              </Button>
              <Button
                className="bg-white text-black hover:bg-gray-100 rounded-full px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all min-h-[44px] touch-manipulation flex-1 sm:flex-none"
                onClick={() => {
                  console.log("[v0] FALAR COM SUPORTE button clicked - redirecting to WhatsApp")
                  window.open("https://api.whatsapp.com/send?phone=5548988324482", "_blank")
                }}
              >
                FALAR COM SUPORTE →
              </Button>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal effect="slide-up" delay={0} duration={500}>
        <section
          id="faq-section"
          className={`transition-all duration-500 ${
            isFaqOpen
              ? "opacity-100 visible py-6 sm:py-8 md:py-12 lg:py-16 px-3 sm:px-4 md:px-6 mb-8 sm:mb-12 md:mb-16 lg:mb-20"
              : "opacity-0 invisible max-h-0 overflow-hidden py-0 px-0 mb-0"
          }`}
        >
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-6 sm:mb-8 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4 tracking-[-0.01em]">
                Perguntas Frequentes
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-white/80 max-w-2xl mx-auto">
                Encontre respostas para as dúvidas mais comuns sobre o Liderança Club
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {faqData.map((faq, index) => (
                <Card
                  key={index}
                  className="bg-black border-white/10 rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/20"
                  style={{
                    boxShadow: "inset 0 4px 8px rgba(255,255,255,0.1), inset 0 -4px 8px rgba(255,255,255,0.05)",
                  }}
                >
                  <button
                    className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between hover:bg-white/5 transition-colors min-h-[44px]"
                    onClick={() => {
                      console.log("[v0] toggleFaqItem called with index:", index, "current openFaqItem:", openFaqItem)
                      toggleFaqItem(index)
                    }}
                  >
                    <h3 className="text-xs sm:text-sm md:text-base font-semibold text-white pr-3 sm:pr-4">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-white/70 transition-transform duration-300 flex-shrink-0 ${
                        openFaqItem === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openFaqItem === index && (
                    <div className="px-4 sm:px-6 pb-4 sm:pb-5">
                      <div className="pt-2 border-t border-white/10">
                        <p className="text-xs sm:text-sm text-white/90 leading-relaxed whitespace-pre-line">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>

            <div className="text-center mt-6 sm:mt-8 md:mt-12">
              <Button
                className="bg-white text-black hover:bg-gray-100 rounded-full px-4 sm:px-6 py-3 sm:py-4 text-sm font-semibold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all min-h-[44px]"
                onClick={toggleFaq}
              >
                Fechar FAQ
              </Button>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal effect="fade" delay={0} duration={600}>
        <footer id="suporte" className="py-6 sm:py-8 md:py-12 lg:py-16 px-3 sm:px-4 md:px-6 border-t border-white/10">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-4 sm:mb-6 md:mb-8 lg:mb-12">
              <div className="sm:col-span-2 md:col-span-1">
                <div className="flex items-center gap-2 mb-2 sm:mb-3 md:mb-4">
                  <img
                    src="/images/lideranca-logo.png"
                    alt="Liderança Club"
                    className="h-4 sm:h-5 md:h-6 lg:h-8 w-auto"
                  />
                </div>
                <div className="text-xs text-white space-y-1 leading-[1.4] font-medium">
                  <div>LIDERANCA CLUB 2025 ©</div>
                  <div>Todos os direitos reservados.</div>
                  <div className="mt-2 sm:mt-3 md:mt-4">
                    CNPJ: 45.536.373/0001-10, com sede na
                    <br />
                    Avenida Jorge Lacerda, 1983, Loja 01, Florianópolis, Santa Catarina.
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-bold mb-1.5 sm:mb-2 md:mb-3 lg:mb-4 text-xs sm:text-sm md:text-base tracking-[-0.01em] text-white">
                  LINKS
                </h4>
                <div className="space-y-1 sm:space-y-1.5 md:space-y-2 text-xs text-white font-medium leading-[1.4]">
                  <div>Termo de Adesão</div>
                  <div>Política de Privacidade</div>
                </div>
              </div>
              <div>
                <h4 className="font-bold mb-1.5 sm:mb-2 md:mb-3 lg:mb-4 text-xs sm:text-sm md:text-base tracking-[-0.01em] text-white">
                  CLUB
                </h4>
                <div className="space-y-1 sm:space-y-1.5 md:space-y-2 text-xs text-white font-medium leading-[1.4]">
                  <div>Entrar</div>
                  <div>Perguntas Frequentes</div>
                </div>
              </div>
              <div>
                <h4 className="font-bold mb-1.5 sm:mb-2 md:mb-3 lg:mb-4 text-xs sm:text-sm md:text-base tracking-[-0.01em] text-white">
                  CANAIS
                </h4>
                <div className="space-y-1 sm:space-y-1.5 md:space-y-2 text-xs text-white font-medium leading-[1.4]">
                  <div>Suporte</div>
                  <div>Instagram</div>
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-2 sm:gap-3 md:gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm shadow-[0_0_20px_rgba(255,255,255,0.2)] w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 min-h-[44px] min-w-[44px]"
                onClick={() => window.open("https://instagram.com/theleaderyure", "_blank")}
              >
                <Instagram className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
              </Button>
            </div>
          </div>
        </footer>
      </Reveal>

      <VideoModal
        isOpen={selectedVideo !== null}
        onClose={() => setSelectedVideo(null)}
        videoId={selectedVideo?.videoId || ""}
        title={selectedVideo?.title || ""}
      />
    </div>
  )
}
