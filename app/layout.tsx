import { Playfair_Display, Lato } from "next/font/google"
import "./globals.css"

// Serif font for headings
const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

// Sans-serif font for body text
const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  variable: "--font-lato",
})

export const metadata = {
  title: "Cabinet Chevalier & Associés",
  description: "Solutions juridiques innovantes pour vos défis internationaux.",
  manifest: "/manifest.json",
  icons: {
    icon: [
      {
        url: "/favicon.png",
        type: "image/png",
        sizes: "32x32",
      },
      {
        url: "/justice-logo.png",
        type: "image/png",
        sizes: "192x192",
      },
    ],
    apple: {
      url: "/apple-icon.png",
      type: "image/png",
      sizes: "180x180",
    },
    shortcut: "/favicon.png",
  },
    generator: 'v0.app'
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${playfair.variable} ${lato.variable}`}>
      <head />
      <body className={lato.className}>{children}</body>
    </html>
  )
}

