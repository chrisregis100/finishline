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
  const notice = params.expired
    ? "Your session expired. Sign in again."
    : params.reset
      ? "Password updated. Sign in with the new one."
      : undefined;
  return (
    <AuthCard title="Welcome back." lede="Day 12 is waiting — or wherever you left the month.">
      <SignInForm next={safeNext(params.next)} google={googleEnabled()} notice={notice} />
      <p className="mt-4 text-sm text-muted">
        <a className="font-semibold text-violet-ink" href="/forgot-password">Forgot password</a>
        <span> · </span>
        <a className="font-semibold text-violet-ink" href="/sign-up">Create an account</a>
      </p>
    </AuthCard>
  );
}
