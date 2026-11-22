import { AuthCard } from "@/components/auth-card";
import { ResetForm } from "@/components/auth-forms";

export const dynamic = "force-dynamic";

export default async function ResetPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const params = await searchParams;
  return (
    <AuthCard title="Choose a new password." lede="Use at least 8 characters. Other sessions will be signed out.">
      {params.token ? <ResetForm token={params.token} /> : <p className="text-danger">This reset link is missing its token. Request a new one.</p>}
    </AuthCard>
  );
}
