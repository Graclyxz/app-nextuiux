import Link from 'next/link'
import { ThemeSwitcher } from './theme-switcher'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-semibold tracking-tight text-foreground">
          @nextui-ux/react
        </Link>
        <div className="flex items-center gap-4">
          <ThemeSwitcher />
          <Link
            href="/docs/button"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Docs
          </Link>
        </div>
      </div>
    </header>
  )
}
