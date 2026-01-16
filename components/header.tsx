"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { LanguageToggle } from "./language-toggle"
import type { Language } from "@/lib/i18n"
import { translations } from "@/lib/i18n"

interface HeaderProps {
  language: Language
  onLanguageChange: (lang: Language) => void
}

export function Header({ language, onLanguageChange }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const t = translations[language]

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 backdrop-blur transition-colors duration-300">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 relative animate-bounce-slow">
            <Image src="/logo.png" alt="JayZip" width={40} height={40} className="w-full h-full" />
          </div>
          <span
            className="font-bold text-lg text-foreground group-hover:text-primary transition-colors animate-elastic-bounce"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            JayZip
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-foreground hover:text-primary transition-colors">
            {t.nav.home}
          </Link>
          <Link href="/about" className="text-foreground hover:text-primary transition-colors">
            {t.nav.about}
          </Link>
          <Link href="/services" className="text-foreground hover:text-primary transition-colors">
            {t.nav.services}
          </Link>
          <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
            {t.nav.contact}
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <LanguageToggle currentLanguage={language} onLanguageChange={onLanguageChange} />
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white transition-colors duration-300">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              {t.nav.home}
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">
              {t.nav.about}
            </Link>
            <Link href="/services" className="text-foreground hover:text-primary transition-colors">
              {t.nav.services}
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              {t.nav.contact}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
