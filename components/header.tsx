"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface HeaderProps {
  language: string
  toggleLanguage: () => void
  scrollToSection: (ref: React.RefObject<HTMLElement>) => void
  aboutRef: React.RefObject<HTMLElement>
  servicesRef: React.RefObject<HTMLElement>
  teamRef: React.RefObject<HTMLElement>
  contactRef: React.RefObject<HTMLElement>
}

export function Header({
  language,
  toggleLanguage,
  scrollToSection,
  aboutRef,
  servicesRef,
  teamRef,
  contactRef,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isScrollingUp, setIsScrollingUp] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  const menuItems = {
    about: language === "fr" ? "À Propos" : "About",
    services: language === "fr" ? "Services" : "Services",
    team: language === "fr" ? "Équipe" : "Team",
    contact: language === "fr" ? "Contact" : "Contact",
  }

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsScrolled(currentScrollY > 50)

      // Detect scroll direction
      const isUp = currentScrollY <= 0 || currentScrollY < lastScrollY
      setIsScrollingUp(isUp)
      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-40 transition-all duration-300",
        isScrolled
          ? "bg-white/90 backdrop-blur-sm border-b border-gray-100 text-slate-900"
          : "bg-transparent text-white",
        !isScrollingUp && isScrolled ? "transform -translate-y-full" : "transform translate-y-0",
      )}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <span className="text-xl font-serif tracking-wider">
              CABINET CHEVALIER <span className="simple-amp">&</span> ASSOCIÉS
            </span>
          </Link>

          <nav
            className={cn(
              "absolute md:relative top-full left-0 w-full md:w-auto md:flex",
              isMenuOpen ? "block" : "hidden",
              isScrolled
                ? "bg-white/95 md:bg-transparent text-slate-900"
                : "bg-slate-900/90 md:bg-transparent text-white",
            )}
          >
            <ul className="flex flex-col md:flex-row md:items-center md:space-x-8 p-6 md:p-0">
              <li>
                <button
                  onClick={() => {
                    scrollToSection(aboutRef)
                    setIsMenuOpen(false)
                  }}
                  className={cn(
                    "block py-2 md:py-0 text-sm font-medium tracking-wide hover:text-yellow-600 transition-colors text-left w-full",
                    isScrolled ? "text-slate-900" : "text-white",
                  )}
                >
                  {menuItems.about}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    scrollToSection(servicesRef)
                    setIsMenuOpen(false)
                  }}
                  className={cn(
                    "block py-2 md:py-0 text-sm font-medium tracking-wide hover:text-yellow-600 transition-colors text-left w-full",
                    isScrolled ? "text-slate-900" : "text-white",
                  )}
                >
                  {menuItems.services}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    scrollToSection(teamRef)
                    setIsMenuOpen(false)
                  }}
                  className={cn(
                    "block py-2 md:py-0 text-sm font-medium tracking-wide hover:text-yellow-600 transition-colors text-left w-full",
                    isScrolled ? "text-slate-900" : "text-white",
                  )}
                >
                  {menuItems.team}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    scrollToSection(contactRef)
                    setIsMenuOpen(false)
                  }}
                  className={cn(
                    "block py-2 md:py-0 text-sm font-medium tracking-wide hover:text-yellow-600 transition-colors text-left w-full",
                    isScrolled ? "text-slate-900" : "text-white",
                  )}
                >
                  {menuItems.contact}
                </button>
              </li>
              <li>
                <button
                  onClick={toggleLanguage}
                  className={cn(
                    "block py-2 md:py-0 text-sm font-medium tracking-wide hover:text-yellow-600 transition-colors",
                    isScrolled ? "text-slate-900" : "text-white",
                  )}
                >
                  {language === "fr" ? "EN" : "FR"}
                </button>
              </li>
            </ul>
          </nav>

          <button
            className={cn("md:hidden p-2", isScrolled ? "text-slate-900" : "text-white")}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </header>
  )
}

