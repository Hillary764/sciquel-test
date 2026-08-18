import { NextRequest, NextResponse } from "next/server";

import {prisma} from "@/lib/prisma"
import { commentPostSchema } from "./schema";


export async function GET(req: NextRequest){
    // fill here in

    return NextResponse.json({ test: "success", }, { status: 200 })
}

export async function POST(req: NextRequest){

    let body: unknown;

    try {
        body = await req.json();
    } 

    catch {
        return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const parsed = commentPostSchema.safeParse(body);

    if (!parsed.success) {
        return NextResponse.json(
            { error: "Invalid comment", details: parsed.error.flatten() },
            { status: 400 }
        );
    }

    try {
        const created = await prisma.comment.create({
            data: parsed.data,
        });

        return NextResponse.json(created, { status: 200 });
    } 
    
    catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Failed to create comment" },
            { status: 500 }
        );
    }
}