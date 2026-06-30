export type NavItem = { slug: string; title: string; status: 'ready' | 'stub' }

export const components: NavItem[] = [
  { slug: 'button', title: 'Button', status: 'ready' },
  { slug: 'badge', title: 'Badge', status: 'stub' },
  { slug: 'input', title: 'Input', status: 'stub' },
  { slug: 'card', title: 'Card', status: 'stub' },
  { slug: 'checkbox', title: 'Checkbox', status: 'stub' },
  { slug: 'switch', title: 'Switch', status: 'stub' },
  { slug: 'tooltip', title: 'Tooltip', status: 'stub' },
  { slug: 'dialog', title: 'Dialog', status: 'stub' },
  { slug: 'tabs', title: 'Tabs', status: 'stub' },
]
