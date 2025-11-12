import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Github } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 px-4 border-t border-border">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold tracking-tight mb-4">Ready to get started?</h2>
        <p className="text-lg text-muted-foreground mb-8">
          Transform your Hono API into a Postman collection in seconds
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/docs/getting-started">
            <Button size="lg">Start Now</Button>
          </Link>
          <Link href="https://github.com/tamiopia/postflame" target="_blank">
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              <Github className="w-4 h-4" />
              View on GitHub
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
