import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, Users, Handshake, Factory, ShoppingCart, Building2, Boxes, Code2, BookOpen, Plug, Github, MessagesSquare } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-header";
import { modules, DESK_URL } from "@/lib/docs";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OrbitERPNext Documentation" },
      { name: "description", content: "Learn how to use OrbitERPNext and the Orbit Framework: accounting, stock, HR, CRM, manufacturing and more." },
      { property: "og:title", content: "OrbitERPNext Documentation" },
      { property: "og:description", content: "Guides for every OrbitERPNext module and developer API." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const icons: Record<string, typeof Calculator> = {
  accounting: Calculator, stock: Boxes, "human-resource": Users, crm: Handshake,
  manufacturing: Factory, "order-management": ShoppingCart, "asset-management": Building2,
  framework: Code2, tutorial: BookOpen, api: Plug,
};

function ModuleCard({ slug, title, summary }: { slug: string; title: string; summary: string }) {
  const Icon = icons[slug] ?? BookOpen;
  return (
    <Link to="/docs/$slug" params={{ slug }} className="group flex flex-col rounded-xl border border-border bg-card p-6 transition hover:border-accent/60">
      <span className="mb-4 grid size-10 place-items-center rounded-lg border border-border bg-secondary text-accent"><Icon className="size-5" /></span>
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{summary}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
    </Link>
  );
}

function Index() {
  const core = modules.filter((m) => m.group === "core");
  const dev = modules.filter((m) => m.group === "developer");
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="bg-glow px-6 pb-20 pt-24 text-center">
          <p className="mx-auto mb-6 w-fit rounded-full border border-border px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground">Documentation</p>
          <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">
            OrbitERPNext <span className="text-gradient-brand">Docs</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">Learn how to use OrbitERPNext and the Orbit Framework.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/docs/$slug" params={{ slug: "accounting" }} className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">View Docs <ArrowRight className="size-4" /></Link>
            <a href={DESK_URL} className="rounded-lg border border-border px-6 py-3 font-semibold hover:bg-secondary">Open Stock Desk</a>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="font-display text-3xl font-bold">Core Modules</h2>
          <p className="mt-2 text-muted-foreground">Powerful, fully customisable base modules for your company</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{core.map((m) => <ModuleCard key={m.slug} {...m} />)}</div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="font-display text-3xl font-bold">Developer Documentation</h2>
          <p className="mt-2 text-muted-foreground">Learn more about the Orbit Framework, the rocket fuel behind OrbitERPNext</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{dev.map((m) => <ModuleCard key={m.slug} {...m} />)}</div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="font-display text-3xl font-bold">Contribution & Feedback</h2>
          <p className="mt-2 text-muted-foreground">Explore, learn, contribute, and grow OrbitERPNext</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <a href="https://github.com/frappe/erpnext" className="rounded-xl border border-border bg-card p-8 hover:border-accent/60">
              <Github className="size-6 text-accent" />
              <h3 className="mt-4 font-display text-xl font-semibold">Contribute on GitHub</h3>
              <p className="mt-2 text-sm text-muted-foreground">OrbitERPNext builds on open source software licensed under the GNU GPL v3. Send a pull request or report an issue.</p>
            </a>
            <a href="https://www.orbitsolution.site/contact" className="rounded-xl border border-border bg-card p-8 hover:border-accent/60">
              <MessagesSquare className="size-6 text-accent" />
              <h3 className="mt-4 font-display text-xl font-semibold">Talk to Orbit Solution</h3>
              <p className="mt-2 text-sm text-muted-foreground">Need help with setup, custom modules or training? Our team is here to help.</p>
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
