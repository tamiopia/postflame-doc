import { CodeBlock } from "@/components/code-block"
import { StepCard } from "@/components/step-card"

export default function GettingStarted() {
  return (
    <div className="flex-1 p-8 md:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Getting Started</h1>
        <p className="text-lg text-muted-foreground mb-8">Get up and running with Postflame in just a few minutes.</p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">Installation</h2>
            <p className="text-muted-foreground mb-4">Install Postflame globally or use it with npx:</p>
            <CodeBlock code="npm install -g postflame" />
            <p className="text-muted-foreground mt-4">Or use with npx:</p>
            <CodeBlock code="npx postflame" />
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Basic Usage</h2>
            <p className="text-muted-foreground mb-4">
              Postflame auto-detects your app file and generates a collection:
            </p>
            <CodeBlock code="postflame generate" />
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">What Happens Next</h2>
            <div className="space-y-4">
              <StepCard
                step={1}
                title="Find your app file"
                description="Postflame scans for app.ts, index.ts, main.ts, or server.ts"
              />
              <StepCard
                step={2}
                title="Compile TypeScript"
                description="Your code is automatically compiled for analysis"
              />
              <StepCard
                step={3}
                title="Generate collection"
                description="A postman.json file is created with your API definition"
              />
              <StepCard
                step={4}
                title="Auto-upload (optional)"
                description="If POSTMAN_API_KEY is set, it uploads directly to Postman"
              />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Setup Postman API Key</h2>
            <p className="text-muted-foreground mb-4">
              To enable automatic uploads to your Postman workspace, create a .env file:
            </p>
            <CodeBlock code={`POSTMAN_API_KEY=your_api_key_here`} />
            <p className="text-muted-foreground mt-4">
              Get your API key from{" "}
              <a
                href="https://go.postman.co/settings/me/api-keys"
                className="text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Postman API Keys
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
