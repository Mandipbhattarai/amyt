"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home" },
  { href: "/upload-home", label: "Upload" },
  { href: "/homes", label: "Listings" },
]

export function Navbar() {
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-sm font-semibold text-neutral-100">
          HomeTracker
        </Link>
        <nav className="flex items-center gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-900 hover:text-neutral-100",
                pathname === l.href && "bg-neutral-900 text-neutral-100",
              )}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/upload-home"
            className="ml-1 inline-flex items-center rounded-md bg-orange-600 px-3 py-2 text-sm font-medium text-white hover:bg-orange-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/40"
          >
            List a Home
          </Link>
        </nav>
      </div>
    </header>
  )
}
