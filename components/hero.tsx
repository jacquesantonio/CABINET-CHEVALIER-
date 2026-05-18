"use client"

import { Scale } from "lucide-react"
import { motion } from "framer-motion"

interface HeroProps {
  title: string
  subtitle: string
  language: string
}

export function Hero({ title, subtitle, language }: HeroProps) {
  return (
    <section className="relative h-screen flex items-center justify-center bg-slate-100">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/20 to-slate-900/40 z-0" />

      <div className="container mx-auto px-6 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <Scale className="w-16 h-16 text-yellow-600 mb-8" />

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif tracking-wider text-white mb-8"
          >
            {title.toUpperCase()}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-3xl mx-auto text-lg md:text-xl text-white/90 leading-relaxed"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="absolute bottom-12 left-0 right-0 flex justify-center"
          >
            <div className="w-0.5 h-16 bg-white/30 animate-pulse" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

