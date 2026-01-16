"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { translations, type Language } from "@/lib/i18n"

export default function Services() {
  const [language, setLanguage] = useState<Language>("en")
  const [mounted, setMounted] = useState(false)
  const t = translations[language]

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("language") as Language
    if (saved) setLanguage(saved)
  }, [])

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header language={language} onLanguageChange={handleLanguageChange} />

      {/* Creative Animated Header Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white py-24">
        {/* Floating animated shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-20 h-20 bg-[#c9a432]/10 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-[#c9a432]/15 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-[#c9a432]/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/3 right-1/3 w-12 h-12 bg-[#c9a432]/10 rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute bottom-20 right-10 w-18 h-18 bg-[#c9a432]/15 rounded-full animate-float" style={{ animationDelay: '0.5s' }}></div>
          
          {/* Geometric shapes */}
          <div className="absolute top-10 right-1/4 w-16 h-16 border-2 border-[#c9a432]/20 rotate-45 animate-spin-slow"></div>
          <div className="absolute bottom-40 left-1/3 w-20 h-20 border-2 border-[#c9a432]/15 rotate-12 animate-spin-slow" style={{ animationDelay: '3s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Animated title */}
            <h1 
              className="text-6xl md:text-7xl font-bold mb-6 text-[#c9a432] animate-fade-in-up"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              {t.services.title}
            </h1>
            
            {/* Animated subtitle */}
            <p className="text-xl md:text-2xl text-gray-700 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {t.services.subtitle}
            </p>

            {/* Service badges without icons */}
            <div className="flex justify-center gap-4 flex-wrap">
              {[
                { label: language === "en" ? "Spare Parts" : "スペアパーツ" },
                { label: language === "en" ? "Vehicles" : "車両" },
                { label: language === "en" ? "Machinery" : "機械" },
                { label: language === "en" ? "Solutions" : "ソリューション" }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white backdrop-blur-sm px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 border-[#c9a432]/30 hover:border-[#c9a432]"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${idx * 0.1 + 0.4}s forwards`,
                    opacity: 0
                  }}
                >
                  <span className="font-bold text-[#c9a432]">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Decorative line with animated dots */}
            <div className="mt-12 flex items-center justify-center gap-2">
              <div className="h-0.5 w-20 bg-gradient-to-r from-transparent to-[#c9a432]"></div>
              <div className="w-2 h-2 bg-[#c9a432] rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-[#c9a432]/70 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-[#c9a432] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              <div className="h-0.5 w-20 bg-gradient-to-l from-transparent to-[#c9a432]"></div>
            </div>
          </div>
        </div>

        {/* Wave decoration at bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#c9a432]/5 rounded-full blur-3xl animate-pulse-very-slow"></div>
          <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-[#c9a432]/5 rounded-full blur-3xl animate-pulse-very-slow" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: t.services.spareParts.title,
                desc: t.services.spareParts.description,
                image: "/images/spare.png",
              },
              {
                title: t.services.vehicles.title,
                desc: t.services.vehicles.description,
                image: "/images/vehicle.png",
              },
              {
                title: t.services.machinery.title,
                desc: t.services.machinery.description,
                image: "/images/machinery.png",
              },
              {
                title: t.services.customSolutions.title,
                desc: t.services.customSolutions.description,
                image: "/images/solutions.jpeg",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="group relative"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${idx * 0.15}s forwards`,
                  opacity: 0,
                }}
              >
                {/* Glowing background on hover */}
                <div className="absolute inset-0 bg-[#c9a432]/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Card */}
                <div className="relative border-2 border-[#c9a432]/20 rounded-2xl overflow-hidden hover:shadow-2xl hover:border-[#c9a432] transition-all duration-300 hover:-translate-y-2 bg-white">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      width={500}
                      height={300}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#c9a432]/20 to-transparent"></div>
                  </div>
                  <div className="p-8">
                    {/* Decorative top bar */}
                    <div className="w-16 h-1 bg-[#c9a432] mb-4 rounded-full"></div>
                    
                    <h3 className="text-2xl font-bold text-[#c9a432] mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
                      {service.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{service.desc}</p>

                    {/* Decorative bottom accent */}
                    <div className="mt-4 flex gap-2">
                      <div className="h-1 w-12 bg-[#c9a432] rounded"></div>
                      <div className="h-1 w-6 bg-[#c9a432]/60 rounded"></div>
                      <div className="h-1 w-3 bg-[#c9a432]/30 rounded"></div>
                    </div>
                  </div>

                  {/* Corner decorations */}
                  <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer language={language} />

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-very-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-pulse-very-slow {
          animation: pulse-very-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}