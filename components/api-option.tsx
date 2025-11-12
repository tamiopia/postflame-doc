interface APIOptionProps {
  option: string
  short: string
  description: string
  defaultValue: string
}

export function APIOption({ option, short, description, defaultValue }: APIOptionProps) {
  return (
    <div className="border-l-2 border-primary/50 pl-4 py-2">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
        <div>
          <code className="text-primary font-mono">
            {option} <span className="text-muted-foreground">/ {short}</span>
          </code>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
        <div className="text-sm">
          <span className="text-muted-foreground">Default:</span>
          <code className="ml-2 bg-card px-2 py-1 rounded">{defaultValue}</code>
        </div>
      </div>
    </div>
  )
}
