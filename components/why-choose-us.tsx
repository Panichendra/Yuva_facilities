"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { ArrowRight, Play } from "lucide-react"
import Link from "next/link"

export function WhyChooseUs() {
  const containerRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50])

  return (
    <section ref={sectionRef} className="py-28 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content - Blog/News Highlight */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-block text-accent text-sm font-semibold tracking-widest uppercase mb-6"
            >
              OUR STORY
            </motion.span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif text-foreground leading-tight mb-8">
              A professional partner with a clear perspective.
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
              Yuva Facilities was founded with a simple belief: Facility management should be proactive, professional, and dependable.
              <br />
              <br />
              While many providers focus solely on completing tasks, we focus on building systems that improve consistency, accountability, and service quality.
              <br />
              <br />
              We bring fresh energy, modern thinking, and a commitment to building lasting partnerships through performance rather than promises.
            </p>

            {/* Feature highlights for the business */}
            <div className="grid grid-cols-2 gap-6 mt-12">
              {[
                { value: "24/7 Support", label: "Operational Presence" },
                { value: "SLA Driven", label: "Consistent Standards" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="p-6 bg-white rounded-2xl shadow-sm border border-border"
                >
                  <div className="text-3xl font-bold text-primary mb-1">{item.value}</div>
                  <div className="text-muted-foreground text-sm">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Image with Parallax */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <motion.div style={{ y: imageY }} className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80"
                  alt="Modern building aerial view"
                  className="w-full h-[550px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent" />

                {/* Overlay content */}
                <div className="absolute bottom-8 left-8 right-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 }}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
                  >
                    <div className="flex items-center gap-4">
                      <img src="/logo-white.png" alt="Yuva Logo" className="h-28 w-auto object-contain mix-blend-screen" />
                      <div>
                        <div className="text-white font-semibold text-[15px] tracking-wide">Yuva Security and Facility</div>
                        <div className="text-white/70 text-xs">Excellence in every detail</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Decorative elements */}
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-8 -left-8 w-40 h-40 bg-primary/20 rounded-full blur-2xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
