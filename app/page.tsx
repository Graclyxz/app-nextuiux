import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@nextui-ux/react";
import { CodeBlock } from "@/components/docs/code-block";
import { components } from "@/lib/nav";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-16">
      <section className="flex flex-col items-start gap-5">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">
          @nextui-ux/react
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Librería de componentes themeable y accesible para Next.js. Esta app es la
          documentación viva y el probador: cada componente con ejemplos en vivo y su API.
        </p>
        <CodeBlock code={"npm i @nextui-ux/react"} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-foreground">Componentes</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {components.map((item) => (
            <Link key={item.slug} href={`/docs/${item.slug}`} className="group">
              <Card className="h-full transition-colors group-hover:border-ring">
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>
                    {item.status === "ready" ? "Documentado" : "Próximamente"}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
