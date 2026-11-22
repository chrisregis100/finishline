import { ProfileForms } from "@/components/profile-forms";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function SecurityPage() {
  const user = await requireUser();
  return (
    <main id="content" className="main" style={{ maxWidth: 640 }}>
      <p className="mono dim">Account</p>
      <h1 className="h1" style={{ marginTop: 8 }}>Email & password</h1>
      <div style={{ marginTop: 18 }}>
        <ProfileForms name={user.name} email={user.email} only="security" />
      </div>
    </main>
  );
}
