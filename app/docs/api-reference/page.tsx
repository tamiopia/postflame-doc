import { CodeBlock } from "@/components/code-block"
import { APIOption } from "@/components/api-option"

export default function APIReference() {
  return (
    <div className="flex-1 p-8 md:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight mb-4">API Reference</h1>
        <p className="text-lg text-muted-foreground mb-8">Complete reference for Postflame CLI commands and options.</p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">CLI Commands</h2>
            <div className="space-y-3">
              <CodeBlock code="postflame generate" />
              <p className="text-sm text-muted-foreground">Generate a Postman collection (default command)</p>
            </div>
            <div className="space-y-3 mt-4">
              <CodeBlock code="postflame gen" />
              <p className="text-sm text-muted-foreground">Short alias for generate</p>
            </div>
            <div className="space-y-3 mt-4">
              <CodeBlock code="postflame help" />
              <p className="text-sm text-muted-foreground">Show help information</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Options</h2>
            <div className="space-y-4">
              <APIOption option="--input" short="-i" description="Path to app file" defaultValue="Auto-detected" />
              <APIOption option="--output" short="-o" description="Output file path" defaultValue="postman.json" />
              <APIOption
                option="--push"
                short="-p"
                description="Force upload to Postman"
                defaultValue="Auto if API key in .env"
              />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Example Commands</h2>
            <CodeBlock
              code={`# Specify input file
postflame generate --input src/app.ts

# Custom output path
postflame generate --output my-api.json

# Force push to Postman
postflame generate --push

# All together
postflame gen -i src/app.ts -o api.json -p`}
            />
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Programmatic Usage</h2>
            <p className="text-muted-foreground mb-4">Use Postflame as a library in your code:</p>
            <CodeBlock
              code={`import { generatePostmanCollection, saveCollectionToFile } from 'postflame';
import { app } from './app';

const collection = await generatePostmanCollection(app, 'My API');
saveCollectionToFile(collection, 'output.json');`}
              language="typescript"
            />
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Auto-Detection Order</h2>
            <p className="text-muted-foreground mb-4">Postflame searches for app files in this order:</p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>app.ts (root)</li>
              <li>index.ts (root)</li>
              <li>main.ts (root)</li>
              <li>server.ts (root)</li>
              <li>src/app.ts</li>
              <li>src/index.ts</li>
              <li>src/main.ts</li>
              <li>src/server.ts</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
