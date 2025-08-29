import { NextResponse } from "next/server"
import { dbConnect } from "@/lib/mongodb"
import Home from "@/models/home"

export async function GET(req: Request) {
  try {
    await dbConnect()
    const { searchParams } = new URL(req.url)
    const location = searchParams.get("location") || undefined
    const sort = searchParams.get("sort") || undefined

    const query: any = {}
    if (location) {
      query.location = { $regex: location, $options: "i" }
    }

    const sortObj: any = {}
    if (sort === "price") {
      sortObj.price = 1
    } else if (sort === "date") {
      sortObj.dateListed = -1
    } else {
      sortObj.createdAt = -1 // sensible default: newest first
    }

    const homes = await Home.find(query).sort(sortObj).lean()
    return NextResponse.json(homes)
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to fetch homes" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect()
    const { title, price, location, dateListed, s3Key, s3Url } = await req.json()

    if (!title || !price || !location || !dateListed || !s3Key || !s3Url) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const doc = await Home.create({
      title,
      price: Number(price),
      location,
      dateListed,
      s3Key,
      s3Url,
    })

    return NextResponse.json(doc, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to save home" }, { status: 500 })
  }
}
