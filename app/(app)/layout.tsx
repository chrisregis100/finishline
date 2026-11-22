import { AppShell } from "@/components/app-shell";
import { civilToday } from "@/lib/domain/dates";
import { currentGoal, planFor } from "@/lib/data";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  let dayLabel: string | null = null;
  if (goal && (goal.status === "active" || goal.status === "finished" || goal.status === "unfinished")) {
    const today = civilToday(goal.timezone);
    const days = await planFor(goal.id);
    const day = days.find((item) => item.date === today);
    dayLabel = day ? `Day ${day.dayNumber} of 30` : goal.status === "finished" ? "Finished" : "Month over";
  }
  return (
    <AppShell name={user.name} goalTitle={goal?.title} dayLabel={dayLabel}>
      {children}
    </AppShell>
  );
}
