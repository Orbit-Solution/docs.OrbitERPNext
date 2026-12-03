import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-header";
import { modules, getModule, DESK_URL } from "@/lib/docs";

export const Route = createFileRoute("/docs/$slug")({
  loader: ({ params }) => {
    const mod = getModule(params.slug);
    if (!mod) throw notFound();
    return mod;
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} · OrbitERPNext Docs` : "OrbitERPNext Docs";
    const description = loaderData?.summary ?? "OrbitERPNext documentation";
    return {
      meta: [
        { title }, { name: "description", content: description },
        { property: "og:title", content: title }, { property: "og:description", content: description },
        { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: DocPage,
  notFoundComponent: () => (
    <div className="min-h-screen bg-background"><SiteHeader />
      <div className="px-6 py-32 text-center"><h1 className="font-display text-3xl font-bold">Page not found</h1>
        <Link to="/" className="mt-4 inline-block text-accent">Back to docs home</Link></div></div>
  ),
  errorComponent: () => <div className="p-10 text-center">This page didn't load.</div>,
});

function DocPage() {
  const mod = Route.useLoaderData();
  const groups = [["User Manual", "core"], ["Developers", "developer"]] as const;
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="space-y-6 text-sm">
          {groups.map(([label, g]) => (
            <div key={g}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</p>
              <ul className="space-y-1">
                {modules.filter((m) => m.group === g).map((m) => (
                  <li key={m.slug}>
                    <Link to="/docs/$slug" params={{ slug: m.slug }} className="block rounded-md px-3 py-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground" activeProps={{ className: "bg-secondary !text-foreground" }}>{m.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
        <article className="min-w-0 max-w-3xl">
          <h1 className="font-display text-4xl font-bold">{mod.title}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{mod.summary}</p>
          <div className="mt-10 space-y-10">
            {mod.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-display text-2xl font-semibold">{s.heading}</h2>
                <p className="mt-3 leading-7 text-muted-foreground">{s.body}</p>
              </section>
            ))}
          </div>
          <a href={DESK_URL} className="mt-12 inline-block rounded-lg border border-border px-5 py-2.5 text-sm font-semibold hover:bg-secondary">Try it in the Desk →</a>
        </article>
      </div>
      <SiteFooter />
    </div>
  );
}
