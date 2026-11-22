import { BuildingStatus } from "@/components/onboarding-forms";
import { Wizard } from "@/components/wizard";
import { currentGoal } from "@/lib/data";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function BuildingPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  return (
    <Wizard step="Building" title="Drawing your 30 days…" lede="The schedule is calculated from your units and time. The intro is written for this specific thing.">
      <BuildingStatus total={goal?.totalUnits} label={goal?.unitLabel} minutes={goal?.minutesPerDay} />
    </Wizard>
  );
}
