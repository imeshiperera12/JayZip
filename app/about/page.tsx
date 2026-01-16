"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { translations, type Language } from "@/lib/i18n"

export default function About() {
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
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white py-28">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Floating circles */}
          <div className="absolute top-20 left-10 w-24 h-24 bg-[#c9a432]/10 rounded-full animate-float-slow"></div>
          <div className="absolute top-40 right-20 w-32 h-32 bg-[#c9a432]/15 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-32 left-1/4 w-28 h-28 bg-[#c9a432]/20 rounded-full animate-float-slow" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-[#c9a432]/10 rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 bg-[#c9a432]/15 rounded-full animate-float-slow" style={{ animationDelay: '0.5s' }}></div>
          
          {/* Rotating geometric shapes */}
          <div className="absolute top-16 right-1/4 w-20 h-20 border-4 border-[#c9a432]/20 rotate-45 animate-spin-very-slow"></div>
          <div className="absolute bottom-40 left-1/3 w-24 h-24 border-4 border-[#c9a432]/15 rotate-12 animate-spin-very-slow" style={{ animationDelay: '3s' }}></div>
          <div className="absolute top-1/2 left-10 w-16 h-16 border-4 border-[#c9a432]/25 animate-spin-reverse"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 
              className="text-6xl md:text-8xl font-bold mb-6 text-[#c9a432] animate-fade-in-up"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              {t.about.title}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {t.about.subtitle}
            </p>

            {/* Animated badges without icons */}
            <div className="flex justify-center gap-4 flex-wrap mt-8">
              {[
                { label: language === "en" ? "Our Vision" : "私たちのビジョン" },
                { label: language === "en" ? "Our Mission" : "私たちの使命" },
                { label: language === "en" ? "Our Values" : "私たちの価値観" }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white backdrop-blur-sm px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 border-[#c9a432]/30 hover:border-[#c9a432]"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${idx * 0.15 + 0.4}s forwards`,
                    opacity: 0
                  }}
                >
                  <span className="font-bold text-[#c9a432] text-lg">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Vision & Mission Section with Cards */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-20 right-0 w-64 h-64 bg-[#c9a432]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-64 h-64 bg-[#c9a432]/5 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image side with decorative frame */}
            <div className="animate-slide-in-left relative">
              <div className="absolute -top-4 -left-4 w-full h-full border-4 border-[#c9a432]/30 rounded-2xl"></div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-[#c9a432]/20 rounded-2xl"></div>
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-500">
                <Image
                  src="/international-business-logistics-global-trade.jpg"
                  alt="Vision"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#c9a432]/20 to-transparent"></div>
              </div>
            </div>

            {/* Content side */}
            <div className="space-y-12">
              {/* Vision Card */}
              <div 
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-l-4 border-[#c9a432] hover:-translate-y-2"
                style={{ animation: 'fadeInRight 0.8s ease-out 0.2s forwards', opacity: 0 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-3 h-16 bg-[#c9a432] rounded-full"></div>
                  <h2 className="text-4xl font-bold text-[#c9a432]" style={{ fontFamily: "Playfair Display, serif" }}>
                    {t.about.vision.title}
                  </h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {t.about.vision.description}
                </p>
                <div className="mt-4 flex gap-2">
                  <div className="h-1 w-16 bg-[#c9a432] rounded"></div>
                  <div className="h-1 w-8 bg-[#c9a432]/60 rounded"></div>
                  <div className="h-1 w-4 bg-[#c9a432]/30 rounded"></div>
                </div>
              </div>

              {/* Mission Card */}
              <div 
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-l-4 border-[#c9a432] hover:-translate-y-2"
                style={{ animation: 'fadeInRight 0.8s ease-out 0.4s forwards', opacity: 0 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-3 h-16 bg-[#c9a432] rounded-full"></div>
                  <h2 className="text-4xl font-bold text-[#c9a432]" style={{ fontFamily: "Playfair Display, serif" }}>
                    {t.about.mission.title}
                  </h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {t.about.mission.description}
                </p>
                <div className="mt-4 flex gap-2">
                  <div className="h-1 w-16 bg-[#c9a432] rounded"></div>
                  <div className="h-1 w-8 bg-[#c9a432]/60 rounded"></div>
                  <div className="h-1 w-4 bg-[#c9a432]/30 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section with Enhanced Design */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Decorative elements */}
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
              {language === "en" ? "Our Core Values" : "私たちのコア価値"}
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
              {
                title: language === "en" ? "Quality" : "品質",
                desc: language === "en" ? "Highest standards in every product we deliver" : "あらゆる製品で最高の基準",
              },
              {
                title: language === "en" ? "Trust" : "信頼",
                desc: language === "en" ? "Building long-term relationships with integrity" : "長期的な関係を構築",
              },
              {
                title: language === "en" ? "Excellence" : "卓越性",
                desc: language === "en" ? "Continuous improvement in everything we do" : "サービスの継続的改善",
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="group relative"
                style={{
                  animation: `fadeInUp 0.8s ease-out ${idx * 0.2 + 0.3}s forwards`,
                  opacity: 0,
                }}
              >
                {/* Glowing background on hover */}
                <div className="absolute inset-0 bg-[#c9a432]/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Card */}
                <div className="relative bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-[#c9a432]/20 hover:border-[#c9a432] hover:-translate-y-3">
                  {/* Decorative top bar */}
                  <div className="w-16 h-1 bg-[#c9a432] mx-auto mb-6 rounded-full"></div>
                  
                  <h3 className="text-3xl font-bold text-[#c9a432] mb-4 text-center" style={{ fontFamily: "Playfair Display, serif" }}>
                    {value.title}
                  </h3>
                  
                  <p className="text-gray-700 text-center leading-relaxed">
                    {value.desc}
                  </p>

                  {/* Decorative bottom accent */}
                  <div className="mt-6 flex justify-center gap-1">
                    <div className="w-2 h-2 bg-[#c9a432] rounded-full"></div>
                    <div className="w-2 h-2 bg-[#c9a432]/60 rounded-full"></div>
                    <div className="w-2 h-2 bg-[#c9a432]/30 rounded-full"></div>
                  </div>

                  {/* Corner decoration */}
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
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-10px); }
          75% { transform: translateY(-30px) translateX(5px); }
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }

        @keyframes spin-very-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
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

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes pulse-very-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }

        .animate-float { animation: float 8s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
        .animate-spin-very-slow { animation: spin-very-slow 25s linear infinite; }
        .animate-spin-reverse { animation: spin-reverse 20s linear infinite; }
        .animate-fade-in-up { animation: fadeInUp 1s ease-out forwards; }
        .animate-slide-in-left { animation: fadeInLeft 1s ease-out forwards; }
        .animate-pulse-very-slow { animation: pulse-very-slow 4s ease-in-out infinite; }
      `}</style>
    </div>
  )
}