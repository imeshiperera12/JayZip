"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import Image from "next/image"
import { translations, type Language } from "@/lib/i18n"

export default function Home() {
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

      {/* Animated Lines Background - Applied to everything except hero */}
      <div className="lines">
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
      </div>

      {/* Hero Section - Animated Banner */}
      <section className="relative overflow-hidden py-20 md:py-28" style={{ zIndex: 10 }}>
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-animation"></div>

        {/* Wave animations */}
        <div className="wave wave-1"></div>
        <div className="wave wave-2"></div>
        <div className="wave wave-3"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-fade-in-up">
              <h1
                className="text-5xl md:text-6xl font-bold text-[#c9a432] mb-5 drop-shadow-sm"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                {t.home.title}
              </h1>
              <p className="text-xl md:text-2xl text-[#c9a432] font-semibold mb-4 animate-fade-in-up drop-shadow-sm" style={{ animationDelay: '0.2s' }}>
                {t.home.subtitle}
              </p>
              <p className="text-lg text-gray-800 mb-8 max-w-2xl mx-auto animate-fade-in-up drop-shadow-sm" style={{ animationDelay: '0.4s' }}>
                {t.home.description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <Link
                  href="/contact"
                  className="bg-[#c9a432] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  {t.home.cta}
                </Link>
                <Link
                  href="/services"
                  className="bg-white text-[#c9a432] border-2 border-[#c9a432] px-8 py-3 rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  {language === "en" ? "Explore Services" : "サービスを見る"}
                </Link>
              </div>

              {/* Decorative elements */}
              <div className="flex items-center justify-center gap-3 mt-10 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                <div className="h-1 w-20 bg-gradient-to-r from-transparent to-[#c9a432]"></div>
                <div className="w-3 h-3 bg-[#c9a432] rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-[#c9a432]/70 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-3 h-3 bg-[#c9a432] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                <div className="h-1 w-20 bg-gradient-to-l from-transparent to-[#c9a432]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 80L60 73C120 67 240 53 360 47C480 40 600 40 720 43C840 47 960 53 1080 57C1200 60 1320 60 1380 60L1440 60V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0V80Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Logo Video Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#c9a432]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#c9a432]/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-md mx-auto text-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-[#c9a432]/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden shadow-lg border-4 border-[#c9a432]/30 group-hover:border-[#c9a432] transition-all duration-500 group-hover:scale-105">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="/images/HomeV.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#c9a432]/5 rounded-full blur-3xl animate-pulse-very-slow"></div>
          <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-[#c9a432]/5 rounded-full blur-3xl animate-pulse-very-slow" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 
              className="text-5xl md:text-6xl font-bold mb-4 text-[#c9a432] animate-fade-in-up"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              {language === "en" ? "Why Choose Us" : "なぜ私たちを選ぶのか"}
            </h2>
            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="h-1 w-20 bg-gradient-to-r from-transparent to-[#c9a432]"></div>
              <div className="w-3 h-3 bg-[#c9a432] rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-[#c9a432]/70 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-3 h-3 bg-[#c9a432] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              <div className="h-1 w-20 bg-gradient-to-l from-transparent to-[#c9a432]"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: t.home.features.quality.title, desc: t.home.features.quality.description },
              { title: t.home.features.reliability.title, desc: t.home.features.reliability.description },
              { title: t.home.features.compliance.title, desc: t.home.features.compliance.description },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group relative"
                style={{
                  animation: `fadeInUp 0.8s ease-out ${idx * 0.2 + 0.3}s forwards`,
                  opacity: 0,
                }}
              >
                <div className="absolute inset-0 bg-[#c9a432]/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-[#c9a432]/20 hover:border-[#c9a432] hover:-translate-y-3">
                  <div className="w-16 h-1 bg-[#c9a432] mb-6 rounded-full"></div>
                  
                  <h3 className="text-3xl font-bold text-[#c9a432] mb-4 text-center" style={{ fontFamily: "Playfair Display, serif" }}>
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-700 text-center leading-relaxed">
                    {feature.desc}
                  </p>

                  <div className="mt-6 flex justify-center gap-1">
                    <div className="w-2 h-2 bg-[#c9a432] rounded-full"></div>
                    <div className="w-2 h-2 bg-[#c9a432]/60 rounded-full"></div>
                    <div className="w-2 h-2 bg-[#c9a432]/30 rounded-full"></div>
                  </div>

                  <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 
              className="text-5xl md:text-6xl font-bold mb-4 text-[#c9a432] animate-fade-in-up"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              {language === "en" ? "Our Services" : "私たちのサービス"}
            </h2>
            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="h-1 w-20 bg-gradient-to-r from-transparent to-[#c9a432]"></div>
              <div className="w-3 h-3 bg-[#c9a432] rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-[#c9a432]/70 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-3 h-3 bg-[#c9a432] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              <div className="h-1 w-20 bg-gradient-to-l from-transparent to-[#c9a432]"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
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
                  animation: `fadeInUp 0.6s ease-out ${idx * 0.15 + 0.3}s forwards`,
                  opacity: 0,
                }}
              >
                <div className="absolute inset-0 bg-[#c9a432]/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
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
                    <div className="w-16 h-1 bg-[#c9a432] mb-4 rounded-full"></div>
                    
                    <h3 className="text-2xl font-bold text-[#c9a432] mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
                      {service.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{service.desc}</p>

                    <div className="mt-4 flex gap-2">
                      <div className="h-1 w-12 bg-[#c9a432] rounded"></div>
                      <div className="h-1 w-6 bg-[#c9a432]/60 rounded"></div>
                      <div className="h-1 w-3 bg-[#c9a432]/30 rounded"></div>
                    </div>
                  </div>

                  <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block bg-[#c9a432] text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              {language === "en" ? "View All Services" : "すべてのサービスを見る"}
            </Link>
          </div>
        </div>
      </section>

      {/* Our Brand Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#c9a432]/5 rounded-full blur-3xl animate-pulse-very-slow"></div>
          <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-[#c9a432]/5 rounded-full blur-3xl animate-pulse-very-slow" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 
              className="text-5xl md:text-6xl font-bold mb-4 text-[#c9a432] animate-fade-in-up"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              {language === "en" ? "Our Brand" : "私たちのブランド"}
            </h2>
            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="h-1 w-20 bg-gradient-to-r from-transparent to-[#c9a432]"></div>
              <div className="w-3 h-3 bg-[#c9a432] rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-[#c9a432]/70 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-3 h-3 bg-[#c9a432] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              <div className="h-1 w-20 bg-gradient-to-l from-transparent to-[#c9a432]"></div>
            </div>
          </div>

          <div className="flex justify-center">
            {/* Single Brand Logo */}
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.3s forwards', opacity: 0 }}
            >
              <div className="absolute inset-0 bg-[#c9a432]/10 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative w-64 h-64 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-[#c9a432]/20 hover:border-[#c9a432] hover:-translate-y-3 flex items-center justify-center p-10">
                <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
                  {/* Add your brand logo here */}
                  <span className="text-gray-400 text-sm">Brand Logo</span>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 border-t-2 border-r-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
                <div className="absolute bottom-4 left-4 w-10 h-10 border-b-2 border-l-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <Footer language={language} />

      <style jsx>{`
        /* Animated Lines Background */
        .lines {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 100%;
          margin: auto;
          width: 90vw;
          display: flex;
          justify-content: space-between;
          pointer-events: none;
          z-index: 1;
        }

        .line {
          position: relative;
          width: 1px;
          height: 100%;
          overflow: hidden;
        }

        .line::after {
          content: '';
          display: block;
          position: absolute;
          height: 15vh;
          width: 100%;
          top: -50%;
          left: 0;
          animation: drop 15s 0s infinite;
          animation-fill-mode: forwards;
          animation-timing-function: cubic-bezier(0.4, 0.26, 0, 0.97);
        }

        /* Yellow/Gold shades for each line - variations of #c9a432 */
        .line:nth-child(1)::after {
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #c9a432 75%, #c9a432 100%);
          animation-delay: 0.5s;
        }

        .line:nth-child(2)::after {
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #d4b03f 75%, #d4b03f 100%);
          animation-delay: 2s;
        }

        .line:nth-child(3)::after {
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #b89628 75%, #b89628 100%);
          animation-delay: 3.5s;
        }

        .line:nth-child(4)::after {
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #e0c050 75%, #e0c050 100%);
          animation-delay: 5s;
        }

        .line:nth-child(5)::after {
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #c9a432 75%, #c9a432 100%);
          animation-delay: 6.5s;
        }

        .line:nth-child(6)::after {
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #a88920 75%, #a88920 100%);
          animation-delay: 8s;
        }

        .line:nth-child(7)::after {
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #d4b03f 75%, #d4b03f 100%);
          animation-delay: 9.5s;
        }

        .line:nth-child(8)::after {
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #c9a432 75%, #c9a432 100%);
          animation-delay: 11s;
        }

        .line:nth-child(9)::after {
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #b89628 75%, #b89628 100%);
          animation-delay: 12.5s;
        }

        .line:nth-child(10)::after {
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #e0c050 75%, #e0c050 100%);
          animation-delay: 14s;
        }

        @keyframes drop {
          0% {
            top: -50%;
          }
          100% {
            top: 110%;
          }
        }

        @keyframes gradient {
          0% {
            background-position: 0% 0%;
          }
          50% {
            background-position: 100% 100%;
          }
          100% {
            background-position: 0% 0%;
          }
        }

        .bg-gradient-animation {
          background: linear-gradient(315deg, 
            rgba(250, 248, 245, 1) 3%, 
            rgba(201, 164, 50, 0.25) 38%, 
            rgba(255, 255, 255, 0.9) 68%, 
            rgba(201, 164, 50, 0.35) 98%
          );
          animation: gradient 15s ease infinite;
          background-size: 400% 400%;
          background-attachment: fixed;
        }

        .wave {
          background: rgba(201, 164, 50, 0.25);
          border-radius: 1000% 1000% 0 0;
          position: absolute;
          width: 200%;
          height: 12em;
          animation: wave 10s -3s linear infinite;
          transform: translate3d(0, 0, 0);
          opacity: 0.8;
          bottom: 0;
          left: 0;
          z-index: 1;
        }

        .wave-2 {
          bottom: -1.25em;
          animation: wave 18s linear reverse infinite;
          opacity: 0.7;
          background: rgba(201, 164, 50, 0.18);
        }

        .wave-3 {
          bottom: -2.5em;
          animation: wave 20s -1s reverse infinite;
          opacity: 0.6;
          background: rgba(201, 164, 50, 0.12);
        }

        @keyframes wave {
          2% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-25%);
          }
          50% {
            transform: translateX(-50%);
          }
          75% {
            transform: translateX(-25%);
          }
          100% {
            transform: translateX(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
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

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.8; }
        }

        .animate-fade-in-up { animation: fadeInUp 1s ease-out forwards; }
        .animate-pulse-very-slow { animation: pulse-very-slow 4s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
      `}</style>
    </div>
  )
}