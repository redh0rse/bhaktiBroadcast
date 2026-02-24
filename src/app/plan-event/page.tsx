"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import StepOne from "./components/StepOne"
import StepTwo from "./components/StepTwo"
import StepThree from "./components/StepThree"
import StepFour from "./components/StepFour"
import ProgressBar from "./components/ProgressBar"
import { calculateTotal } from "../../lib/pricing"

export type EventType = "seminar" | "musical" | "spiritual"
export type BundleType = "basic" | "pro" | "elite"

export default function PlanEventPage() {
  const [step, setStep] = useState<number>(1)
  const [eventType, setEventType] = useState<EventType | null>(null)
  const [bundle, setBundle] = useState<BundleType | null>(null)
  const [addons, setAddons] = useState<string[]>([])

  const total = calculateTotal(eventType, bundle, addons)

  const nextStep = () => setStep((prev) => prev + 1)
  const prevStep = () => setStep((prev) => prev - 1)

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">

      <ProgressBar step={step} />

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-4xl">

          <AnimatePresence mode="wait">

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.4 }}
              >
                <StepOne
                  eventType={eventType}
                  setEventType={setEventType}
                  onNext={nextStep}
                />
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.4 }}
              >
                <StepTwo
                  bundle={bundle}
                  setBundle={setBundle}
                  onNext={nextStep}
                  onBack={prevStep}
                />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.4 }}
              >
                <StepThree
                  addons={addons}
                  setAddons={setAddons}
                  onNext={nextStep}
                  onBack={prevStep}
                />
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.4 }}
              >
                <StepFour
                  eventType={eventType}
                  bundle={bundle}
                  addons={addons}
                  total={total}
                  onBack={prevStep}
                />
              </motion.div>
            )}

          </AnimatePresence>

        </div>
      </div>

    </div>
  )
}