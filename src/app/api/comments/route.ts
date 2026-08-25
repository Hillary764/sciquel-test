import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest){
    // fill here in
    const { searchParams } = new URL(req.url);
    const limitParam = searchParams.get("limit");

    const limit = limitParam ? parseInt(limitParam, 10) : 50;

    if (isNaN(limit) || limit <= 0){
        return NextResponse.json({ error: "no comments to request"}, {status: 400});
    }
    
    const comments = await prisma.comment.findMany({ take: limit, orderBy: { id: "desc" } });


    

    return NextResponse.json({ test: "success", data: comments }, { status: 200 })
}

interface CommentPostRequest{
    name: string;
    email: string;
    comment: string;
}

export async function POST(req: NextRequest){
    // fill here in
    const body: CommentPostRequest = await req.json()
    if (!body.name){
        return NextResponse.json({ error: "Missing Name", }, {status: 400})
    }
    else if (!body.email){
        return NextResponse.json({error: "Missing Email", }, {status: 400})
    }

    else if (!body.comment){
        return NextResponse.json({error: "Missing Comment",}, {status: 400})
    }

    const newComment = await prisma.comment.create({data: {name: body.name, email: body.email, comment: body.comment}})


    return NextResponse.json({ test: "success", data: newComment }, { status: 200 })
}