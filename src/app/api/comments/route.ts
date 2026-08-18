import { prisma } from "@/app/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import { commentPostSchema } from "./schema";

export async function GET(req: NextRequest) {
  try {
    const OFFSET = 50;
    const { searchParams } = new URL(req.url);

    const page = Number(searchParams.get("page")) || 1;

    const [comments, totalCount] = await Promise.all([
      prisma.comment.findMany({
        orderBy: { id: "desc" },
        take: OFFSET,
        skip: (page - 1) * OFFSET,
      }),
      prisma.comment.count(),
    ]);

    return NextResponse.json(
      { comments, totalCount, totalPages: Math.ceil(totalCount / OFFSET) },
      { status: 200 },
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const comment = commentPostSchema.safeParse(body);

    if (!comment.success) {
      return NextResponse.json(
        { error: comment.error.flatten() },
        { status: 400 },
      );
    }

    const prismaComment = await prisma.comment.create({
      data: comment.data,
    });

    return NextResponse.json(prismaComment, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
