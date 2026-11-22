import { PaceForm } from "@/components/onboarding-forms";
import { Wizard } from "@/components/wizard";
import { civilToday } from "@/lib/domain/dates";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function PacePage() {
  await requireUser();
  return (
    <Wizard step="Step 2 of 4" title="How much time can you give it?" lede="We'll only schedule work on the days you pick. The month is still 30 calendar days.">
      <PaceForm today={civilToday("UTC")} />
    </Wizard>
  );
}
