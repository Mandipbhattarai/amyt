import { HomeTable } from "@/components/home-table"
import { Navbar } from "@/components/navbar"

export default function HomesByCityPage({ params }: { params: { city: string } }) {
  const city = decodeURIComponent(params.city || "")
  return (
    <main className="min-h-dvh bg-neutral-950 px-4 pb-10 text-neutral-100">
      <Navbar />
      <div className="mx-auto mt-8 max-w-5xl space-y-6">
        <div>
          <h1 className="text-lg font-semibold">Listings in {city}</h1>
          <p className="text-sm text-neutral-300">Filtered by location.</p>
        </div>
        <HomeTable location={city} />
      </div>
    </main>
  )
}
