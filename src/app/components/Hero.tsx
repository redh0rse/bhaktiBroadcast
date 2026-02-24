"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"

export default function Home() {
  return (
    <>
      {/* EXISTING HERO SECTION (UNCHANGED) */}
      <div className="relative h-screen flex items-center justify-center text-center overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-black to-purple-900"></div>

        <div className="absolute w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 px-6"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Make your event eternal
            <br />
            <span className="text-blue-400">through our lens</span>
          </h1>
          <br />
          <p className="text-lg text-gray-300">
          Seminar • Musical Events • Spiritual Programs
          </p>

          <br />
          <br />
          <Link
          href="/plan-event"
          className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold hover:scale-105 transition"
          >
          Plan Your Event
          </Link>
        </motion.div>
      </div>

      {/* TRUSTED PARTNERS SECTION */}
      <section className="relative bg-slate-950 py-20 overflow-hidden group">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center text-white mb-12"
        >
          Our Trusted Partners
        </motion.h2>

        {/* Left Fade */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-32 z-20 bg-gradient-to-r from-slate-950 to-transparent" />

        {/* Right Fade */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-32 z-20 bg-gradient-to-l from-slate-950 to-transparent" />

        <div className="relative w-full overflow-hidden">
          <div className="flex gap-16 animate-luxury-scroll whitespace-nowrap group-hover:[animation-play-state:paused]">

            {[
              "/partners/partner1.png",
              "/partners/partner2.png",
              "/partners/partner3.png",
              "/partners/partner4.png",
              "/partners/partner1.png",
              "/partners/partner2.png",
              "/partners/partner3.png",
              "/partners/partner4.png",
            ].map((logo, index) => (
              <div
                key={index}
                className="relative flex items-center justify-center min-w-[180px] h-[100px]
                bg-white/5 backdrop-blur-md rounded-xl
                transition-all duration-500
                hover:scale-110"
              >
                <img
                  src={logo}
                  alt="partner"
                  className="relative h-12 object-contain opacity-70 hover:opacity-100 transition duration-500"
                  onError={(e: any) => {
                    e.target.style.display = "none"
                    e.target.parentElement.innerHTML =
                      '<span class="text-blue-400 font-semibold">Client Logo</span>'
                  }}
                />
              </div>
            ))}

          </div>
        </div>
      </section>


    </>
  )
}

