"use client"

import Link from "next/link"
import { Flame } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export function Navigation() {
  return (
    <nav className="w-full border-b border-border bg-background sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg hover:text-primary transition-colors">
          <Flame className="w-5 h-5 text-orange-500" />
          Postflame
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Documentation
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}
