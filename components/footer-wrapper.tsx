"use client"

import { useState } from "react"
import { Footer } from "./footer"
import type { Language } from "@/lib/i18n"

export default function FooterWrapper() {
  const [language, setLanguage] = useState<Language>("en")

  return <Footer language={language} />
}
