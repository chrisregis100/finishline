import { AuthCard } from "@/components/auth-card";
import { ForgotForm } from "@/components/auth-forms";

export const dynamic = "force-dynamic";

export default function ForgotPage() {
  return (
    <AuthCard title="Reset your password" lede="We'll send a link if this environment can deliver email. Otherwise the link appears here.">
      <ForgotForm />
      <p className="mt-4 text-sm"><a className="font-semibold text-violet-ink" href="/sign-in">Back to sign in</a></p>
    </AuthCard>
  );
}
