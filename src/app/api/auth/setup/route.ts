import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const { userId, email, name } = await request.json();

    if (!userId || !email) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const user = await prisma.user.upsert({
      where: { id: userId },
      update: { email, name: name || email.split("@")[0] },
      create: {
        id: userId,
        email,
        name: name || email.split("@")[0],
      },
    });

    return NextResponse.json({ user });
  } catch (error) {
    console.error("Setup error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
