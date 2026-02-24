"use client"

import { EventType } from "../page"

interface Props {
  eventType: EventType | null
  setEventType: (type: EventType) => void
  onNext: () => void
}

const events = [
  {
    type: "seminar",
    title: "Seminar / Conference",
    description: "Corporate seminars, knowledge sessions & structured gatherings.",
  },
  {
    type: "musical",
    title: "Musical Event",
    description: "Concerts, kirtans, live music production & stage shows.",
  },
  {
    type: "spiritual",
    title: "Spiritual Program",
    description: "Retreats, satsangs, spiritual festivals & devotional events.",
  },
]

export default function StepOne({
  eventType,
  setEventType,
  onNext,
}: Props) {
  return (
    <div className="space-y-10">

      {/* Title */}
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-bold tracking-wide">
          Choose Your Event Type
        </h2>
        <p className="text-white/60">
          Select the category that best describes your event.
        </p>
      </div>

      {/* Event Cards */}
      <div className="grid md:grid-cols-3 gap-8">

        {events.map((event) => {
          const isSelected = eventType === event.type

          return (
            <div
              key={event.type}
              onClick={() => setEventType(event.type as EventType)}
              className={`
                cursor-pointer rounded-2xl p-8 border transition-all duration-300
                backdrop-blur-xl
                ${
                  isSelected
                    ? "border-blue-500 bg-white/5 shadow-[0_0_30px_rgba(59,130,246,0.6)]"
                    : "border-white/10 bg-white/5 hover:border-blue-400 hover:shadow-[0_0_25px_rgba(59,130,246,0.3)]"
                }
              `}
            >
              <h3 className="text-xl font-semibold mb-4">
                {event.title}
              </h3>

              <p className="text-white/60 text-sm leading-relaxed">
                {event.description}
              </p>
            </div>
          )
        })}

      </div>

      {/* Next Button */}
      <div className="flex justify-center pt-6">
        <button
          onClick={onNext}
          disabled={!eventType}
          className={`
            px-10 py-4 rounded-full text-lg font-medium transition-all duration-300
            ${
              eventType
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