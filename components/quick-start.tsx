import { CodeBlock } from "@/components/code-block"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function QuickStart() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold tracking-tight mb-4">Quick Start</h2>
        <p className="text-lg text-muted-foreground mb-8">Get your first Postman collection in 30 seconds</p>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">1. Install Postflame</h3>
            <CodeBlock code="npm install -g postflame" />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">2. Run in your project</h3>
            <CodeBlock code="postflame generate" />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">3. Done!</h3>
            <p className="text-muted-foreground mb-3">
              Your <code className="bg-card px-2 py-1 rounded text-primary">postman.json</code> is ready. Import it into
              Postman or set <code className="bg-card px-2 py-1 rounded text-primary">POSTMAN_API_KEY</code> in your
              .env for auto-upload.
            </p>
          </div>
        </div>

        <Link
          href="/docs/getting-started"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mt-8"
        >
          Read the full guide <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  )
}
