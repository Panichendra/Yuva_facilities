"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Heart, Star, Sparkles, ShieldCheck } from "lucide-react"

interface StoryModalProps {
  isOpen: boolean
  onClose: () => void
}

export function StoryModal({ isOpen, onClose }: StoryModalProps) {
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

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-3xl bg-background rounded-[2rem] shadow-2xl border border-border overflow-hidden flex flex-col z-10 max-h-[85vh]"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 md:px-8 py-5 border-b border-border bg-card">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-accent animate-pulse" />
                <span className="text-xl font-bold text-foreground">Our Story</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                aria-label="Close story"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8">
              {/* Intro section */}
              <div className="text-center max-w-xl mx-auto space-y-3">
                <span className="inline-block px-3 py-1 bg-accent/10 rounded-full text-accent text-xs font-semibold uppercase tracking-wider">
                  Established 2026
                </span>
                <h3 className="text-3xl md:text-4xl font-serif text-foreground leading-tight font-medium">
                  Built on Passion. Driven by Hard Work.
                </h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  How a team of dedicated professionals came together to redefine facility operations.
                </p>
              </div>

              {/* Decorative Banner Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-md h-[180px] md:h-[240px] border border-border">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 text-white text-xs md:text-sm font-medium tracking-wide">
                  "Every facility has a story. Our job is to help write it with excellence."
                </div>
              </div>

              {/* Narrative Text */}
              <div className="space-y-6 text-foreground/90 text-[15px] leading-relaxed font-sans max-w-2xl mx-auto">
                <p>
                  <strong>Yuva Facilities</strong> did not begin in a corporate boardroom. It started in the lobbies, electrical basements, and security posts of residential and commercial properties. We observed a persistent gap: while buildings were growing more advanced, the service standards managing them remained stuck in legacy patterns. Lack of response, absent supervisors, and inconsistent maintenance were norm.
                </p>

                <p>
                  We founded this company with a clear, simple mission: <strong>to bring structure, accountability, and professionalism back to everyday facility management.</strong> We believed that passion and attention to detail could elevate a necessary service into a premium experience.
                </p>

                {/* Core Pillars */}
                <div className="grid sm:grid-cols-2 gap-4 py-4 my-4 border-y border-border">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Star className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Unmatched Passion</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-1">
                        We genuinely care about the details — from water balances to security logs. We take pride in building spaces that perform perfectly.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                      <ShieldCheck className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">Relentless Hard Work</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-1">
                        We shadow operators, perform regular checks, and follow through on every issue, ensuring our SLAs are met daily.
                      </p>
                    </div>
                  </div>
                </div>

                <p>
                  Our work is built on the ground. We train our teams meticulously, establish direct lines of communication, and monitor performance constantly. Because we are a young, emerging company, we are not burdened by old habits. We are agile, extremely responsive, and ready to put in the hard work to prove our value daily.
                </p>

                {/* Quote block */}
                <div className="p-6 bg-muted rounded-2xl border-l-4 border-accent text-sm italic text-muted-foreground leading-relaxed">
                  "At the end of the day, our client relationships are built on trust. Trust is not given; it is earned through consistent performance, daily presence, and a commitment to keeping our promises."
                  <span className="block mt-2 font-semibold text-foreground not-italic text-xs uppercase tracking-wider text-right">
                    — The Yuva Facilities Team
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 md:px-8 py-4 border-t border-border bg-card flex justify-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-full hover:bg-accent transition-all duration-300"
              >
                CLOSE STORY
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
