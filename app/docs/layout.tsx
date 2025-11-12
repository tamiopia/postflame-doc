import type React from "react"
import { DocsSidebar } from "@/components/docs-sidebar"

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <DocsSidebar />
      <div className="flex-1 overflow-auto">{children}</div>
    </div>
  )
}
