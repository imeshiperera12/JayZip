"use client"
import type { Language } from "@/lib/i18n"

interface LanguageToggleProps {
  onLanguageChange: (lang: Language) => void
  currentLanguage: Language
}

export function LanguageToggle({ onLanguageChange, currentLanguage }: LanguageToggleProps) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => onLanguageChange("en")}
        className={`px-3 py-1 rounded text-sm font-medium transition-all ${
          currentLanguage === "en"
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-muted-foreground hover:bg-muted/80"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => onLanguageChange("ja")}
        className={`px-3 py-1 rounded text-sm font-medium transition-all ${
          currentLanguage === "ja"
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-muted-foreground hover:bg-muted/80"
        }`}
      >
        日本語
      </button>
    </div>
  )
}
