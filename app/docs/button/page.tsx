import { Button } from "@nextui-ux/react";
import { DocPageHeader } from "@/components/docs/doc-page-header";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/component-preview";
import { PropsTable } from "@/components/docs/props-table";

export default function ButtonPage() {
  return (
    <article className="flex flex-col gap-10">
      <DocPageHeader
        title="Button"
        description="Clickable action element with five intents, a full size scale, and asChild composition."
      />

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-foreground">Import</h2>
        <CodeBlock code={`import { Button } from '@nextui-ux/react'`} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-foreground">Intents</h2>
        <ComponentPreview
          code={`<Button intent="default">Default</Button>
<Button intent="secondary">Secondary</Button>
<Button intent="outline">Outline</Button>
<Button intent="ghost">Ghost</Button>
<Button intent="destructive">Destructive</Button>`}
        >
          <Button intent="default">Default</Button>
          <Button intent="secondary">Secondary</Button>
          <Button intent="outline">Outline</Button>
          <Button intent="ghost">Ghost</Button>
          <Button intent="destructive">Destructive</Button>
        </ComponentPreview>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-foreground">Sizes</h2>
        <ComponentPreview
          code={`<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`}
        >
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </ComponentPreview>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-foreground">As Child</h2>
        <p className="text-muted-foreground">
          Use <code>asChild</code> to render the button styles on another element, like a link.
        </p>
        <ComponentPreview
          code={`<Button asChild>
  <a href="#">Link button</a>
</Button>`}
        >
          <Button asChild>
            <a href="#">Link button</a>
          </Button>
        </ComponentPreview>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-foreground">Disabled</h2>
        <ComponentPreview code={`<Button disabled>Disabled</Button>`}>
          <Button disabled>Disabled</Button>
        </ComponentPreview>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold text-foreground">Props</h2>
        <PropsTable
          rows={[
            {
              name: "intent",
              type: '"default" | "secondary" | "outline" | "ghost" | "destructive"',
              default: '"default"',
              description: "Visual emphasis / role.",
            },
            {
              name: "size",
              type: '"sm" | "md" | "lg" | "icon"',
              default: '"md"',
              description: "Control height; icon is square.",
            },
            {
              name: "asChild",
              type: "boolean",
              default: "false",
              description: "Render styles onto the child element instead of a <button>.",
            },
            {
              name: "...props",
              type: "React.ButtonHTMLAttributes<HTMLButtonElement>",
              description: "All native button props (onClick, disabled, type, ...).",
            },
          ]}
        />
      </section>
    </article>
  );
}
