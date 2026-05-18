"use client"

import type React from "react"

import { motion } from "framer-motion"

interface TeamMember {
  name: string
  role: string
  education: string[]
  expertise: string[]
  languages: string[]
  email: string
}

interface TeamSectionProps {
  title: string
  subtitle: string
  members: TeamMember[]
  sectionRef: React.RefObject<HTMLElement>
}

export function TeamSection({ title, subtitle, members, sectionRef }: TeamSectionProps) {
  return (
    <section ref={sectionRef} className="py-24 bg-slate-50">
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

        <div className="grid md:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-2xl font-serif mb-2 text-slate-900">{member.name}</h3>
              <p className="text-yellow-600 font-medium mb-6">{member.role}</p>

              <div className="mb-6">
                <h4 className="text-sm uppercase tracking-wider text-slate-400 mb-3">EXPERTISE</h4>
                <div className="space-y-1">
                  {member.expertise.map((skill, idx) => (
                    <p key={idx} className="font-medium text-slate-800">
                      {skill}
                    </p>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-slate-500 text-sm">{member.email}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

