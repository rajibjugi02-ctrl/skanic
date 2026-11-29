import { NextResponse } from "next/server";
import { createUser, findUserByEmail } from "@/lib/user-store";
import { registerSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "Data pendaftaran tidak valid",
        },
        { status: 400 }
      );
    }

    const existing = findUserByEmail(parsed.data.email);
    if (existing) {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Silakan masuk dengan akun tersebut." },
        { status: 409 }
      );
    }

    const user = createUser({
      email: parsed.data.email,
      name: parsed.data.name,
      password: parsed.data.password,
      provider: "credentials",
    });

    return NextResponse.json(
      {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses pendaftaran." },
      { status: 500 }
    );
  }
}
