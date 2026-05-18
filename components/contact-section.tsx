"use client"

import type React from "react"

import { motion } from "framer-motion"
import { Phone, Mail, MapPin, Send } from "lucide-react"
import { useState } from "react"

interface ContactSectionProps {
  title: string
  details: string
  form: {
    name: string
    email: string
    message: string
    send: string
    success: string
  }
  sectionRef: React.RefObject<HTMLElement>
}

export function ContactSection({ title, details, form, sectionRef }: ContactSectionProps) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.id]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
      setFormState({ name: "", email: "", message: "" })

      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000)
    }, 1500)
  }

  return (
    <section ref={sectionRef} className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-serif tracking-wide mb-6 text-slate-900"
          >
            {title}
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-lg shadow-sm"
          >
            <h3 className="text-2xl font-serif mb-6 text-slate-900">{details}</h3>
            <ul className="space-y-6">
              <li className="flex items-center">
                <Phone className="w-6 h-6 mr-4 text-yellow-600" />
                <span className="text-lg text-slate-700">+509 37011107</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-6 h-6 mr-4 text-yellow-600" />
                <span className="text-lg text-slate-700">contact@cabinetchevalier.com</span>
              </li>
              <li className="flex items-center">
                <MapPin className="w-6 h-6 mr-4 text-yellow-600" />
                <span className="text-lg text-slate-700">Platinum Plaza, Rue Ogé, Pétionville, Haïti</span>
              </li>
            </ul>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-lg shadow-sm space-y-6"
          >
            {isSuccess && <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-6">{form.success}</div>}

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                {form.name}
              </label>
              <input
                type="text"
                id="name"
                value={formState.name}
                onChange={handleChange}
                className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                {form.email}
              </label>
              <input
                type="email"
                id="email"
                value={formState.email}
                onChange={handleChange}
                className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
                {form.message}
              </label>
              <textarea
                id="message"
                value={formState.message}
                onChange={handleChange}
                rows={4}
                className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:border-transparent"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-yellow-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-yellow-700 transition-colors shadow-sm flex items-center justify-center disabled:opacity-70"
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  {form.send}
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

