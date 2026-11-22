import { ReviewForm } from "@/components/review-form";
import { Card, Mono } from "@/components/ui";
import { civilToday } from "@/lib/domain/dates";
import { currentGoal, planFor, reviewsFor } from "@/lib/data";
import { requireUser } from "@/lib/session";
import { notFound, redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function WeekPage({
  params,
  searchParams,
}: {
  params: Promise<{ week: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const user = await requireUser();
  const { week: raw } = await params;
  const week = Number(raw);
  if (![1, 2, 3, 4].includes(week)) notFound();
  const goal = await currentGoal(user.id);
  if (!goal) redirect("/today");
  const days = await planFor(goal.id);
  const marker = days.find((day) => day.reviewWeek === week);
  if (!marker) notFound();
  const today = civilToday(goal.timezone);
  if (marker.date > today) redirect("/reviews");
  const saved = (await reviewsFor(goal.id)).find((review) => review.weekNumber === week);
  const query = await searchParams;
  return (
    <main id="content" className="grid gap-4">
      <Mono>Week {week}</Mono>
      <h1 className="font-display text-4xl font-semibold">How the week went</h1>
      {query.saved ? <p className="text-sm font-semibold text-ok" role="status">Review saved.</p> : null}
      {saved ? (
        <Card>
          <p className="text-lg leading-8">{saved.summary}</p>
          <p className="mt-3 text-sm text-muted">Decision: {saved.decision}. Pace: {saved.pace}. {saved.minutesPerDay} minutes, {saved.daysPerWeek} days a week from here.</p>
        </Card>
      ) : (
        <ReviewForm week={week} />
      )}
    </main>
  );
}
