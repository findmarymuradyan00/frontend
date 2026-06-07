"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function NavLinks() {
  const pathname = usePathname()

  return (
    <nav className="flex items-center gap-2">
      <Link
        href="/"
        className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
          pathname === "/"
            ? "bg-p-orange text-white"
            : "text-stone-400 hover:text-white hover:bg-white/10"
        }`}
      >
        Library
      </Link>
      <Link
        href="/songs/add"
        className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
          pathname === "/songs/add"
            ? "bg-p-orange text-white"
            : "text-stone-400 hover:text-white hover:bg-white/10"
        }`}
      >
        + Add Song
      </Link>
    </nav>
  )
}
