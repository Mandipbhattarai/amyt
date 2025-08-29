import { HomeTable } from "@/components/home-table";
import Link from "next/link";
import { Navbar } from "@/components/navbar";

export default function HomesPage() {
  return (
    <main className="min-h-dvh bg-neutral-950 px-4 pb-10 text-neutral-100">
      <div className="mx-auto mt-8 max-w-5xl space-y-6">
        <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
          <div>
            <h1 className="text-lg font-semibold">All Listings</h1>
            <p className="text-sm text-neutral-300">
              Browse all homes available.
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/homes/sort/price"
              className="rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm hover:bg-neutral-800"
            >
              Sort by Price
            </Link>
            <Link
              href="/homes/sort/date"
              className="rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm hover:bg-neutral-800"
            >
              Sort by Date
            </Link>
          </div>
        </div>
        <HomeTable />
      </div>
    </main>
  );
}
