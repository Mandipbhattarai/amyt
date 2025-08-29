import type mongoose from "mongoose"
import { Schema, models, model } from "mongoose"

const HomeSchema = new Schema(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true },
    location: { type: String, required: true },
    dateListed: { type: String, required: true }, // YYYY-MM-DD
    s3Key: { type: String, required: true },
    s3Url: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { collection: "homes" },
)

export type HomeDoc = {
  _id: string
  title: string
  price: number
  location: string
  dateListed: string
  s3Key: string
  s3Url: string
  createdAt: string
}

export default (models.Home as mongoose.Model<HomeDoc>) || model<HomeDoc>("Home", HomeSchema)
