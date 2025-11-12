import Link from "next/link"
import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

export default function DocsIndex() {
  const sections = [
    {
      title: "Getting Started",
      description: "Install Postflame and generate your first collection in minutes",
      href: "/docs/getting-started",
    },
    {
      title: "Installation",
      description: "Multiple ways to install and use Postflame in your project",
      href: "/docs/installation",
    },
    {
      title: "API Reference",
      description: "Complete API documentation and configuration options",
      href: "/docs/api-reference",
    },
    {
      title: "Examples",
      description: "Real-world examples and use cases for Postflame",
      href: "/docs/examples",
    },
  ]

  return (
    <div className="flex-1 p-8 md:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Documentation</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Learn how to use Postflame to automatically generate Postman collections from your Hono API.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section) => (
            <Link key={section.href} href={section.href}>
              <Card className="p-6 h-full hover:bg-card/80 transition-colors cursor-pointer border border-border hover:border-primary">
                <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                  {section.title}
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-muted-foreground">{section.description}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
