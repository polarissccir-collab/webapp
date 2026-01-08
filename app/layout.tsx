import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Vazirmatn } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Providers } from "@/components/providers"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
})

export const metadata: Metadata = {
  title: "Dashboard Pro | داشبورد پرو",
  description: "Modern admin dashboard for managing posts and analytics | داشبورد مدرن مدیریت پست‌ها و آمار",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Dashboard Pro",
  },
  keywords: ["dashboard", "admin", "posts", "analytics", "داشبورد", "مدیریت"],
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body
        className={`${inter.variable} ${vazirmatn.variable} font-sans antialiased`}
        style={{ ["--font-family" as string]: "var(--font-inter)" }}
      >
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  )
}
