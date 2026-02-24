"use client"

import { BundleType } from "../page"

interface Props {
  bundle: BundleType | null
  setBundle: (bundle: BundleType) => void
  onNext: () => void
  onBack: () => void
}

const bundles = [
  {
    type: "basic",
    name: "Basic",
    price: "₹49,999",
    description: "Essential production setup for small-scale events.",
    features: [
      "Basic Sound Setup",
      "Standard Lighting",
      "2 Technical Staff",
      "Stage Management Support",
    ],
  },
  {
    type: "pro",
    name: "Pro",
    price: "₹99,999",
    description: "Professional-grade production for impactful events.",
    popular: true,
    features: [
      "Advanced Sound System",
      "Dynamic Lighting Setup",
      "LED Backdrop",
      "5 Technical Staff",
      "On-site Production Manager",
    ],
  },
  {
    type: "elite",
    name: "Elite",
    price: "₹1,99,999",
    description: "Premium cinematic production experience.",
    features: [
      "Concert-Level Sound",
      "Intelligent Moving Lights",
      "Full LED Wall Setup",
      "Drone Coverage",
      "Complete Production Crew",
    ],
  },
]

export default function StepTwo({
  bundle,
  setBundle,
  onNext,
  onBack,
}: Props) {
  return (
    <div className="space-y-12">

      {/* Title */}
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-bold tracking-wide">
          Select Your Production Tier
        </h2>
        <p className="text-white/60">
          Choose the bundle that fits your event scale & vision.
        </p>
      </div>

      {/* Bundle Cards */}
      <div className="grid md:grid-cols-3 gap-8">

        {bundles.map((item) => {
          const isSelected = bundle === item.type

          return (
            <div
              key={item.type}
              onClick={() => setBundle(item.type as BundleType)}
              className={`
                relative cursor-pointer rounded-2xl p-8 border transition-all duration-300
                backdrop-blur-xl
                ${
                  isSelected
                    ? "border-blue-500 bg-white/5 shadow-[0_0_35px_rgba(59,130,246,0.7)]"
                    : "border-white/10 bg-white/5 hover:border-blue-400 hover:shadow-[0_0_25px_rgba(59,130,246,0.3)]"
                }
              `}
            >
              {/* Popular Badge */}
              {item.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-purple-600 text-sm px-4 py-1 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-semibold mb-3">
                {item.name}
              </h3>

              <p className="text-3xl font-bold mb-4">
                {item.price}
              </p>

              <p className="text-white/60 text-sm mb-6">
                {item.description}
              </p>

              <ul className="space-y-2 text-sm text-white/70">
                {item.features.map((feature, index) => (
                  <li key={index}>• {feature}</li>
                ))}
              </ul>
            </div>
          )
        })}

      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-8">

        <button
          onClick={onBack}
          className="px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 transition"
        >
          ← Back
        </button>

        <button
          onClick={onNext}
          disabled={!bundle}
          className={`
            px-10 py-4 rounded-full text-lg font-medium transition-all duration-300
            ${
              bundle
                ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 shadow-lg"
                : "bg-white/10 text-white/40 cursor-not-allowed"
            }
          `}
        >
          Continue →
        </button>

      </div>

    </div>
  )
}