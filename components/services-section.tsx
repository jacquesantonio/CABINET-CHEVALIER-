"use client"

import type React from "react"

import { motion } from "framer-motion"

interface ServiceProps {
  title: string
  description: string
  details: string[]
}

interface ServicesSectionProps {
  title: string
  subtitle: string
  services: Record<string, ServiceProps>
  sectionRef: React.RefObject<HTMLElement>
}

export function ServicesSection({ title, subtitle, services, sectionRef }: ServicesSectionProps) {
  const filteredServices = Object.entries(services).filter(([key]) => key !== "title" && key !== "subtitle")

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
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-slate-600"
          >
            {subtitle}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map(([key, service], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-2xl font-serif mb-4 text-slate-900 hover:text-yellow-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-6">{service.description}</p>
              <ul className="space-y-3">
                {service.details.map((detail, idx) => (
                  <li key={idx} className="text-slate-700 font-medium pl-4 border-l-2 border-yellow-500">
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

