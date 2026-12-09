import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Compass, Inbox, ScrollText } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { unreadCount, useHydrateStudy, useStudy } from "@/lib/study";

const links = [
  { to: "/", label: "Course", icon: BookOpen, match: (p: string) => p === "/" || p.startsWith("/module") || p.startsWith("/watch") || p.startsWith("/quiz") },
  { to: "/standards", label: "Standards", icon: Compass, match: (p: string) => p.startsWith("/standards") },
  { to: "/messages", label: "Inbox", icon: Inbox, match: (p: string) => p.startsWith("/messages") },
  { to: "/certificate", label: "Record", icon: ScrollText, match: (p: string) => p.startsWith("/certificate") },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  useHydrateStudy();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const role = useStudy((s) => s.role);
  const setRole = useStudy((s) => s.setRole);
  const unread = useStudy((s) => unreadCount(s));

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <header className="no-print sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2">
          <Link to="/" className="font-display text-xl leading-none tracking-tight text-fg">
            Understory
          </Link>
          <nav className="ml-4 hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "min-h-11 rounded-md px-3 py-2 text-sm text-muted",
                  link.match(path) && "bg-surface text-fg",
                )}
              >
                {link.label}
                {link.to === "/messages" && unread > 0 ? (
                  <span className="ml-2 rounded-full bg-brass px-1.5 text-xs text-brass-ink tabular-nums">{unread}</span>
                ) : null}
              </Link>
            ))}
            <Link
              to="/studio"
              className={cn("min-h-11 rounded-md px-3 py-2 text-sm text-muted", path.startsWith("/studio") && "bg-surface text-fg")}
            >
              Desk
            </Link>
          </nav>
          <div className="ml-auto flex rounded-md border border-line p-0.5">
            {(["student", "instructor"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRole(item)}
                className={cn(
                  "min-h-11 rounded px-3 text-sm",
                  role === item ? "bg-brass text-brass-ink" : "text-muted",
                )}
              >
                {item === "student" ? "Student" : "Steward"}
              </button>
            ))}
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 md:pb-16">{children}</main>
      <nav className="bottom-nav no-print fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 backdrop-blur md:hidden">
        <ul className="grid grid-cols-4">
          {links.map((link) => {
            const Icon = link.icon;
            const on = link.match(path);
            return (
              <li key={link.to}>
                <Link to={link.to} className={cn("flex min-h-14 flex-col items-center justify-center gap-1 text-xs", on ? "text-brass" : "text-muted")}>
                  <span className="relative">
                    <Icon size={18} aria-hidden />
                    {link.to === "/messages" && unread > 0 ? (
                      <span className="absolute -right-2 -top-1 size-2 rounded-full bg-brass" />
                    ) : null}
                  </span>
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

export function PageHead({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <header className="mb-8 max-w-3xl">
      <p className="text-xs font-medium tracking-[0.18em] text-brass uppercase">{kicker}</p>
      <h1 className="mt-2 font-display text-4xl leading-tight text-fg md:text-5xl">{title}</h1>
      {lede ? <p className="mt-4 text-base leading-relaxed text-muted">{lede}</p> : null}
    </header>
  );
}

export function Track({ value }: { value: number }) {
  const width = `${Math.round(Math.min(1, Math.max(0, value)) * 100)}%`;
  return (
    <span className="block h-1 overflow-hidden rounded-full bg-line">
      <span className="block h-full bg-brass" style={{ width }} />
    </span>
  );
}
