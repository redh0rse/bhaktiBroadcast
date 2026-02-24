import { EventType, BundleType } from "../app/plan-event/page"

const bundlePrices: Record<BundleType, number> = {
  basic: 49999,
  pro: 99999,
  elite: 199999,
}

const addonPrices: Record<string, number> = {
  "live-stream": 25000,
  drone: 18000,
  "extra-lighting": 15000,
  "led-wall": 40000,
}

export function calculateTotal(
  eventType: EventType | null,
  bundle: BundleType | null,
  addons: string[]
): number {
  let total = 0

  if (bundle) {
    total += bundlePrices[bundle]
  }

  addons.forEach((addon) => {
    total += addonPrices[addon] || 0
  })

  return total
}