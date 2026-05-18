"use client"

import type React from "react"

import { useState, useRef } from "react"
import { translations } from "./translations"
import { Header } from "@/components/header"
import { EnhancedCarousel } from "@/components/enhanced-carousel"
import { ServicesSection } from "@/components/services-section"
import { TeamSection } from "@/components/team-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { AboutSection } from "@/components/about-section"
import { NewsletterSection } from "@/components/newsletter-section"

export default function LandingPage() {
  const [language, setLanguage] = useState("fr")

  // Create refs for each section
  const aboutRef = useRef<HTMLElement>(null)
  const servicesRef = useRef<HTMLElement>(null)
  const teamRef = useRef<HTMLElement>(null)
  const contactRef = useRef<HTMLElement>(null)

  const t = translations[language]

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "fr" ? "en" : "fr"))
  }

  // Function to handle smooth scrolling
  const scrollToSection = (elementRef: React.RefObject<HTMLElement>) => {
    if (elementRef.current) {
      // Calculate position with offset for the fixed header (approximately 80px)
      const offsetTop = elementRef.current.offsetTop - 80

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  }

  const heroSlides = [
    {
      title:
        language === "fr" ? "Cabinet Chevalier \u00A0& \u00A0Associés" : "Cabinet Chevalier \u00A0& \u00A0Associates",
      subtitle: language === "fr" ? "Excellence Juridique" : "Legal Excellence",
      description: t.hero.subtitle,
    },
    {
      title: language === "fr" ? "Expertise Internationale" : "International Expertise",
      subtitle: language === "fr" ? "Services Juridiques" : "Legal Services",
      description:
        language === "fr"
          ? "Solutions juridiques innovantes pour vos défis internationaux"
          : "Innovative legal solutions for your international challenges",
    },
    {
      title: language === "fr" ? "Votre Succès, Notre Mission" : "Your Success, Our Mission",
      subtitle: language === "fr" ? "Conseil Stratégique" : "Strategic Counsel",
      description:
        language === "fr"
          ? "Un accompagnement personnalisé pour vos projets d'entreprise"
          : "Personalized support for your business projects",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header
        language={language}
        toggleLanguage={toggleLanguage}
        scrollToSection={scrollToSection}
        aboutRef={aboutRef}
        servicesRef={servicesRef}
        teamRef={teamRef}
        contactRef={contactRef}
      />

      <EnhancedCarousel slides={heroSlides} language={language} scrollToSection={scrollToSection} aboutRef={aboutRef} />

      <AboutSection
        title={t.about.title}
        content={t.about.content}
        history={t.about.history}
        values={t.about.values}
        sectionRef={aboutRef}
      />

      <ServicesSection
        title={t.services.title}
        subtitle={t.services.subtitle}
        services={t.services}
        sectionRef={servicesRef}
      />

      <TeamSection title={t.team.title} subtitle={t.team.subtitle} members={t.team.members} sectionRef={teamRef} />

      <NewsletterSection
        title={t.newsletter.title}
        description={t.newsletter.description}
        placeholder={t.newsletter.placeholder}
        button={t.newsletter.button}
        language={language}
      />

      <ContactSection
        title={t.contact.title}
        details={t.contact.details}
        form={t.contact.form}
        sectionRef={contactRef}
      />

      <Footer
        language={language}
        rights={t.footer.rights}
        privacy={t.footer.privacy}
        terms={t.footer.terms}
        followUs={t.footer.followUs}
        services={t.services}
        scrollToSection={scrollToSection}
        servicesRef={servicesRef}
      />
    </div>
  )
}

