import Link from "next/link"
import { Navbar } from "@/components/navbar"

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-neutral-950 text-neutral-100">
      <Navbar />
      <section className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        <div className="flex flex-col items-start gap-6">
          <h1 className="text-balance text-3xl font-semibold md:text-5xl">
            Find, List, and Track Homes with Confidence
          </h1>
          <p className="max-w-2xl text-pretty text-neutral-300 leading-relaxed">
            Upload property details, securely store documents in S3, and browse listings by location or sort by price
            and date—all in a fast, professional, and minimal interface.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/upload-home"
              className="inline-flex items-center rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/40"
            >
              List a Home
            </Link>
            <Link
              href="/homes"
              className="inline-flex items-center rounded-md border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm font-medium text-neutral-100 hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-700"
            >
              View Listings
            </Link>
          </div>
        </div>

        {/* Static Featured section for complete & professional look */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Modern 3BHK in Tel Aviv",
              price: "$850,000",
              location: "Tel Aviv",
              date: "2025-08-01",
            },
            {
              title: "Cozy 2BHK in Ashdod",
              price: "$420,000",
              location: "Ashdod",
              date: "2025-07-22",
            },
            {
              title: "Spacious Villa in Haifa",
              price: "$1,200,000",
              location: "Haifa",
              date: "2025-07-10",
            },
          ].map((card, i) => (
            <div key={i} className="rounded-lg border border-neutral-800 bg-neutral-900 p-5 hover:border-neutral-700">
              <div className="aspect-[16/10] w-full rounded-md bg-neutral-800" aria-hidden />
              <div className="mt-4 space-y-1.5">
                <h3 className="text-sm font-medium">{card.title}</h3>
                <p className="text-sm text-neutral-300">
                  {card.location} • Listed: {card.date}
                </p>
                <p className="text-sm font-semibold text-orange-500">{card.price}</p>
              </div>
              <div className="mt-4">
                <Link href="/homes" className="text-sm text-orange-400 hover:text-orange-300">
                  Explore similar listings →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Value props */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Fast Uploads",
              desc: "Upload PDFs or images directly to S3 with secure presigned URLs.",
            },
            { title: "Filter & Sort", desc: "Browse by location or sort by price and date." },
            {
              title: "Clean & Responsive",
              desc: "Minimal UI that looks great on mobile and desktop.",
            },
          ].map((f, i) => (
            <div key={i} className="rounded-lg border border-neutral-800 bg-neutral-900 p-5">
              <h4 className="text-base font-semibold">{f.title}</h4>
              <p className="mt-2 text-sm text-neutral-300 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
