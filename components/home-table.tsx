"use client"

import useSWR from "swr"
import Link from "next/link"

type HomeItem = {
  _id: string
  title: string
  price: number
  location: string
  dateListed: string
  s3Url: string
}

function fetcher(url: string) {
  return fetch(url).then((r) => {
    if (!r.ok) throw new Error("Failed to fetch")
    return r.json()
  })
}

function formatCurrency(n: number) {
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
  } catch {
    return `$${n.toLocaleString()}`
  }
}

export function HomeTable({ location, sort }: { location?: string; sort?: "price" | "date" }) {
  const params = new URLSearchParams()
  if (location) params.set("location", location)
  if (sort) params.set("sort", sort)

  const { data, error, isLoading } = useSWR<HomeItem[]>(
    `/api/homes${params.toString() ? `?${params.toString()}` : ""}`,
    fetcher,
  )

  if (isLoading) {
    return (
      <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-6 text-neutral-300">Loading listings…</div>
    )
  }
  if (error) {
    return (
      <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-6 text-red-300">
        Failed to load listings.
      </div>
    )
  }

  const homes = data || []

  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-800">
      <table className="min-w-full divide-y divide-neutral-800 bg-neutral-950 text-sm">
        <thead className="bg-neutral-900/60">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-neutral-300">Title</th>
            <th className="px-4 py-3 text-left font-medium text-neutral-300">Price</th>
            <th className="px-4 py-3 text-left font-medium text-neutral-300">Location</th>
            <th className="px-4 py-3 text-left font-medium text-neutral-300">Date Listed</th>
            <th className="px-4 py-3 text-left font-medium text-neutral-300">View</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-900">
          {homes.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-4 py-6 text-neutral-400">
                No homes found.
              </td>
            </tr>
          ) : (
            homes.map((h, idx) => (
              <tr key={h._id || `${h.title}-${idx}`} className={idx % 2 === 0 ? "bg-neutral-950" : "bg-neutral-900/30"}>
                <td className="px-4 py-3 text-neutral-100">{h.title}</td>
                <td className="px-4 py-3 text-orange-400">{formatCurrency(h.price)}</td>
                <td className="px-4 py-3 text-neutral-200">
                  <Link
                    href={`/homes/location/${encodeURIComponent(h.location)}`}
                    className="text-neutral-100 underline decoration-neutral-700 underline-offset-4 hover:decoration-neutral-500"
                  >
                    {h.location}
                  </Link>
                </td>
                <td className="px-4 py-3 text-neutral-300">{h.dateListed}</td>
                <td className="px-4 py-3">
                  <Link
                    href={h.s3Url}
                    target="_blank"
                    className="inline-flex items-center rounded-md border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-xs text-neutral-100 hover:bg-neutral-800"
                  >
                    Open
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
