"use client"

import { motion } from "framer-motion"
import Reveal from "../components/Reveal"


const services = [
  {
      title: "Wedding Planning",
      desc: "Complete cinematic wedding coverage with professional direction.",
    },
  {
      title: "Birthday Parties",
      desc: "Capture joyful celebrations with vibrant storytelling.",
    },
  {
      title: "Decoration",
      desc: "Elegant event decoration with aesthetic perfection.",
    },
]

export default function Services() {
    return (
        <Reveal>
        <div className="min-h-screen bg-slate-900 text-white py-20 px-6">
      <h1 className="text-5xl font-bold text-center mb-16">
        Our Premium Services
      </h1>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {services.map((service, index) => (
            <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:border-blue-500 transition duration-300"
            >
            <h2 className="text-2xl font-semibold mb-4 text-blue-400">
              {service.title}
            </h2>
            <p className="text-gray-300">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </Reveal>
  )
}
