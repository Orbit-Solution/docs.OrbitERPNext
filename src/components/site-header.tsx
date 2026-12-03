import { Link } from "@tanstack/react-router";
import { DESK_URL, SITE_URL } from "@/lib/docs";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <img src="/favicon.svg" alt="" width={32} height={32} className="size-8" />
      <span className="font-display text-lg font-bold">
        Orbit<span className="text-gradient-brand">ERPNext</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-4 sm:flex sm:justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <Link to="/" className="hover:text-foreground" activeProps={{ className: "text-foreground" }} activeOptions={{ exact: true }}>Home</Link>
          <Link to="/docs/$slug" params={{ slug: "accounting" }} className="hover:text-foreground">User Manual</Link>
          <Link to="/docs/$slug" params={{ slug: "api" }} className="hover:text-foreground">Developers</Link>
          <a href={SITE_URL} className="hover:text-foreground">Orbit Solution</a>
        </nav>
        <a href={DESK_URL} className="shrink-0 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Open Desk</a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p>© {new Date().getFullYear()} Orbit Solution. OrbitERPNext documentation.</p>
      </div>
    </footer>
  );
}
