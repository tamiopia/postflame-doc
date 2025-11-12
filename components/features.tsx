import { Card } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export function Features() {
  const features = [
    { title: "Automatic Generation", description: "Converts Hono routes to Postman collections instantly" },
    { title: "OpenAPI Support", description: "Reads from @hono/zod-openapi endpoints for rich documentation" },
    { title: "Fallback Parsing", description: "Works even without OpenAPI by parsing routes directly" },
    { title: "Direct Upload", description: "Push collections to Postman workspace via API" },
    { title: "Zod Integration", description: "Leverages Zod schemas for request/response examples" },
    { title: "Multiple Content Types", description: "Supports JSON, form-data, and URL-encoded bodies" },
    { title: "Smart Organization", description: "Groups endpoints by tags into folders" },
    { title: "TypeScript Ready", description: "Full TypeScript support with automatic compilation" },
  ]

  return (
    <section className="py-20 px-4 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Powerful Features</h2>
          <p className="text-lg text-muted-foreground">Everything you need to generate perfect Postman collections</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="p-6 border border-border hover:border-primary/50 transition-colors">
              <CheckCircle className="w-6 h-6 text-primary mb-3" />
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
