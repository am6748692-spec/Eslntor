import type React from "react"
import type { Metadata } from "next"
import { Tajawal, Cairo } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"

const tajawal = Tajawal({
  weight: ["300", "400", "500", "700", "800"],
  subsets: ["arabic", "latin"],
  variable: "--font-tajawal",
  display: "swap",
})

const cairo = Cairo({
  weight: ["400", "600", "700", "800"],
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
})

const geistMono = GeistMono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "EM - موقع عربي متميز",
  description: "موقع EM المتميز - تجربة عربية فاخرة",
  generator: "v0.app",
  keywords: ["EM", "عربي", "RTL", "موقع متميز"],
  authors: [{ name: "EM" }],
  openGraph: {
    title: "EM - موقع عربي متميز",
    description: "موقع EM المتميز - تجربة عربية فاخرة",
    type: "website",
    locale: "ar_SA",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`font-sans antialiased ${tajawal.variable} ${cairo.variable} ${geistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
