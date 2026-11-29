import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { updateUserProfile } from "@/lib/user-store";
import { onboardingSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Sesi tidak ditemukan" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = onboardingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data biodata tidak valid" },
        { status: 400 }
      );
    }

    const updated = updateUserProfile(session.user.email, parsed.data);

    return NextResponse.json({
      onboardingCompleted: true,
      profile: updated.profile,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan biodata." },
      { status: 500 }
    );
  }
}
