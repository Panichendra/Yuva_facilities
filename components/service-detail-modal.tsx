"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, CheckCircle2, Shield, Sparkles, Zap, Droplets, ArrowRight, Sprout, Wrench } from "lucide-react"

// Types
export interface ServiceDetail {
  id: string
  title: string
  tagline: string
  description: string
  image: string
  icon: React.ComponentType<any>
  color: string
  features: string[]
  metrics?: { label: string; value: string }[]
}

const detailedServices: ServiceDetail[] = [
  {
    id: "01",
    title: "Security Services",
    tagline: "Certified personnel and structured protocols to safeguard your property.",
    description: "At Yuva Facilities, we provide highly trained and professional security personnel to safeguard your people, assets, and premises. Every security guard deployed by us undergoes mandatory training through a PSARA-compliant and verified training institute, ensuring they meet industry standards for safety, vigilance, and emergency response.",
    image: "/security-guard.jpg",
    icon: Shield,
    color: "from-indigo-500/20 to-indigo-600/20",
    features: [
      "Access Control & Visitor Management: Strict verification of all entries and digital logging.",
      "Perimeter Patrolling: Scheduled and random guard patrols to secure all entry/exit points.",
      "CCTV & Surveillance Monitoring: Continuous oversight of common areas and strategic locations.",
      "Emergency Response Protocols: Clear, trained guidelines for medical, fire, or security incidents.",
      "Customized Guard Deployment: Guards trained specifically for residential, commercial, or industrial needs."
    ],
    metrics: [
      { label: "Guard Readiness", value: "100%" },
      { label: "Incident Response", value: "< 3 Mins" }
    ]
  },
  {
    id: "02",
    title: "Housekeeping Services",
    tagline: "Professional cleaning and sanitation standards for high-traffic environments.",
    description: "We deliver premium housekeeping and janitorial services that focus on high hygiene standards, presentation, and occupant health. Our staff use eco-friendly cleaning agents, modern machinery, and structured checklist-based schedules to maintain common areas, corporate floors, and residential facilities.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
    icon: Sparkles,
    color: "from-cyan-500/20 to-cyan-600/20",
    features: [
      "Common Area Sanitization: Regular disinfection of elevators, lobby areas, handrails, and entry points.",
      "Floor Care & Deep Cleaning: Professional scrubbing, buffing, and vacuuming of diverse flooring types.",
      "Waste Management: Segregation and eco-friendly disposal of facility waste.",
      "Restroom Hygiene Management: Hourly checking and sanitization schedules for high-traffic restrooms.",
      "Eco-Friendly Materials: Premium green cleaning chemicals safe for children and pets."
    ],
    metrics: [
      { label: "Hygiene Compliance", value: "100%" },
      { label: "Eco-Friendly Agents", value: "Green Certified" }
    ]
  },
  {
    id: "03",
    title: "Electrical Services",
    tagline: "Certified electrical operations and preventive system maintenance.",
    description: "We deliver professional electrical operations and preventive maintenance to ensure uninterrupted power supply and system safety. Our certified engineers manage transformers, distribution panels, diesel generator (DG) backups, and conduct regular safety audits.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80",
    icon: Zap,
    color: "from-yellow-500/20 to-orange-500/20",
    features: [
      "Substation & Sub-Station Handling: Safe operations of transformers, HT/LT panels, and switchgears.",
      "Diesel Generator (DG) Operations: Ensuring automatic power backup and regular load testing.",
      "Preventive Maintenance: Scheduled thermal imaging, panel cleaning, and connection checks.",
      "Lighting & Distribution: Managing common area lighting systems and electrical distribution boards.",
      "11 KV Licensed Operations: Certified electrical operators equipped for high voltage sub-station operations."
    ],
    metrics: [
      { label: "Backup Transition", value: "< 10 Secs" },
      { label: "System Uptime", value: "99.9%" }
    ]
  },
  {
    id: "04",
    title: "Plumbing Services",
    tagline: "Systematic management of water infrastructure, pump systems, and distribution lines.",
    description: "Our plumbing maintenance team ensures the continuous operation of water distribution systems, drainage networks, pumps, and sanitation fixtures. We focus on preventive maintenance to prevent leaks, maintain water pressure, and extend the lifespan of plumbing infrastructure.",
    image: "/plumbing.jpg",
    icon: Wrench,
    color: "from-blue-500/20 to-indigo-500/20",
    features: [
      "Pump & Motor Operations: Maintenance of hydro-pneumatic systems, borewell pumps, and transfer pumps.",
      "Water Distribution Control: Managing overhead tanks, sump levels, and supply valves.",
      "Leakage Detection & Fixes: Regular line pressure checks and rapid repair of pipe leaks.",
      "Sanitation & Drainage Systems: Preventive de-blocking and maintenance of sewer and storm lines.",
      "Fixture Audits: Periodic inspections of valves, taps, and plumbing accessories to prevent wastage."
    ],
    metrics: [
      { label: "Leakage Response", value: "< 15 Mins" },
      { label: "Pump Efficiency", value: "Optimal" }
    ]
  },
  {
    id: "05",
    title: "STP and WTP Operations",
    tagline: "Efficient water purification and sewage treatment operations.",
    description: "We provide specialized operators to manage Sewage Treatment Plants (STP) and Water Treatment Plants (WTP). Our focus is on maintaining chemical balance, complying with environmental norms, maximizing water recycling, and keeping water filtration systems running reliably.",
    image: "/stp-wtp.jpg",
    icon: Droplets,
    color: "from-teal-500/20 to-emerald-500/20",
    features: [
      "Effluent & Sewage Treatment: Daily operations of aeration, filtration, and sludge handling systems.",
      "Water Quality Analysis: Regular checking of pH, chlorine, TSS, and BOD levels.",
      "RO & Softener Plant Upkeep: Regeneration of softeners and maintenance of reverse osmosis membranes.",
      "Regulatory Compliance Reporting: Documenting logs and testing results for environmental clearances.",
      "Preventive Pump Maintenance: Overhauls of dosing pumps, blowers, and feed pumps to prevent downtime."
    ],
    metrics: [
      { label: "Water Recycled", value: "Up to 80%" },
      { label: "Quality Standards", value: "PCB Compliant" }
    ]
  },
  {
    id: "06",
    title: "Swimming Pool Maintenance",
    tagline: "Crystal clear water and sanitary filtration systems.",
    description: "We keep swimming pools clean, safe, and welcoming. From chemical treatment and pH balancing to vacuuming and tile cleaning, our pool maintenance services ensure that filtration systems work efficiently and water chemistry is perfectly suited for swimmers.",
    image: "/swimming-pool.jpg",
    icon: Droplets,
    color: "from-blue-500/20 to-cyan-500/20",
    features: [
      "Chemical Balancing: Rigorous monitoring and adjustment of chlorine and pH levels.",
      "Filtration Plant Servicing: Backwashing filters, cleaning strainers, and checking pump operation.",
      "Vacuuming & Surface Cleaning: Regular removal of debris, scrubbing of tiles, and skimming.",
      "Pool Safety Compliance: Checking grab rails, depth markers, and poolside safety equipment.",
      "Leakage & Pressure Checks: Inspections of pipes and lines to identify any water losses."
    ],
    metrics: [
      { label: "Clarity Score", value: "Pristine" },
      { label: "Weekly Checks", value: "3 Times" }
    ]
  },
  {
    id: "07",
    title: "Gardening Services",
    tagline: "Lush lawns and professional plant care.",
    description: "Our gardening team provides structured care for lawns, ornamental gardens, indoor plants, and hedges. We manage soil health, irrigation schedules, pruning, weeding, and seasonal planting to ensure that your facility's green areas remain healthy, sustainable, and aesthetically pleasing.",
    image: "/gardening.jpg",
    icon: Sprout,
    color: "from-green-500/20 to-emerald-600/20",
    features: [
      "Lawn Care & Mowing: Regular trimming, aeration, and fertilization of grass surfaces.",
      "Pruning & Shrub Trimming: Keeping hedges, trees, and shrubs perfectly shaped and healthy.",
      "Soil & Nutrient Management: Organic composting, pest control, and soil testing.",
      "Indoor Plant Maintenance: Dedicated care for potted plants in lobbies and offices.",
      "Irrigation Systems Management: Maintenance of sprinkler lines and drip irrigation systems."
    ],
    metrics: [
      { label: "Eco Practices", value: "100% Organic" },
      { label: "Site Inspection", value: "Weekly" }
    ]
  }
]

