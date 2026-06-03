"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import { ChevronLeft, ChevronRight, ArrowRight, Shield, Sparkles, Zap, Droplets, Wrench, Building, Sprout } from "lucide-react"
import Link from "next/link"
import { ServiceDetailModal } from "./service-detail-modal"

const services = [
  {
    id: "01",
    title: "Security Services",
    description: "Professional security solutions delivered through trained and certified personnel. From access control and visitor management to patrolling and site monitoring, our services are designed to create safer environments.",
    image: "/security-guard.jpg",
    icon: Shield,
    color: "from-indigo-500/20 to-indigo-600/20",
  },
  {
    id: "02",
    title: "Housekeeping Services",
    description: "Structured housekeeping services focused on cleanliness, hygiene, presentation, and occupant comfort across residential and commercial properties.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
    icon: Sparkles,
    color: "from-cyan-500/20 to-cyan-600/20",
  },
  {
    id: "03",
    title: "Electrical Services",
    description: "Certified electrical operations and preventive maintenance for sub-stations, transformers, panels, and backup diesel generators (DG).",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    icon: Zap,
    color: "from-yellow-500/20 to-orange-500/20",
  },
  {
    id: "04",
    title: "Plumbing Services",
    description: "Systematic upkeep of pumps, piping networks, sumps, overhead tanks, and water distribution infrastructure to prevent downtime.",
    image: "/plumbing.jpg",
    icon: Wrench,
    color: "from-blue-500/20 to-indigo-500/20",
  },
  {
    id: "05",
    title: "STP and WTP Operations",
    description: "Professional operation and maintenance of water and wastewater treatment systems to ensure efficiency, reliability, and compliance.",
    image: "/stp-wtp.jpg",
    icon: Droplets,
    color: "from-teal-500/20 to-emerald-500/20",
  },
  {
    id: "06",
    title: "Swimming Pool Maintenance",
    description: "Routine pool maintenance services focused on water quality, equipment performance, hygiene, and user safety.",
    image: "/swimming-pool.jpg",
    icon: Droplets,
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: "07",
    title: "Gardening Services",
    description: "Professional upkeep of green spaces, lawns, indoor plants, and gardens to maintain a clean, green, and vibrant environment.",
    image: "/gardening.jpg",
    icon: Sprout,
    color: "from-green-500/20 to-emerald-600/20",
  },
]

export function Services() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  useEffect(() => {
    checkScroll()
    window.addEventListener("resize", checkScroll)
    return () => window.removeEventListener("resize", checkScroll)
  }, [])

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
      setTimeout(checkScroll, 300)
    }
  }

  return (
    <section ref={sectionRef} id="services" className="py-28 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary/50 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block text-accent text-sm font-semibold tracking-widest uppercase mb-4"
          >
            OUR SERVICES
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif text-foreground max-w-4xl leading-tight">
            Integrated solutions designed around your facility.
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 text-muted-foreground max-w-2xl leading-relaxed text-lg"
          >
            We approach every assignment with a clear understanding of its requirements, risks, and operational priorities before recommending the right combination of services. Every solution is designed to support operational efficiency, occupant comfort, safety, and long-term performance.
          </motion.p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex gap-3 mb-10"
          >
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                canScrollLeft
                  ? "border-foreground text-foreground hover:bg-foreground hover:text-background hover:scale-110"
                  : "border-muted text-muted cursor-not-allowed"
              }`}
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                canScrollRight
                  ? "border-foreground text-foreground hover:bg-foreground hover:text-background hover:scale-110"
                  : "border-muted text-muted cursor-not-allowed"
              }`}
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <div className="ml-auto hidden sm:flex items-center gap-4 text-muted-foreground text-sm">
              <span>Scroll to explore</span>
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </div>
          </motion.div>

          {/* Cards Container */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                  className="flex-shrink-0 w-[340px] sm:w-[380px] group snap-start"
                >
                  <div
                    onClick={() => {
                      setSelectedServiceId(service.id)
                      setIsModalOpen(true)
                    }}
                    className="relative h-[500px] rounded-3xl overflow-hidden shadow-xl shadow-black/10 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/20 group-hover:-translate-y-2 cursor-pointer"
                  >
                    {/* Background Image */}
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url('${service.image}')` }}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500`} />
                    
                    {/* Gradient overlay on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                    {/* Content */}
                    <div className="absolute inset-0 p-8 flex flex-col justify-between">
                      {/* Top - Number and Icon */}
                      <div className="flex justify-between items-start">
                        <span className="text-white/40 text-sm font-medium tracking-wider">
                          {service.id}
                        </span>
                        <motion.div
                          whileHover={{ rotate: 15, scale: 1.1 }}
                          className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20"
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </motion.div>
                      </div>

                      {/* Bottom - Title, Description, CTA */}
                      <div>
                        <h3 className="text-2xl font-semibold text-white mb-3 group-hover:text-accent transition-colors duration-300">
                          {service.title}
                        </h3>
                        <p className="text-white/70 text-sm leading-relaxed mb-6 line-clamp-3 group-hover:text-white/90 transition-colors duration-300">
                          {service.description}
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedServiceId(service.id)
                            setIsModalOpen(true)
                          }}
                          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-foreground text-sm font-semibold rounded-full hover:bg-accent hover:text-white transition-all duration-300 group/btn shadow-lg"
                        >
                          LEARN MORE
                          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Detailed Service Modal */}
      <ServiceDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedServiceId={selectedServiceId}
        onSelectService={(id) => setSelectedServiceId(id)}
      />
    </section>
  )
}
