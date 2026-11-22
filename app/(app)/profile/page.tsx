import { ProfileForms } from "@/components/profile-forms";
import { Mono } from "@/components/ui";
import { signOutAction } from "@/lib/actions";
import { readAvatar } from "@/lib/data";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await requireUser();
  const avatar = await readAvatar(user.id);
  return (
    <main id="content" className="grid gap-4">
      <div className="flex items-center gap-3">
        {avatar ? <img src={avatar} alt="" className="h-14 w-14 rounded-full object-cover" /> : <div className="grid h-14 w-14 place-items-center rounded-full bg-[#F4F0FF] font-display text-xl text-violet-ink">{user.name.slice(0, 1)}</div>}
        <div>
          <Mono>Account</Mono>
          <h1 className="font-display text-4xl font-semibold">{user.name}</h1>
        </div>
      </div>
      <ProfileForms name={user.name} email={user.email} />
      <a className="font-semibold text-violet-ink" href="/install">Install FinishLine</a>
      <form action={signOutAction}>
        <button className="h-12 rounded-[14px] border border-line bg-white px-4 font-semibold lg:hidden" type="submit">
          Sign out
        </button>
      </form>
    </main>
  );
}
