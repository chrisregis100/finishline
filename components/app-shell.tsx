"use client";

import { usePathname } from "next/navigation";
import { signOutAction } from "@/lib/actions";
import { Brand, Mark } from "./mark";
import { PwaRegister, SyncQueue } from "./pwa";

export interface ShellDot {
  kind: "" | "d" | "t" | "m" | "e";
}

export function AppShell({
  name,
  email,
  goalTitle,
  dayNumber,
  endLabel,
  dots,
  reviewBadge,
  checkInDue,
  children,
}: {
  name: string;
  email: string;
  goalTitle?: string | null;
  dayNumber?: number | null;
  endLabel?: string | null;
  dots?: ShellDot["kind"][];
  reviewBadge?: string | null;
  checkInDue?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const desktop = [
    { href: "/today", label: "Today" },
    { href: "/plan", label: "Plan" },
    { href: "/reviews", label: "Reviews", badge: reviewBadge },
    { href: "/profile", label: "Settings" },
  ];
  const mobile = [
    { href: "/today", label: "Today" },
    { href: "/plan", label: "Plan" },
    { href: "/check-in", label: "Check-in", badge: checkInDue },
    { href: "/reviews", label: "Reviews" },
    { href: "/profile", label: "Profile" },
  ];
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="app">
      <PwaRegister />
      <aside className="side">
        <Brand href="/today" />
        <nav className="nav" aria-label="App">
          {desktop.map((item) => (
            <a key={item.href} href={item.href} aria-current={active(item.href) ? "page" : undefined} className={active(item.href) ? "on" : undefined}>
              <NavIcon name={item.label} />
              {item.label}
              {item.badge ? <span className="count">{item.badge}</span> : null}
            </a>
          ))}
        </nav>
        {goalTitle ? (
          <div className="side-course">
            <div className="mono dim">Finishing</div>
            <div style={{ fontWeight: 700, marginTop: 4 }}>{goalTitle}</div>
            <div className="minidots" aria-hidden="true">
              {(dots ?? []).map((kind, index) => (
                <i key={index} className={kind || undefined} />
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12 }}>
              <span className="muted">{dayNumber ? `Day ${dayNumber} of 30` : "This month"}</span>
              <span className="gold" style={{ fontWeight: 700 }}>{endLabel}</span>
            </div>
          </div>
        ) : null}
        <div className="user">
          <div className="avatar" aria-hidden="true">{initials}</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{name}</div>
            <div className="dim" style={{ fontSize: 12, overflow: "hidden", textOverflow: "ellipsis" }}>{email}</div>
            <form action={signOutAction}>
              <button className="btn btn-text" type="submit" style={{ padding: 0, height: "auto", marginTop: 4 }}>
                Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>
      <div style={{ minWidth: 0 }}>
        <SyncQueue />
        {children}
      </div>
      <nav className="tabbar" aria-label="App">
        {mobile.map((item) => (
          <a key={item.href} href={item.href} aria-current={active(item.href) ? "page" : undefined} className={active(item.href) ? "on" : undefined}>
            <NavIcon name={item.label === "Check-in" ? "Check-in" : item.label === "Profile" ? "Settings" : item.label} />
            {item.label}
            {item.badge ? <span className="badge" /> : null}
          </a>
        ))}
      </nav>
      <span className="sr-only"><Mark /></span>
    </div>
  );
}

function NavIcon({ name }: { name: string }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "Today") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
      </svg>
    );
  }
  if (name === "Plan") {
    return (
      <svg {...common}>
        <path d="M4 6h16M4 12h10M4 18h7" />
      </svg>
    );
  }
  if (name === "Reviews") {
    return (
      <svg {...common}>
        <path d="M4 19V9M10 19V5M16 19v-7M21 19H3" />
      </svg>
    );
  }
  if (name === "Check-in") {
    return (
      <svg {...common}>
        <path d="M5 12.5 9.2 17 19 7" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 19c1.5-3 3.8-4.5 7-4.5S17.5 16 19 19" />
    </svg>
  );
}
