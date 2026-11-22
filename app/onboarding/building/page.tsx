import { BuildingStatus } from "@/components/onboarding-forms";
import { Wizard } from "@/components/wizard";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function BuildingPage() {
  await requireUser();
  return (
    <Wizard step="Building" title="Building your 30 days" lede="The schedule is calculated from your units and time. The intro is written for this specific thing.">
      <BuildingStatus />
    </Wizard>
  );
}
