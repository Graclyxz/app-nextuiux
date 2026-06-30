export function DocPageHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col gap-2 border-b border-border pb-6">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">{title}</h1>
      <p className="text-lg text-muted-foreground">{description}</p>
    </div>
  )
}
