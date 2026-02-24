"use client"

interface Props {
  addons: string[]
  setAddons: (addons: string[]) => void
  onNext: () => void
  onBack: () => void
}

const addOnOptions = [
  {
    id: "live-stream",
    name: "Live Streaming Setup",
    price: 25000,
    description: "Multi-camera live broadcast with online streaming support.",
  },
  {
    id: "drone",
    name: "Drone Coverage",
    price: 18000,
    description: "Aerial cinematic shots for premium event coverage.",
  },
  {
    id: "extra-lighting",
    name: "Enhanced Lighting Design",
    price: 15000,
    description: "Advanced ambient & mood lighting setup.",
  },
  {
    id: "led-wall",
    name: "Additional LED Wall",
    price: 40000,
    description: "High-resolution LED display for visuals & branding.",
  },
]

export default function StepThree({
  addons,
  setAddons,
  onNext,
  onBack,
}: Props) {
  const toggleAddon = (id: string) => {
    if (addons.includes(id)) {
      setAddons(addons.filter((item) => item !== id))
    } else {
      setAddons([...addons, id])
    }
  }

  return (
    <div className="space-y-12">

      {/* Title */}
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-bold tracking-wide">
          Enhance Your Event
        </h2>
        <p className="text-white/60">
          Add premium enhancements to elevate your production.
        </p>
      </div>

      {/* Add-ons Grid */}
      <div className="grid md:grid-cols-2 gap-8">

        {addOnOptions.map((addon) => {
          const isSelected = addons.includes(addon.id)

          return (
            <div
              key={addon.id}
              onClick={() => toggleAddon(addon.id)}
              className={`
                cursor-pointer rounded-2xl p-8 border transition-all duration-300
                backdrop-blur-xl
                ${
                  isSelected
                    ? "border-blue-500 bg-white/5 shadow-[0_0_30px_rgba(59,130,246,0.7)]"
                    : "border-white/10 bg-white/5 hover:border-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                }
              `}
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xl font-semibold">
                  {addon.name}
                </h3>
                <span className="text-lg font-bold">
                  ₹{addon.price.toLocaleString()}
                </span>
              </div>

              <p className="text-white/60 text-sm">
                {addon.description}
              </p>
            </div>
          )
        })}

      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-8">

        <button
          onClick={onBack}
          className="px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 transition"
        >
          ← Back
        </button>

        <button
          onClick={onNext}
          className="px-10 py-4 rounded-full text-lg font-medium transition-all duration-300 bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 shadow-lg"
        >
          Continue →
        </button>

      </div>

    </div>
  )
}