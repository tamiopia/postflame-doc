"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Code, Flame, Zap } from "lucide-react"
import { DownloadsCounter } from "@/components/downloads-counter"

export function Hero() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30 flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-8">
          <DownloadsCounter />
        </div>

        <div className="flex items-center justify-center gap-3 mb-6">
          <Flame className="w-10 h-10 text-orange-500" />
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">Postflame</h1>
        </div>

        <p className="text-xl md:text-2xl text-muted-foreground mb-6 max-w-2xl mx-auto">
          Automatically generate <span className="text-primary font-semibold">Postman collections</span> from your Hono
          applications with Zod schema validation
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/docs/getting-started">
            <Button size="lg" className="gap-2">
              <Zap className="w-4 h-4" />
              Get Started
            </Button>
          </Link>
          <Link href="/docs">
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              <Code className="w-4 h-4" />
              View Docs
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-12 border-t border-border">
          <div>
            <div className="text-3xl font-bold text-primary mb-2">🚀</div>
            <h3 className="font-semibold mb-2">Auto Generation</h3>
            <p className="text-sm text-muted-foreground">Converts Hono routes to Postman collections instantly</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">📝</div>
            <h3 className="font-semibold mb-2">OpenAPI Support</h3>
            <p className="text-sm text-muted-foreground">Rich documentation from @hono/zod-openapi</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">☁️</div>
            <h3 className="font-semibold mb-2">Direct Upload</h3>
            <p className="text-sm text-muted-foreground">Push collections to Postman workspace via API</p>
          </div>
        </div>
      </div>
    </div>
  )
}
