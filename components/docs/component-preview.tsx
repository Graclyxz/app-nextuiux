'use client'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { CodeBlock } from './code-block'

export function ComponentPreview({ code, children }: { code: string; children: ReactNode }) {
  const [tab, setTab] = useState<'preview' | 'code'>('preview')

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <div
        role="tablist"
        aria-label="Example"
        className="flex gap-1 border-b border-border bg-background p-1"
      >
        {(['preview', 'code'] as const).map((t) => (
          <button
            key={t}
            role="tab"
            id={`tab-${t}`}
            aria-controls={`panel-${t}`}
            aria-selected={tab === t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-md px-3 py-1 text-sm font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              tab === t ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      {tab === 'preview' ? (
        <div
          role="tabpanel"
          id="panel-preview"
          aria-labelledby="tab-preview"
          className="flex flex-wrap items-center gap-3 bg-muted/40 p-8"
        >
          {children}
        </div>
      ) : (
        <div role="tabpanel" id="panel-code" aria-labelledby="tab-code" className="p-4">
          <CodeBlock code={code} />
        </div>
      )}
    </div>
  )
}