interface ServiceDetailModalProps {
  isOpen: boolean
  onClose: () => void
  selectedServiceId: string | null
  onSelectService: (id: string) => void
}

export function ServiceDetailModal({
  isOpen,
  onClose,
  selectedServiceId,
  onSelectService
}: ServiceDetailModalProps) {
  // Prevent page scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  // Get active service details
  const activeService = detailedServices.find((s) => s.id === selectedServiceId) || detailedServices[0]

  const handleInquireClick = () => {
    onClose()
    setTimeout(() => {
      const contactSec = document.getElementById("contact")
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: "smooth" })
      }
    }, 300)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-6 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full h-full md:h-[90vh] md:max-w-6xl bg-background md:rounded-[2rem] shadow-2xl border border-border overflow-hidden flex flex-col z-10"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 md:px-10 py-5 border-b border-border bg-card">
              <div className="flex items-center gap-4">
                <div className="bg-primary px-4 py-2 rounded-xl border border-primary/20 flex items-center justify-center shadow-sm">
                  <img src="/logo-white.png" alt="Yuva Logo" className="h-16 w-auto object-contain mix-blend-screen" />
                </div>
                <span className="hidden sm:inline-block px-3 py-1 bg-accent/10 rounded-full text-accent text-xs font-semibold uppercase tracking-wider">
                  Details
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
              {/* Left Sidebar (Desktop Services Nav) */}
              <div className="w-full md:w-80 border-r border-border bg-card overflow-x-auto md:overflow-y-auto flex md:flex-col p-4 md:p-6 gap-2 md:gap-3 flex-shrink-0 border-b md:border-b-0 scrollbar-hide">
                {detailedServices.map((service) => {
                  const Icon = service.icon
                  const isActive = service.id === activeService.id
                  return (
                    <button
                      key={service.id}
                      onClick={() => onSelectService(service.id)}
                      className={`flex items-center gap-3 w-max md:w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 whitespace-nowrap text-left ${
                        isActive
                          ? "bg-primary text-white shadow-lg shadow-primary/20"
                          : "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-accent"}`} />
                      <span>{service.title}</span>
                    </button>
                  )
                })}
              </div>

              {/* Right Content Area */}
              <div className="flex-1 overflow-y-auto p-6 md:p-10 flex flex-col lg:flex-row gap-8 lg:gap-12">
                {/* Text and Features (Left of content block) */}
                <div className="flex-1 flex flex-col justify-between">
                  <div className="space-y-6">
                    <div>
                      <span className="text-accent text-xs font-semibold tracking-widest uppercase mb-2 block">
                        Service {activeService.id}
                      </span>
                      <h2 className="text-3xl md:text-4xl font-serif text-foreground font-medium mb-3">
                        {activeService.title}
                      </h2>
                      <p className="text-muted-foreground text-sm italic font-medium">
                        {activeService.tagline}
                      </p>
                    </div>

                    <p className="text-foreground/80 text-[17px] font-medium leading-relaxed">
                      {activeService.description}
                    </p>


                  </div>

                  {/* Call to action at bottom of text */}
                  <div className="pt-8">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleInquireClick}
                      className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white text-sm font-semibold rounded-full hover:bg-accent hover:shadow-lg transition-all duration-300 shadow-md group"
                    >
                      <span>INQUIRE ABOUT THIS SERVICE</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  </div>
                </div>

                {/* Service Visual representation (Right of content block) */}
                <div className="w-full lg:w-[380px] flex-shrink-0 flex flex-col justify-between gap-6">
                  {/* Service Image card */}
                  <div className="relative rounded-2xl overflow-hidden shadow-lg h-[260px] lg:h-[350px] border border-border">
                    <img
                      src={activeService.image}
                      alt={activeService.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>

                  {/* Info helper card */}
                  <div className="p-6 bg-secondary/50 rounded-2xl border border-border space-y-3">
                    <h5 className="text-sm font-bold text-foreground">Operational Excellence</h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      At Yuva Facilities, we structure our work around clear service level agreements (SLAs), regular supervisor audits, and continuous operator feedback. This ensures that every service delivery remains reliable, compliant, and tailored to your property.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
