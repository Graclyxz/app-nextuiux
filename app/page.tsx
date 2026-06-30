import {
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@nextui-ux/react";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-7 px-6 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          app-nextuiux
        </h1>
        <p className="text-muted-foreground">
          Consumiendo <code>@nextui-ux/react</code> como paquete instalado.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Button</CardTitle>
          <CardDescription>Intents y tamaños del contrato</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button intent="default">Default</Button>
            <Button intent="secondary">Secondary</Button>
            <Button intent="outline">Outline</Button>
            <Button intent="ghost">Ghost</Button>
            <Button intent="destructive">Destructive</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Badge</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3">
          <Badge intent="default">Default</Badge>
          <Badge intent="secondary">Secondary</Badge>
          <Badge intent="outline">Outline</Badge>
          <Badge intent="ghost">Ghost</Badge>
          <Badge intent="destructive">Destructive</Badge>
        </CardContent>
      </Card>
    </main>
  );
}
