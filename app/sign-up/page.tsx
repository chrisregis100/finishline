import { AuthCard } from "@/components/auth-card";
import { SignUpForm } from "@/components/auth-forms";
import { googleEnabled } from "@/lib/config";

export const dynamic = "force-dynamic";

export default function SignUpPage() {
  return (
    <AuthCard title="Start a 30-day month" lede="One course, book, or program. $79. $40 back if you finish it.">
      <SignUpForm google={googleEnabled()} />
      <p className="mt-4 text-sm text-muted">
        Already have an account? <a className="font-semibold text-violet-ink" href="/sign-in">Sign in</a>
      </p>
    </AuthCard>
  );
}
