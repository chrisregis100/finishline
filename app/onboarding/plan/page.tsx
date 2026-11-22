import { Wizard } from "@/components/wizard";
import { describeWeekdays } from "@/lib/domain/dates";
import { weekdaysFor } from "@/lib/domain/plan";
import { currentGoal, planFor } from "@/lib/data";
import { requireUser } from "@/lib/session";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function PlanPreviewPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal || goal.status === "draft") redirect("/onboarding");
  if (goal.status === "active") redirect("/today");
  const days = await planFor(goal.id);
  return (
    <Wizard step="Step 3 of 4" title={goal.title} lede={goal.planIntro}>
      <p className="mb-4 text-sm text-muted">
        {goal.minutesPerDay} minutes · {describeWeekdays(weekdaysFor(goal.daysPerWeek))} · {goal.startDate} to {goal.endDate}
      </p>
      <ol className="grid max-h-[420px] gap-2 overflow-auto pr-1">
        {days.map((day) => (
          <li key={day.id} className="flex items-baseline justify-between gap-3 rounded-2xl border border-line bg-white px-3 py-2 text-sm">
            <span>
              <span className="font-mono text-[11px] text-muted">DAY {day.dayNumber}</span>
              <span className="ml-2 font-semibold">{day.title}</span>
            </span>
            {day.isReview ? <span className="font-mono text-[10px] uppercase text-violet-ink">Review</span> : null}
          </li>
        ))}
      </ol>
      <a href="/onboarding/checkout" className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-[14px] bg-violet-deep font-semibold text-white">
        Continue to payment
      </a>
    </Wizard>
  );
}
