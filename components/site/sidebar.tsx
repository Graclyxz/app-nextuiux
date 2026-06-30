'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { components } from '@/lib/nav'

function linkClass(active: boolean) {
  return `flex items-center justify-between rounded-md px-3 py-1.5 transition-colors ${
    active ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'
  }`
}

export function Sidebar() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-6 text-sm">
      <div className="flex flex-col gap-1">
        <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Getting Started
        </p>
        <Link href="/" className={linkClass(pathname === '/')}>
          Introduction
        </Link>
      </div>
      <div className="flex flex-col gap-1">
        <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Components
        </p>
        {components.map((item) => {
          const href = `/docs/${item.slug}`
          return (
            <Link key={item.slug} href={href} className={linkClass(pathname === href)}>
              <span>{item.title}</span>
              {item.status === 'stub' && (
                <span className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                  Soon
                </span>
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
