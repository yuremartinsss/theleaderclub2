"use client"

import Image from "next/image"

export function NetworkingCommunity() {
  const benefits = [
    {
      title: "Acesso a área de membros privada do Liderança Club",
      image: "/images/networking-card-1.png",
    },
    {
      title: "Aplicativo com atualizações diárias dos lançamentos dos fornecedores",
      image: "/images/networking-card-2.png",
    },
    {
      title: "Desburocratização no acesso as marcas 100% originais",
      image: "/images/networking-card-3.png",
    },
    {
      title: "Grupo no WhatsApp",
      image: "/images/networking-card-4.png",
    },
    {
      title: "Mentorias ao vivo mensais",
      image: "/images/networking-card-5.png",
    },
    {
      title: "Suporte privado no WhatsApp",
      image: "/images/networking-card-6.png",
    },
  ]

  return (
    <section className="py-8 sm:py-12 md:py-20 px-4 sm:px-6 relative z-10">
      <div className="container mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4 tracking-[-0.02em] text-balance leading-tight">
            Conecte-se com os maiores.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl mx-auto mb-12 md:mb-16">
          {benefits.map((benefit, index) => (
            <article key={index} className="group isolate">
              <div className="relative overflow-hidden rounded-t-2xl bg-[#0B0B0B] ring-1 ring-white/5 shadow-[0_0_0_1px_rgb(255_255_255/0.04)_inset] aspect-[18/10]">
                <Image
                  src={benefit.image || "/placeholder.svg"}
                  alt={benefit.title}
                  fill
                  className="absolute inset-0 w-full h-full object-cover object-center scale-110 transition-transform duration-700 ease-out group-hover:scale-[1.13]"
                  loading="lazy"
                  quality={75}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              <footer className="bg-gradient-to-r from-black/90 to-black/80 backdrop-blur-sm border border-white/10 border-t-0 rounded-b-2xl px-5 py-4 -mt-0">
                <h3 className="text-white text-[17px] md:text-[18px] font-semibold leading-tight line-clamp-2 [text-wrap:balance]">
                  {benefit.title}
                </h3>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
