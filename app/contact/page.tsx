"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { translations, type Language } from "@/lib/i18n"

export default function Contact() {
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
              {t.contact.title}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {language === "en" ? "We're here to help you connect globally" : "世界とのつながりをサポートします"}
            </p>

            {/* Decorative line with animated dots */}
            <div className="flex items-center justify-center gap-2 mt-8">
              <div className="h-1 w-20 bg-gradient-to-r from-transparent to-[#c9a432]"></div>
              <div className="w-3 h-3 bg-[#c9a432] rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-[#c9a432]/70 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-3 h-3 bg-[#c9a432] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              <div className="h-1 w-20 bg-gradient-to-l from-transparent to-[#c9a432]"></div>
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

      {/* Contact Information Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#c9a432]/5 rounded-full blur-3xl animate-pulse-very-slow"></div>
          <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-[#c9a432]/5 rounded-full blur-3xl animate-pulse-very-slow" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Main Image with decorative frame */}
          <div className="max-w-4xl mx-auto mb-20 animate-fade-in-up">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full border-4 border-[#c9a432]/20 rounded-2xl"></div>
              <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-[#c9a432]/30 rounded-2xl"></div>
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/contact.png"
                  alt="Contact Us"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#c9a432]/30 to-transparent"></div>
              </div>
            </div>
          </div>

          {/* Contact Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* General Inquiries Card */}
            <div 
              className="group relative"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.2s forwards', opacity: 0 }}
            >
              <div className="absolute inset-0 bg-[#c9a432]/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-[#c9a432]/20 hover:border-[#c9a432] hover:-translate-y-3">
                <div className="w-16 h-1 bg-[#c9a432] mb-6 rounded-full"></div>
                
                <h3 className="text-2xl font-bold text-[#c9a432] mb-6" style={{ fontFamily: "Playfair Display, serif" }}>
                  {t.contact.general}
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-2 font-semibold">
                      {language === "en" ? "Phone" : "電話"}
                    </p>
                    <a href={`tel:${t.contact.phone1.replace(/\s/g, '')}`} className="text-lg text-gray-700 hover:text-[#c9a432] transition-colors">
                      {t.contact.phone1}
                    </a>
                    <br />
                    <a href={`tel:${t.contact.phone2.replace(/\s/g, '')}`} className="text-lg text-gray-700 hover:text-[#c9a432] transition-colors">
                      {t.contact.phone2}
                    </a>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-2 font-semibold">
                      {language === "en" ? "Email" : "メール"}
                    </p>
                    <a
                      href={`mailto:${t.contact.email}`}
                      className="text-lg text-[#c9a432] hover:underline transition-all"
                    >
                      {t.contact.email}
                    </a>
                  </div>
                </div>

                <div className="mt-6 flex gap-2">
                  <div className="h-1 w-12 bg-[#c9a432] rounded"></div>
                  <div className="h-1 w-6 bg-[#c9a432]/60 rounded"></div>
                  <div className="h-1 w-3 bg-[#c9a432]/30 rounded"></div>
                </div>

                <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
              </div>
            </div>

            {/* Location Card */}
            <div 
              className="group relative"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.4s forwards', opacity: 0 }}
            >
              <div className="absolute inset-0 bg-[#c9a432]/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-[#c9a432]/20 hover:border-[#c9a432] hover:-translate-y-3">
                <div className="w-16 h-1 bg-[#c9a432] mb-6 rounded-full"></div>
                
                <h3 className="text-2xl font-bold text-[#c9a432] mb-6" style={{ fontFamily: "Playfair Display, serif" }}>
                  {language === "en" ? "Our Location" : "所在地"}
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-2 font-semibold">
                      {language === "en" ? "Address" : "住所"}
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {t.contact.address}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex gap-2">
                  <div className="h-1 w-12 bg-[#c9a432] rounded"></div>
                  <div className="h-1 w-6 bg-[#c9a432]/60 rounded"></div>
                  <div className="h-1 w-3 bg-[#c9a432]/30 rounded"></div>
                </div>

                <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
              </div>
            </div>

            {/* Business Hours Card */}
            <div 
              className="group relative"
              style={{ animation: 'fadeInUp 0.8s ease-out 0.6s forwards', opacity: 0 }}
            >
              <div className="absolute inset-0 bg-[#c9a432]/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-[#c9a432]/20 hover:border-[#c9a432] hover:-translate-y-3">
                <div className="w-16 h-1 bg-[#c9a432] mb-6 rounded-full"></div>
                
                <h3 className="text-2xl font-bold text-[#c9a432] mb-6" style={{ fontFamily: "Playfair Display, serif" }}>
                  {language === "en" ? "Business Hours" : "営業時間"}
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-2 font-semibold">
                      {language === "en" ? "Weekdays" : "平日"}
                    </p>
                    <p className="text-lg text-gray-700">
                      {language === "en" ? "9:00 AM - 6:00 PM" : "午前9時 - 午後6時"}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-2 font-semibold">
                      {language === "en" ? "Weekend" : "週末"}
                    </p>
                    <p className="text-lg text-gray-700">
                      {language === "en" ? "Closed" : "休業"}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex gap-2">
                  <div className="h-1 w-12 bg-[#c9a432] rounded"></div>
                  <div className="h-1 w-6 bg-[#c9a432]/60 rounded"></div>
                  <div className="h-1 w-3 bg-[#c9a432]/30 rounded"></div>
                </div>

                <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#c9a432]/20 group-hover:border-[#c9a432] transition-colors duration-500"></div>
              </div>
            </div>
          </div>

          {/* Social Media Section */}
          <div className="mt-20 text-center" style={{ animation: 'fadeInUp 0.8s ease-out 0.8s forwards', opacity: 0 }}>
            <h3 className="text-3xl font-bold text-[#c9a432] mb-8" style={{ fontFamily: "Playfair Display, serif" }}>
              {t.about.stayConnected}
            </h3>
            
            <div className="flex justify-center gap-6">
              {[
                { name: "Facebook", url: "https://facebook.com" },
                { name: "Twitter", url: "https://twitter.com" },
                { name: "Instagram", url: "https://instagram.com" }
              ].map((social, idx) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="absolute inset-0 bg-[#c9a432]/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative w-16 h-16 rounded-full bg-white border-2 border-[#c9a432]/30 group-hover:border-[#c9a432] flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                    <span className="text-2xl font-bold text-[#c9a432]">{social.name[0]}</span>
                  </div>
                </a>
              ))}
            </div>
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

        @keyframes pulse-very-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }

        .animate-float { animation: float 8s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
        .animate-spin-very-slow { animation: spin-very-slow 25s linear infinite; }
        .animate-spin-reverse { animation: spin-reverse 20s linear infinite; }
        .animate-fade-in-up { animation: fadeInUp 1s ease-out forwards; }
        .animate-pulse-very-slow { animation: pulse-very-slow 4s ease-in-out infinite; }
      `}</style>
    </div>
  )
}