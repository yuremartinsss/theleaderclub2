"use client"

interface Country {
  code: string
  name: string
  flag: string
}

const countries: Country[] = [
  { code: "BR", name: "Brasil", flag: "/flags/brazil-flag.png" },
  { code: "CN", name: "China", flag: "/flags/china-flag.png" },
  { code: "PE", name: "Peru", flag: "/flags/peru-flag.png" },
  { code: "PY", name: "Paraguai", flag: "/flags/paraguay-flag.png" },
]

interface CountryFlagsProps {
  onSelectCountry?: (code: string) => void
}

export function CountryFlags({ onSelectCountry }: CountryFlagsProps) {
  const handleFlagClick = (country: Country) => {
    onSelectCountry?.(country.code)
  }

  return (
    <div className="flex items-center justify-center gap-4 sm:gap-6">
      {countries.map((country) => (
        <button
          key={country.code}
          className="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white/20 bg-black/40 backdrop-blur-sm hover:border-white/40 hover:bg-white/5 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
          onClick={() => handleFlagClick(country)}
          title={country.name}
          aria-label={`Selecionar ${country.name}`}
        >
          <img
            src={country.flag || "/placeholder.svg"}
            alt={`${country.name} flag`}
            className="w-full h-full object-cover rounded-full"
            style={{
              filter: "saturate(0.9) brightness(0.95)",
            }}
          />

          {/* Premium glow effect on hover */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>
      ))}
    </div>
  )
}
