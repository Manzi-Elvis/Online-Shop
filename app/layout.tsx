import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import { LanguageProvider } from "@/lib/language-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MRE Mart Rwanda - Buy Online in Rwanda | Shop Smart, Shop Easy",
  description:
    "Rwanda's trusted online shopping destination. Buy electronics, fashion, home goods, and more directly through WhatsApp. Fast delivery across Kigali and Rwanda.",
  keywords:
    "online shopping Rwanda, buy online in Rwanda, Rwanda eCommerce shop, MRE Mart Rwanda, WhatsApp shopping Rwanda, Kigali online store, Rwanda online marketplace",
  openGraph: {
    title: "MRE Mart-Rwanda",
    description: "Rwanda's trusted online shopping destination with WhatsApp checkout",
    type: "website",
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} font-sans antialiased`}>
        <LanguageProvider>
          {children}
          <Toaster />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
