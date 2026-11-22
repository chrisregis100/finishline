import { AppShell, type ShellDot } from "@/components/app-shell";
import { civilToday } from "@/lib/domain/dates";
import { checkInsFor, currentGoal, planFor, reviewsFor } from "@/lib/data";
import { shortDate } from "@/lib/present";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  let dayNumber: number | null = null;
  let endLabel: string | null = null;
  let dots: ShellDot["kind"][] | undefined;
  let reviewBadge: string | null = null;
  let checkInDue = false;

  if (goal && (goal.status === "active" || goal.status === "finished" || goal.status === "unfinished")) {
    const today = civilToday(goal.timezone);
    const days = await planFor(goal.id);
    const logs = await checkInsFor(goal.id);
    const reviews = await reviewsFor(goal.id);
    const logged = new Set(logs.map((log) => log.planDayId));
    const todayRow = days.find((day) => day.date === today);
    dayNumber = todayRow?.dayNumber ?? (today > goal.endDate ? 30 : today < goal.startDate ? 1 : null);
    endLabel = shortDate(goal.endDate);
    dots = days.map((day) => {
      if (day.dayNumber === 30) return "e";
      if (todayRow && day.dayNumber === todayRow.dayNumber) return "t";
      if (!day.isRest && day.date < today && !logged.has(day.id)) return "m";
      if (todayRow && day.dayNumber < todayRow.dayNumber && !day.isRest) return "d";
      return "";
    });
    const due = days.find(
      (day) => day.isReview && day.date <= today && !reviews.some((review) => review.weekNumber === day.reviewWeek),
    );
    if (due?.date) {
      const wait = Math.max(0, Math.round((new Date(`${due.date}T12:00:00Z`).getTime() - new Date(`${today}T12:00:00Z`).getTime()) / 86_400_000));
      reviewBadge = wait === 0 ? "due" : `${wait}d`;
    }
    checkInDue = Boolean(goal.status === "active" && todayRow && !todayRow.isRest && !logged.has(todayRow.id));
  }

  return (
    <AppShell
      name={user.name}
      email={user.email}
      goalTitle={goal && goal.status !== "draft" && goal.status !== "pending_payment" ? goal.title : null}
      dayNumber={dayNumber}
      endLabel={endLabel}
      dots={dots}
      reviewBadge={reviewBadge}
      checkInDue={checkInDue}
    >
      {children}
    </AppShell>
  );
}
