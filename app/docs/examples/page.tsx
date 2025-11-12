import { CodeBlock } from "@/components/code-block"
import { ExampleCard } from "@/components/example-card"

export default function Examples() {
  return (
    <div className="flex-1 p-8 md:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Examples</h1>
        <p className="text-lg text-muted-foreground mb-8">Learn how to use Postflame with real-world examples.</p>

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold mb-4">Basic Hono App</h2>
            <p className="text-muted-foreground mb-4">A simple Hono app with basic routes and Zod validation:</p>
            <CodeBlock
              code={`import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';

const app = new Hono();

const ProductSchema = z.object({
  name: z.string(),
  price: z.number(),
  description: z.string().optional(),
});

app.get('/products', (c) => {
  return c.json({ products: [] });
});

app.post('/products', zValidator('json', ProductSchema), (c) => {
  const data = c.req.valid('json');
  return c.json({ success: true, product: data });
});

export { app };`}
              language="typescript"
            />
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">With OpenAPI</h2>
            <p className="text-muted-foreground mb-4">Enhanced documentation with OpenAPI and detailed examples:</p>
            <CodeBlock
              code={`import { OpenAPIHono } from '@hono/zod-openapi';
import { z } from 'zod';

const app = new OpenAPIHono();

app.openapi(
  {
    method: 'post',
    path: '/products',
    tags: ['Products'],
    request: {
      body: {
        content: {
          'application/json': {
            schema: z.object({
              name: z.string().openapi({ example: 'iPhone 15' }),
              price: z.number().openapi({ example: 999 }),
            }),
          },
        },
      },
    },
    responses: {
      200: {
        description: 'Product created successfully',
      },
    },
  },
  (c) => {
    return c.json({ success: true });
  }
);

app.doc('/doc', {
  openapi: '3.0.0',
  info: { title: 'My API', version: '1.0.0' },
});

export { app };`}
              language="typescript"
            />
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Generate and Use</h2>
            <div className="space-y-4">
              <ExampleCard
                title="Step 1"
                description="Run postflame in your project directory"
                code="postflame generate"
              />
              <ExampleCard title="Step 2" description="Check postman.json was created" code="ls postman.json" />
              <ExampleCard
                title="Step 3"
                description="Import into Postman via UI or set POSTMAN_API_KEY for auto-upload"
                code="export POSTMAN_API_KEY=your_key\npostflame generate --push"
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
