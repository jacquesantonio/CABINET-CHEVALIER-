"use client"

import type React from "react"

import Link from "next/link"
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

interface FooterProps {
  language: string
  rights: string
  privacy: string
  terms: string
  followUs: string
  services: {
    title: string
    corporate: { title: string }
    commercial: { title: string }
    foreign: { title: string }
  }
  scrollToSection: (ref: React.RefObject<HTMLElement>) => void
  servicesRef: React.RefObject<HTMLElement>
}

export function Footer({
  language,
  rights,
  privacy,
  terms,
  followUs,
  services,
  scrollToSection,
  servicesRef,
}: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center mb-6">
              <span className="text-xl font-serif tracking-wider">
                CABINET CHEVALIER <span className="simple-amp">&</span> ASSOCIÉS
              </span>
            </div>
            <p className="text-slate-400">
              &copy; {currentYear} Cabinet Chevalier & Associés. {rights}
            </p>
            <div className="mt-6 flex space-x-4">
              <a
                href="https://www.facebook.com/cabinetchevalier"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-yellow-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.twitter.com/cabinetchevalier"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-yellow-500 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/cabinet-chevalier"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-yellow-500 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/cabinetchevalier"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-yellow-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-4">{services.title}</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection(servicesRef)}
                  className="text-slate-400 hover:text-yellow-500 transition-colors text-left"
                >
                  {services.corporate.title}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection(servicesRef)}
                  className="text-slate-400 hover:text-yellow-500 transition-colors text-left"
                >
                  {services.commercial.title}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection(servicesRef)}
                  className="text-slate-400 hover:text-yellow-500 transition-colors text-left"
                >
                  {services.foreign.title}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-4">{followUs}</h3>
            <p className="text-slate-400">
              {language === "fr"
                ? "Suivez-nous sur les réseaux sociaux pour rester informé de nos actualités et publications juridiques."
                : "Follow us on social media to stay informed about our news and legal publications."}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-4">{language === "fr" ? "Mentions légales" : "Legal"}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-slate-400 hover:text-yellow-500 transition-colors">
                  {privacy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-400 hover:text-yellow-500 transition-colors">
                  {terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

