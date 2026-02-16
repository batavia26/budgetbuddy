import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const updateSchema = z.object({
  name: z.string().min(1).max(50).optional(),
  icon: z.string().max(10).optional(),
  color: z.string().max(20).optional(),
});

async function getAuthUser() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getAuthUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const existing = await prisma.category.findFirst({
    where: { id: params.id, userId: user.id, isDefault: false },
  });
  if (!existing) return NextResponse.json({ error: "Not found or not editable" }, { status: 404 });

  try {
    const body = await request.json();
    const data = updateSchema.parse(body);

    const category = await prisma.category.update({
      where: { id: params.id },
      data,
    });

    return NextResponse.json({ category });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getAuthUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const existing = await prisma.category.findFirst({
    where: { id: params.id, userId: user.id, isDefault: false },
  });
  if (!existing) return NextResponse.json({ error: "Not found or not deletable" }, { status: 404 });

  await prisma.category.delete({ where: { id: params.id } });

  return NextResponse.json({ success: true });
}
