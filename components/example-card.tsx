import { CodeBlock } from "@/components/code-block"

interface ExampleCardProps {
  title: string
  description: string
  code: string
}

export function ExampleCard({ title, description, code }: ExampleCardProps) {
  return (
    <div>
      <div className="mb-3">
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <CodeBlock code={code} />
    </div>
  )
}
