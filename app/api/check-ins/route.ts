import { NextResponse } from "next/server";
import { recordCheckIn } from "@/lib/data";
import { AppError } from "@/lib/errors";
import { getSession } from "@/lib/session";
import { checkInSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const body = await request.json().catch(() => null);
  const parsed = checkInSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid check-in." }, { status: 400 });
  try {
    const result = await recordCheckIn({
      userId: session.user.id,
      name: session.user.name,
      outcome: parsed.data.outcome,
      note: parsed.data.note,
      clientId: parsed.data.clientId,
    });
    return NextResponse.json({ ok: true, replay: result.replay, reply: result.checkIn.aiReply });
  } catch (error) {
    if (error instanceof AppError) {
      const status = /already/i.test(error.message) ? 409 : 400;
      return NextResponse.json({ error: error.message }, { status });
    }
    return NextResponse.json({ error: "Couldn't save the check-in." }, { status: 500 });
  }
}
