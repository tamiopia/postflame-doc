"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Flame } from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"

const navigation = [
  { label: "Documentation", href: "/docs" },
  { label: "Getting Started", href: "/docs/getting-started" },
  { label: "Installation", href: "/docs/installation" },
  { label: "API Reference", href: "/docs/api-reference" },
  { label: "Examples", href: "/docs/examples" },
]

export function DocsSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r border-border bg-card sticky top-0 h-screen overflow-y-auto flex flex-col">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg hover:text-primary transition-colors">
          <Flame className="w-5 h-5 text-orange-500" />
          Postflame
        </Link>
      </div>

      <nav className="px-4 space-y-1 flex-1">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "block px-4 py-2 rounded-lg text-sm transition-colors",
              pathname === item.href
                ? "bg-primary text-primary-foreground font-semibold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-6 border-t border-border">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs text-muted-foreground">Theme</p>
          <ThemeToggle />
        </div>
        <p className="text-xs text-muted-foreground mb-3">Resources</p>
        <div className="space-y-2">
          <a
            href="https://github.com/tamiopia/postflame"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm text-primary hover:underline"
          >
            GitHub →
          </a>
          <a
            href="https://hono.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm text-primary hover:underline"
          >
            Hono.dev →
          </a>
          <a
            href="https://zod.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm text-primary hover:underline"
          >
            Zod →
          </a>
        </div>
      </div>
    </aside>
  )
}
