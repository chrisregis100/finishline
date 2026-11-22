import { CourseForm } from "@/components/onboarding-forms";
import { Wizard } from "@/components/wizard";
import { currentGoal } from "@/lib/data";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function OnboardingPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (goal?.status === "active") {
    return (
      <Wizard step="Month in progress" title="You already have a month" lede="Finish it, or wait until the end date, before starting another paid month.">
        <a className="btn btn-primary" href="/today" style={{ marginTop: 8 }}>Go to today</a>
      </Wizard>
    );
  }
  return (
    <Wizard step="Step 1 of 4" title="What are you finishing?" lede="Name the course, book, or program you already own, and what's left.">
      <CourseForm
        defaults={
          goal && (goal.status === "draft" || goal.status === "pending_payment")
            ? {
                title: goal.title,
                sourceUrl: goal.sourceUrl ?? "",
                kind: goal.kind,
                unitLabel: goal.unitLabel,
                totalUnits: goal.totalUnits,
                startingUnits: goal.startingUnits,
              }
            : undefined
        }
      />
    </Wizard>
  );
}
