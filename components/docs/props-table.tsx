export type PropRow = {
  name: string
  type: string
  default?: string
  description: string
}

export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border text-muted-foreground">
            <th scope="col" className="p-3 font-medium">Prop</th>
            <th scope="col" className="p-3 font-medium">Type</th>
            <th scope="col" className="p-3 font-medium">Default</th>
            <th scope="col" className="p-3 font-medium">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-b border-border last:border-0">
              <td className="p-3 font-mono text-foreground">{row.name}</td>
              <td className="p-3 font-mono text-muted-foreground">{row.type}</td>
              <td className="p-3 font-mono text-muted-foreground">{row.default ?? '—'}</td>
              <td className="p-3 text-foreground">{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
