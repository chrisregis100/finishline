import { AppShell, type ShellDot } from "@/components/app-shell";
import { loadMonth } from "@/lib/month";
import { ensureDemo } from "@/lib/seed";
import { shortDate } from "@/lib/present";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  await ensureDemo();
  const user = await requireUser();
  const view = await loadMonth(user.id);
  let dots: ShellDot["kind"][] | undefined;
  let reviewBadge: string | null = null;
  if (view) {
    dots = view.days.map((day) => {
      if (day.dayNumber === 30) return "e";
      if (day.dayNumber === view.dayNumber) return "t";
      if (view.missedDayNumbers.includes(day.dayNumber)) return "m";
      if (day.dayNumber < view.dayNumber && !day.isRest) return "d";
      return "";
    });
    reviewBadge = view.dueReviewWeek ? "due" : null;
  }
  return (
    <AppShell
      name={user.name}
      email={user.email}
      goalTitle={view?.goal.title ?? null}
      dayNumber={view?.dayNumber ?? null}
      endLabel={view ? shortDate(view.endDate) : null}
      dots={dots}
      reviewBadge={reviewBadge}
      checkInDue={Boolean(view && view.goal.status === "active" && view.todayRow && !view.todayRow.isRest && !view.checkedToday)}
    >
      {children}
    </AppShell>
  );
}
