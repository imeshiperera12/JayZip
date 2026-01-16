import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Playfair_Display, Geist, Geist_Mono } from "next/font/google"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["700", "800"] })

export const metadata: Metadata = {
  title: "JayZip - Quality Spare Parts & Vehicle Supplies",
  description:
    "JayZip: Your trusted partner in high-quality spare parts, vehicles, and machinery supplies. Connecting Sri Lanka to the world through quality trade.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geist.className} antialiased bg-white text-gray-900`}>
        {children}
      </body>
    </html>
  )
}