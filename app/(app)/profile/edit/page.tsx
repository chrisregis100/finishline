import { ProfileForms } from "@/components/profile-forms";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function EditProfilePage() {
  const user = await requireUser();
  return (
    <main id="content" className="main" style={{ maxWidth: 640 }}>
      <p className="mono dim">Account</p>
      <h1 className="h1" style={{ marginTop: 8 }}>Edit profile</h1>
      <div style={{ marginTop: 18 }}>
        <ProfileForms name={user.name} email={user.email} only="name" />
      </div>
    </main>
  );
}
