import { AuthCard } from "@/components/auth-card";
import { SignInForm } from "@/components/auth-forms";
import { googleEnabled, safeNext } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; expired?: string; reset?: string }>;
}) {
  const params = await searchParams;
  const expired = Boolean(params.expired);
  const reset = Boolean(params.reset);
  const title = expired ? "Your session expired." : reset ? "Password updated." : "Welcome back.";
  const lede = expired
    ? "Sign in again to pick up the month."
    : reset
      ? "Sign in with the new one. The month is where you left it."
      : "Day 12 is waiting — or wherever you left the month.";
  return (
    <AuthCard title={title} lede={lede}>
      <SignInForm next={safeNext(params.next)} google={googleEnabled()} />
      <p className="mt-4 text-sm text-muted">
        <a className="font-semibold text-violet-ink" href="/forgot-password">Forgot password</a>
        <span> · </span>
        <a className="font-semibold text-violet-ink" href="/sign-up">Create an account</a>
      </p>
    </AuthCard>
  );
}
