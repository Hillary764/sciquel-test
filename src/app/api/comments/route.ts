import { NextRequest, NextResponse } from "next/server";
import { useSearchParams } from "next/navigation";
import { prisma } from "@/lib/prisma"
import { commentGetSchema, commentPostSchema } from "./schema"

export async function GET(req: NextRequest){
    // fill here in
    const index = parseInt(req.nextUrl.searchParams.get("index") || "0")

    const getData = commentGetSchema.safeParse({ index: index })
    if (!getData.success) {
        return NextResponse.json( {error: "Invalid index" , details: getData.error},
            {status: 404}
        )
    }

    const commentObj = await prisma.comment.findMany({
        skip: index,
        take: 50,
        orderBy: {
            createdAt: 'desc'
        }
    })
    
    return NextResponse.json( commentObj, { status: 200 })
}

export async function POST(req: NextRequest){
    // fill here in
    const data = await req.json();
    
    const postData = commentPostSchema.safeParse(data)
    
    if (!postData.success) {
        return NextResponse.json( {error: "Invalid input", details: postData.error}, 
            {status: 400})
    }
    try {
        const commentObj = await prisma.comment.create({
        data: postData.data
        })
        
        return NextResponse.json( commentObj, { status: 200 })
    }

    catch (err) {
        return NextResponse.json({ error: err }, { status: 400 })
    }

    
    


}