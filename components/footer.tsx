"use client"

import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Linkedin, Instagram, MapPin, Phone, Mail, ArrowUpRight } from "lucide-react"

const footerLinks = {
  main: [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Industries", href: "#industries" },
  ],
  services: [
    { name: "Security Services", href: "#services" },
    { name: "Housekeeping Services", href: "#services" },
    { name: "Electrical Services", href: "#services" },
    { name: "Plumbing Services", href: "#services" },
    { name: "STP and WTP Operations", href: "#services" },
    { name: "Swimming Pool Maintenance", href: "#services" },
    { name: "Gardening Services", href: "#services" },
  ],
}

const socialLinks = [
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/company/yuva-security-and-facility-management-services-private-limited/" },
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/yuva_facilities" },
]

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <footer ref={ref} id="contact" className="bg-primary text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="absolute top-1/2 -right-64 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -left-32 w-64 h-64 bg-white/5 rounded-full blur-3xl" />

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Logo & Description - 4 cols */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <Link href="/" className="flex items-center mb-6 group">
              <motion.div whileHover={{ scale: 1.05 }}>
                <img src="/logo-white.png" alt="Yuva Security and Facility Management Services" className="h-[228px] w-auto object-contain mix-blend-screen" />
              </motion.div>
            </Link>
            <p className="text-white/60 leading-relaxed mb-8 max-w-sm">
              Yuva Facilities delivers integrated facility management solutions focused on safety, efficiency, accountability, and operational excellence. We support residential, commercial, industrial, and institutional properties through professional service delivery and structured facility operations.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.1 * index, type: "spring" }}
                    whileHover={{ scale: 1.1, y: -3 }}
                    className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-primary hover:border-white transition-all duration-300"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Links - Company */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <h4 className="text-white font-semibold mb-6 text-lg">Company</h4>
            <ul className="space-y-4">
              {footerLinks.main.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Links - Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <h4 className="text-white font-semibold mb-6 text-lg">Services</h4>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info - 4 cols */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-4 lg:pl-8 lg:border-l lg:border-white/10"
          >
            <h4 className="text-white font-semibold mb-6 text-lg">Get in Touch</h4>
            <address className="not-italic space-y-5">
              <motion.a
                href="https://maps.google.com/?q=1-4-132/1,+Old+alwal,+secundrabad,+medchal+malkajgiri,+Telangana,+500010"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 text-white/70 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="leading-relaxed">
                  1-4-132/1, Old alwal, secundrabad, medchal malkajgiri,Telangana,500010
                </span>
              </motion.a>

              <motion.a
                href="tel:+916301459832"
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 text-white/70 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                +91 63014 59832
              </motion.a>

              <motion.a
                href="mailto:yuvafacilities@gmail.com"
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 text-white/70 hover:text-white transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                yuvafacilities@gmail.com
              </motion.a>
            </address>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} Yuva Security and Facility Management Services Pvt. Ltd. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
