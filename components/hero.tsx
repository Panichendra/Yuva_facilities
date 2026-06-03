"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Shield, Sparkles, Building2 } from "lucide-react"
import Link from "next/link"

// For a newly launched business we present pillars instead of large experience numbers

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={containerRef} id="hero" className="relative min-h-screen pt-20 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80')`,
            }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary/50" />
        
        {/* Animated grid pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        
        {/* Floating decorative elements */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-[15%] w-32 h-32 rounded-full bg-accent/20 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/3 left-[10%] w-40 h-40 rounded-full bg-white/10 blur-3xl"
        />
      </div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-medium text-white leading-[1.1] text-balance"
            >
              Integrated Facility Solutions Designed for Safety and efficiency
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-6 text-lg text-white/80 max-w-xl leading-relaxed"
            >
              A modern facility management company focused on creating cleaner, safer, and more efficient environments for communities, workplaces, and businesses.
              <br />
              <br />
              From security and housekeeping to maintenance, we bring structure, accountability, and professionalism to everyday facility management.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                href="#services"
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.getElementById("services")
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" })
                  }
                }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white text-sm font-semibold rounded-full border border-white/30 hover:bg-white/20 transition-all duration-300"
              >
                EXPLORE SERVICES
              </Link>
            </motion.div>
          </div>

          {/* Right Floating Cards */}
          <div className="hidden lg:block relative h-[500px]">
          </div>
        </div>
      </motion.div>

      {/* Curved Bottom Section with Stats */}
      <div className="relative">
        <div className="absolute inset-x-0 bottom-0 h-48 bg-primary" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-primary to-primary/90 rounded-t-[3rem] py-14 px-8 sm:px-12 border-t border-white/10"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-white max-w-4xl leading-relaxed">
              Every property has a purpose. Our job is to help it perform at its best.
            </h2>
            <p className="mt-6 text-white/70 max-w-3xl leading-relaxed">
              Behind every well-managed facility is a system that works quietly and consistently. At Yuva Facilities, we focus on the details that often go unnoticed — the security that keeps people safe, the housekeeping that maintains standards, and the technical support that keeps operations running smoothly. Our role is simple: to ensure your facility works exactly as it should, every single day.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
