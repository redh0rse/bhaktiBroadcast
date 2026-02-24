"use client"

import { useSearchParams } from "next/navigation"

export default function BookingPage() {
  const searchParams = useSearchParams()
  const data = searchParams.get("data")

  let parsedData = null

  if (data) {
    parsedData = JSON.parse(decodeURIComponent(data))
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-3xl font-bold mb-8">
        Booking Details
      </h1>

      {parsedData ? (
        <div className="space-y-4 bg-white/5 p-8 rounded-xl border border-white/10">
          <p><strong>Event Type:</strong> {parsedData.eventType}</p>
          <p><strong>Bundle:</strong> {parsedData.bundle}</p>
          <p><strong>Add-ons:</strong> {parsedData.addons.join(", ") || "None"}</p>
          <p className="text-xl font-bold">
            Total: ₹{parsedData.total.toLocaleString()}
          </p>
        </div>
      ) : (
        <p>No plan data found.</p>
      )}

    </div>
  )
}