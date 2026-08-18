import { NextRequest, NextResponse } from "next/server";

import {prisma} from "@/lib/prisma"
import {commentGetSchema, commentPostSchema } from "./schema";


export async function GET(req: NextRequest){
    const indexParam = req.nextUrl.searchParams.get("index");
    const parsed = commentGetSchema.safeParse(
        indexParam === null ? {} : { index: indexParam }
    );

    if (!parsed.success) {
        return NextResponse.json(
            {error: "Invalid query", details: parsed.error.flatten()},
            {status: 400}
        );
    }

    try {
        const comments = await prisma.comment.findMany({
            orderBy: [{timeCreated: "desc"},{id: "desc"}],
            skip: parsed.data.index,
            take: 50,
        });

        return NextResponse.json(comments, {status: 200});
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            {error: "Failed to fetch comments"},
            {status: 500}
        );
    }
}

export async function POST(req: NextRequest){

    let body: unknown;

    try {
        body = await req.json();
    } 

    catch {
        return NextResponse.json({error: "Invalid JSON"}, { status: 400 });
    }

    const parsed = commentPostSchema.safeParse(body);

    if (!parsed.success) {
        return NextResponse.json(
            {error: "Invalid comment", details: parsed.error.flatten()},
            {status: 400}
        );
    }

    try {
        const created = await prisma.comment.create({
            data: parsed.data,
        });

        return NextResponse.json(created, {status: 201});
    } 
    
    catch (error) {
        console.error(error);
        return NextResponse.json(
            {error: "Failed to create comment"},
            {status: 500}
        );
    }
}