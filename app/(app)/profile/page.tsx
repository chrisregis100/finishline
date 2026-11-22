import { ProfileForms } from "@/components/profile-forms";
import { signOutAction } from "@/lib/actions";
import { readAvatar } from "@/lib/data";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await requireUser();
  const avatar = await readAvatar(user.id);
  return (
    <main id="content" className="main" style={{ display: "grid", gap: 16, maxWidth: 720 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {avatar ? <img src={avatar} alt="" width={56} height={56} style={{ width: 56, height: 56, borderRadius: 999, objectFit: "cover" }} /> : <div className="avatar" style={{ width: 56, height: 56, fontSize: 18 }}>{user.name.slice(0, 1)}</div>}
        <div>
          <p className="mono dim">Settings</p>
          <h1 className="h1">{user.name}</h1>
          <p className="muted">{user.email}</p>
        </div>
      </div>
      <nav style={{ display: "flex", gap: 8, flexWrap: "wrap" }} aria-label="Account">
        <a className="btn btn-ghost btn-sm" href="/profile/edit">Edit profile</a>
        <a className="btn btn-ghost btn-sm" href="/profile/security">Email & password</a>
        <a className="btn btn-ghost btn-sm" href="/profile/photo">Photo</a>
        <a className="btn btn-ghost btn-sm" href="/profile/delete">Delete account</a>
      </nav>
      <ProfileForms name={user.name} email={user.email} />
      <a className="btn btn-ghost" href="/install">Install FinishLine</a>
      <form action={signOutAction} className="mob">
        <button className="btn btn-ghost" type="submit">Sign out</button>
      </form>
    </main>
  );
}
