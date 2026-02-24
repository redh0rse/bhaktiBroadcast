import mongoose, { Schema, models } from "mongoose"

const BookingSchema = new Schema(
  {
    eventType: { type: String, required: true },
    bundle: { type: String, required: true },
    addons: { type: [String], default: [] },
    total: { type: Number, required: true },
    status: { type: String, default: "pending" },
  },
  { timestamps: true }
)

export default models.Booking || mongoose.model("Booking", BookingSchema)