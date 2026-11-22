import { ProfileForms } from "@/components/profile-forms";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function DeleteAccountPage() {
  const user = await requireUser();
  return (
    <main id="content" className="main" style={{ maxWidth: 640 }}>
      <p className="mono dim">Settings</p>
      <h1 className="h1" style={{ marginTop: 8 }}>Delete account</h1>
      <p className="muted" style={{ marginTop: 8 }}>
        If a month is still open, deleting the account ends it immediately. The $79 is not refunded.
      </p>
      <div style={{ marginTop: 18 }}>
        <ProfileForms name={user.name} email={user.email} only="delete" />
      </div>
    </main>
  );
}
