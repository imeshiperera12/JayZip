"use client"

import Link from "next/link"
import { translations, type Language } from "@/lib/i18n"

interface FooterProps {
  language: Language
}

export function Footer({ language }: FooterProps) {
  const t = translations[language]

  return (
    <footer className="bg-white text-gray-900 border-t border-gray-200 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-gray-900">{t.footer.company}</h3>
            <p className="text-gray-600">{t.home.description}</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-gray-900">{t.nav.home}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-600 hover:text-amber-600 transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 hover:text-amber-600 transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-amber-600 transition-colors">
                  {t.nav.services}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-gray-900">{t.footer.follow}</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://facebook.com" className="text-gray-600 hover:text-amber-600 transition-colors">
                  {t.footer.facebook}
                </a>
              </li>
              <li>
                <a href="https://twitter.com" className="text-gray-600 hover:text-amber-600 transition-colors">
                  {t.footer.twitter}
                </a>
              </li>
              <li>
                <a href="https://instagram.com" className="text-gray-600 hover:text-amber-600 transition-colors">
                  {t.footer.instagram}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-gray-900">{t.contact.title}</h4>
            <p className="text-gray-600">{t.contact.email}</p>
            <p className="text-gray-600">{t.contact.phone1}</p>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-8 text-center text-gray-500">
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
