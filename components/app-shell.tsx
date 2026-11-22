"use client";

import { BarChart3, Check, Route, SunMedium, UserRound } from "lucide-react";
import { usePathname } from "next/navigation";
import { signOutAction } from "@/lib/actions";
import { Logo } from "./logo";
import { PwaRegister, SyncQueue } from "./pwa";

const tabs = [
  { href: "/today", label: "Today", icon: SunMedium },
  { href: "/plan", label: "Plan", icon: Route },
  { href: "/check-in", label: "Check-in", icon: Check },
  { href: "/reviews", label: "Reviews", icon: BarChart3 },
  { href: "/profile", label: "Profile", icon: UserRound },
];

export function AppShell({
  name,
  goalTitle,
  dayLabel,
  children,
}: {
  name: string;
  goalTitle?: string | null;
  dayLabel?: string | null;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[240px_1fr]">
      <PwaRegister />
      <aside className="hidden border-r border-line bg-white lg:flex lg:min-h-dvh lg:flex-col lg:px-4 lg:py-5">
        <a href="/today" className="flex items-center gap-2 rounded-lg" aria-label="Today">
          <Logo />
          <span className="font-display text-lg font-semibold">FinishLine</span>
        </a>
        <nav className="mt-8 grid gap-1" aria-label="App">
          {tabs.map((tab) => {
            const active = pathname === tab.href || pathname.startsWith(`${tab.href}/`);
            const Icon = tab.icon;
            return (
              <a
                key={tab.href}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${active ? "bg-[#F4F0FF] text-violet-ink" : "text-muted hover:bg-bg"}`}
              >
                <Icon size={18} aria-hidden="true" />
                {tab.label}
              </a>
            );
          })}
        </nav>
        <div className="mt-auto rounded-2xl border border-line p-3">
          <p className="truncate text-sm font-semibold">{goalTitle || "No month yet"}</p>
          <p className="text-xs text-muted">{dayLabel || name}</p>
        </div>
        <form action={signOutAction} className="mt-3">
          <button className="rounded-lg px-2 py-1 text-sm font-semibold text-muted" type="submit">Sign out</button>
        </form>
      </aside>
      <div className="min-w-0">
        <div className="flex items-center justify-between px-4 py-3 lg:hidden">
          <a href="/today" className="flex items-center gap-2" aria-label="Today">
            <Logo className="h-7 w-7" />
            <span className="font-display font-semibold">FinishLine</span>
          </a>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{dayLabel}</p>
        </div>
        <SyncQueue />
        <div className="safe-bottom mx-auto w-full max-w-3xl px-4 py-2 lg:py-8">{children}</div>
      </div>
      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 backdrop-blur lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        aria-label="App"
      >
        <ul className="grid grid-cols-5">
          {tabs.map((tab) => {
            const active = pathname === tab.href || pathname.startsWith(`${tab.href}/`);
            const Icon = tab.icon;
            return (
              <li key={tab.href}>
                <a
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold ${active ? "text-violet-ink" : "text-muted"}`}
                >
                  <Icon size={20} aria-hidden="true" />
                  {tab.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
