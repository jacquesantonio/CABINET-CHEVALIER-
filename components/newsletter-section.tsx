"use client"

import type React from "react"
import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Send, AlertCircle, CheckCircle } from "lucide-react"
import { subscribeToNewsletter } from "@/app/actions/newsletter"

interface NewsletterSectionProps {
  title: string
  description: string
  placeholder: string
  button: string
  language: string
}

export function NewsletterSection({ title, description, placeholder, button, language }: NewsletterSectionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setResult(null)

    try {
      const formData = new FormData(e.currentTarget)
      // Add the current language to the form data
      formData.append("language", language)

      const response = await subscribeToNewsletter(formData)

      setResult(response)

      if (response.success) {
        // Reset the form if successful
        formRef.current?.reset()

        // Clear success message after 5 seconds
        setTimeout(() => {
          setResult(null)
        }, 5000)
      }
    } catch (error) {
      setResult({
        success: false,
        message:
          language === "fr" ? "Une erreur s'est produite. Veuillez réessayer." : "An error occurred. Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="py-24 bg-yellow-600">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl font-serif mb-6 text-white">{title}</h2>
          <p className="text-white text-lg mb-8 opacity-90">{description}</p>

          {result && (
            <div
              className={`flex items-center justify-center p-4 rounded-lg mb-8 ${
                result.success ? "bg-white/20 text-white" : "bg-red-500/20 text-white"
              }`}
            >
              {result.success ? (
                <CheckCircle className="w-5 h-5 mr-2 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
              )}
              <span>{result.message}</span>
            </div>
          )}

          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              name="email"
              placeholder={placeholder}
              className="flex-1 p-4 rounded-lg border-2 border-white focus:outline-none focus:ring-2 focus:ring-white text-slate-800 text-lg"
              required
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-white text-yellow-600 px-8 py-4 rounded-lg font-medium hover:bg-yellow-50 transition-colors shadow-sm text-lg flex items-center justify-center disabled:opacity-70"
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-yellow-600"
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
                  {language === "fr" ? "Traitement..." : "Processing..."}
                </span>
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  {button}
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

