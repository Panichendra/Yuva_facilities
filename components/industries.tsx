"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const clients = [
  { name: "Residential Communities", category: "Multi-Family Housing" },
  { name: "Commercial Buildings", category: "Mixed-Use" },
  { name: "Corporate Offices", category: "Workplaces" },
  { name: "Retail Spaces", category: "Shopping Centers" },
  { name: "Industrial Facilities", category: "Manufacturing" },
  { name: "Hospitality Properties", category: "Hotels & Resorts" },
  { name: "Educational Institutions", category: "Schools & Universities" },
  { name: "Healthcare Facilities", category: "Hospitals & Clinics" },
]

export function Industries() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section ref={ref} id="industries" className="py-24 bg-background overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block text-accent text-sm font-semibold tracking-widest uppercase mb-4"
          >
            INDUSTRIES
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-foreground mb-6">
            Designed for diverse environments.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Our services are adaptable to the unique operational requirements of multiple sectors.
          </p>
        </motion.div>
      </div>

      {/* Marquee - First Row */}
      <div className="relative mb-6">
        <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-background to-transparent z-10" />

        <div className="flex animate-marquee">
          {[...clients, ...clients].map((client, index) => (
            <motion.div
              key={`${client.name}-${index}`}
              whileHover={{ scale: 1.05, y: -5 }}
              className="flex-shrink-0 mx-4"
            >
              <div className="px-8 py-6 bg-card rounded-2xl border border-border shadow-sm hover:shadow-lg hover:border-accent/30 transition-all duration-300 min-w-[200px]">
                <div className="text-xl font-semibold text-foreground whitespace-nowrap">
                  {client.name}
                </div>
                <div className="text-xs text-muted-foreground mt-1">{client.category}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee - Second Row (Reverse) */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-background to-transparent z-10" />

        <div className="flex animate-marquee-reverse">
          {[...clients.slice().reverse(), ...clients.slice().reverse()].map((client, index) => (
            <motion.div
              key={`${client.name}-reverse-${index}`}
              whileHover={{ scale: 1.05, y: -5 }}
              className="flex-shrink-0 mx-4"
            >
              <div className="px-8 py-6 bg-card rounded-2xl border border-border shadow-sm hover:shadow-lg hover:border-accent/30 transition-all duration-300 min-w-[200px]">
                <div className="text-xl font-semibold text-foreground whitespace-nowrap">
                  {client.name}
                </div>
                <div className="text-xs text-muted-foreground mt-1">{client.category}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Stats below marquee */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="max-w-4xl mx-auto px-4 mt-20"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "PSARA Licensed", label: "Security Services" },
            { value: "11 KV Licensed", label: "Electrical License" },
            { value: "Integrated Solutions", label: "Facility Management" },
            { value: "24/7 Support", label: "Operational Support" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="p-6"
            >
              <div className="text-3xl sm:text-4xl font-bold text-primary dark:text-accent mb-2">{stat.value}</div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
