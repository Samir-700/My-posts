import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req: NextRequest) {
    try {
        const users = await prisma.user.findMany();

        return NextResponse.json({ data: users, status: 200 });
    } catch (e) {
        return NextResponse.json({ status: 500 });
    }
}


export async function POST(req: NextRequest) {
    try {
        const data = await req.json();

        console.log(data)
        
        const newUser = await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
            },
        });

        return NextResponse.json({ data: newUser, status: 201 });
    } catch (e) {
        return NextResponse.json({ status: 500 });
    }
}