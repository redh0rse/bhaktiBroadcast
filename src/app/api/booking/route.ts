import { NextResponse } from "next/server"
import { connectDB } from "../../../lib/mongodb"
import Booking from "../../../models/Booking"

export async function POST(req: Request) {
  try {
    await connectDB()

    const body = await req.json()

    const booking = await Booking.create({
      eventType: body.eventType,
      bundle: body.bundle,
      addons: body.addons,
      total: body.total,
    })

    return NextResponse.json({ success: true, booking })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to save booking" },
      { status: 500 }
    )
  }
}