"use client"

import { useState } from "react"
import { Header } from "./header"
import type { Language } from "@/lib/i18n"

export default function HeaderWrapper() {
  const [language, setLanguage] = useState<Language>("en")

  return <Header language={language} onLanguageChange={setLanguage} />
}
