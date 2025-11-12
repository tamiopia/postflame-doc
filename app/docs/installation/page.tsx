import { CodeBlock } from "@/components/code-block"
import { Card } from "@/components/ui/card"

export default function Installation() {
  return (
    <div className="flex-1 p-8 md:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Installation</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Choose the installation method that works best for your workflow.
        </p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">Global Installation</h2>
            <p className="text-muted-foreground mb-4">Install Postflame globally to use it from any project:</p>
            <CodeBlock code="npm install -g postflame" />
            <p className="text-muted-foreground mt-4">Then run anywhere:</p>
            <CodeBlock code="postflame generate" />
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">NPX (No Installation)</h2>
            <p className="text-muted-foreground mb-4">Use Postflame without installing it:</p>
            <CodeBlock code="npx postflame generate" />
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Local Installation</h2>
            <p className="text-muted-foreground mb-4">Install Postflame as a dev dependency in your project:</p>
            <CodeBlock code="npm install --save-dev postflame" />
            <p className="text-muted-foreground mt-4">Add to your package.json scripts:</p>
            <CodeBlock code={`"scripts": {\n  "generate-postman": "postflame generate"\n}`} language="json" />
            <p className="text-muted-foreground mt-4">Then run:</p>
            <CodeBlock code="npm run generate-postman" />
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Requirements</h2>
            <Card className="p-6 border border-border">
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Node.js 16 or higher</li>
                <li>✓ A Hono application</li>
                <li>✓ TypeScript (recommended)</li>
              </ul>
            </Card>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Environment Setup</h2>
            <p className="text-muted-foreground mb-4">To enable auto-upload to Postman, add your API key to .env:</p>
            <CodeBlock code="POSTMAN_API_KEY=your_key_here" />
            <p className="text-muted-foreground mt-4">
              Get your key from{" "}
              <a
                href="https://go.postman.co/settings/me/api-keys"
                className="text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Postman Settings
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
