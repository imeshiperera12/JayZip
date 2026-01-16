"use client"

import Link from "next/link"
import { translations, type Language } from "@/lib/i18n"

interface FooterProps {
  language: Language
}

export function Footer({ language }: FooterProps) {
  const t = translations[language]

  return (
    <footer className="bg-gradient-to-b from-white to-gray-50 border-t-2 border-[#c9a432]/20">
      <div className="container mx-auto px-4 py-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          {/* Company Info */}
          <div>
            <h3 
              className="font-bold text-xl mb-3 text-[#c9a432]"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              {t.footer.company}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {t.home.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 
              className="font-semibold text-lg mb-3 text-[#c9a432]"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              {language === "en" ? "Quick Links" : "クイックリンク"}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/about" 
                  className="text-gray-600 hover:text-[#c9a432] transition-colors text-sm inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-[#c9a432] rounded-full"></span>
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link 
                  href="/services" 
                  className="text-gray-600 hover:text-[#c9a432] transition-colors text-sm inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-[#c9a432] rounded-full"></span>
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className="text-gray-600 hover:text-[#c9a432] transition-colors text-sm inline-flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-[#c9a432] rounded-full"></span>
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 
              className="font-semibold text-lg mb-3 text-[#c9a432]"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              {t.contact.title}
            </h4>
            <div className="space-y-2 text-sm">
              <p className="text-gray-600 flex items-start gap-2">
                <span className="text-[#c9a432] mt-1">📧</span>
                <span>{t.contact.email}</span>
              </p>
              <p className="text-gray-600 flex items-start gap-2">
                <span className="text-[#c9a432] mt-1">📱</span>
                <span>{t.contact.phone1}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#c9a432]/20 my-6"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            {t.footer.rights}
          </p>
          
          {/* Social Links */}
          <div className="flex gap-4">
            <a 
              href="https://facebook.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-[#c9a432] text-gray-600 hover:text-white transition-all duration-300 flex items-center justify-center text-sm"
              aria-label="Facebook"
            >
              f
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-[#c9a432] text-gray-600 hover:text-white transition-all duration-300 flex items-center justify-center text-sm"
              aria-label="Twitter"
            >
              T
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-[#c9a432] text-gray-600 hover:text-white transition-all duration-300 flex items-center justify-center text-sm"
              aria-label="Instagram"
            >
              I
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}