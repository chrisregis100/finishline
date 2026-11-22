import { AuthCard } from "@/components/auth-card";
import { ForgotForm } from "@/components/auth-forms";

export const dynamic = "force-dynamic";

export default function ForgotPage() {
  return (
    <AuthCard title="Forgot your password?" lede="We'll email you a link to reset it. If this environment can't deliver email, the link appears here.">
      <ForgotForm />
      <p className="mt-4 text-sm"><a className="font-semibold text-violet-ink" href="/sign-in">Back to sign in</a></p>
    </AuthCard>
  );
}
