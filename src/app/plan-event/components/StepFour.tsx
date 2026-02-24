"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { EventType, BundleType } from "../page"

interface Props {
  eventType: EventType | null
  bundle: BundleType | null
  addons: string[]
  total: number
  onBack: () => void
}

export default function StepFour({
  eventType,
  bundle,
  addons,
  total,
  onBack,
}: Props) {
  const router = useRouter()
  const [animatedTotal, setAnimatedTotal] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 800
    const increment = total / (duration / 16)

    const counter = setInterval(() => {
      start += increment
      if (start >= total) {
        start = total
        clearInterval(counter)
      }
      setAnimatedTotal(Math.floor(start))
    }, 16)

    return () => clearInterval(counter)
  }, [total])

  const handleConfirm = async () => {
    const response = await fetch("/api/booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        eventType,
        bundle,
        addons,
        total,
      }),
    })

    const data = await response.json()

    if (data.success) {
      router.push("/booking-success")
    } else {
      alert("Something went wrong")
    }
  }

  return (
    <div className="space-y-12">

      <div className="text-center space-y-3">
        <h2 className="text-4xl font-bold tracking-wide">
          Review Your Plan
        </h2>
        <p className="text-white/60">
          Confirm your selections before proceeding.
        </p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-10 backdrop-blur-xl space-y-8">

        <div className="flex justify-between">
          <span>Event Type</span>
          <span>{eventType}</span>
        </div>

        <div className="flex justify-between">
          <span>Bundle</span>
          <span>{bundle}</span>
        </div>

        <div>
          <span className="block mb-2">Add-ons</span>
          {addons.length > 0 ? (
            addons.map((addon) => (
              <div key={addon}>• {addon}</div>
            ))
          ) : (
            <div>None</div>
          )}
        </div>

        <div className="border-t border-white/10 pt-6 flex justify-between">
          <span className="text-xl font-semibold">
            Total Investment
          </span>
          <span className="text-3xl font-bold text-blue-400">
            ₹{animatedTotal.toLocaleString()}
          </span>
        </div>

      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="px-6 py-3 bg-white/10 rounded-full"
        >
          ← Back
        </button>

        <button
          onClick={handleConfirm}
          className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
        >
          Confirm & Continue →
        </button>
      </div>

    </div>
  )
}