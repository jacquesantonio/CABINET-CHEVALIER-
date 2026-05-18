"use client"

import type React from "react"

import { motion } from "framer-motion"

interface AboutSectionProps {
  title: string
  content: string
  history: {
    title: string
    content: string[]
  }
  values: {
    title: string
    items: {
      title: string
      description: string
    }[]
  }
  sectionRef: React.RefObject<HTMLElement>
}

export function AboutSection({ title, content, history, values, sectionRef }: AboutSectionProps) {
  return (
    <section ref={sectionRef} className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl font-serif tracking-wide mb-6 text-slate-900">{title}</h2>
          <p className="text-xl text-slate-600">{content}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {values.items.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-2xl font-serif mb-4 text-slate-900 hover:text-yellow-600 transition-colors">
                {value.title}
              </h3>
              <p className="text-slate-600">{value.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-50 p-8 rounded-lg shadow-sm"
        >
          <h3 className="text-2xl font-serif mb-6 text-slate-900">{history.title}</h3>
          <div className="space-y-6">
            {history.content.map((paragraph, index) => (
              <p key={index} className="text-slate-600 pl-4 border-l-2 border-yellow-500">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

