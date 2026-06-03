"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Cog, Lightbulb, Users, CheckCircle2 } from "lucide-react"

const approaches = [
  {
    id: "purpose",
    title: "Purpose Before Process",
    heading: "Purpose Before Process",
    icon: Lightbulb,
    description: "We begin by understanding your facility before recommending solutions.",
    features: [
      "Facility assessment and analysis",
      "Requirements mapping",
      "Risk identification",
      "Customized recommendations",
    ],
  },
  {
    id: "accountability",
    title: "Accountability Matters",
    heading: "Accountability Matters",
    icon: CheckCircle2,
    description: "Clear communication, defined responsibilities, and consistent execution remain central to our work.",
    features: [
      "Defined service levels",
      "Regular reporting and updates",
      "Clear chain of responsibility",
      "Proactive issue management",
    ],
  },
  {
    id: "people",
    title: "People First",
    heading: "People First",
    icon: Users,
    description: "Facilities serve people. Every decision should contribute to comfort, safety, and experience.",
    features: [
      "Trained and professional staff",
      "Focus on occupant experience",
      "Safety as priority",
      "Continuous team development",
    ],
  },
  {
    id: "longterm",
    title: "Long-Term Thinking",
    heading: "Long-Term Thinking",
    icon: Cog,
    description: "We focus on sustainable operational improvements rather than temporary fixes.",
    features: [
      "Preventive maintenance focus",
      "Sustainable practices",
      "Performance optimization",
      "Partnership mindset",
    ],
  },
]

export function About() {
  const [activeTab, setActiveTab] = useState("purpose")

  const activeApproach = approaches.find((a) => a.id === activeTab)

  return (
    <section id="about" className="py-28 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 -translate-y-1/2 -left-64 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Small icon with animation */}
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-8 shadow-lg shadow-primary/20"
            >
              <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </motion.div>

            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-accent text-sm font-semibold tracking-widest uppercase mb-4 block"
            >
              OUR APPROACH
            </motion.span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-foreground leading-tight mb-8">
              A different approach to facility management.{" "}
              <span className="text-muted-foreground">We believe effective facility management starts with understanding how a property functions, how people interact with it, and what it needs to operate successfully.</span>
            </h2>

            {/* Animated Tabs */}
            <div className="flex flex-wrap gap-3 mb-10">
              {approaches.map((approach) => {
                const Icon = approach.icon
                return (
                  <motion.button
                    key={approach.id}
                    onClick={() => setActiveTab(approach.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`relative px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                      activeTab === approach.id
                        ? "bg-primary text-white shadow-lg shadow-primary/30"
                        : "bg-secondary text-foreground hover:bg-secondary/80"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {approach.title}
                    {activeTab === approach.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-primary rounded-full -z-10"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </motion.button>
                )
              })}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {activeApproach && (
                <motion.div
                  key={activeApproach.id}
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="bg-card rounded-2xl p-8 border border-border shadow-sm"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                      <activeApproach.icon className="w-5 h-5 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {activeApproach.heading}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {activeApproach.description}
                  </p>
                  <ul className="space-y-3">
                    {activeApproach.features.map((feature, index) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3 text-foreground"
                      >
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:sticky lg:top-32"
          >
            <div className="relative">
              {/* Main image */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10"
              >
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
                  alt="Professional team at work"
                  className="w-full h-[550px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
