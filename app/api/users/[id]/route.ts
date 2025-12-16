import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const idParam = (await params).id;
        const id = Number(idParam);
        if (Number.isNaN(id)) {
            return NextResponse.json({ status: 400, message: "Invalid id" });
        }

        const data = await req.json();

        const user = await prisma.user.findUnique({ where: { id } });

        if (!user)
            return NextResponse.json({ status: 404, message: "User not found" });

        const updatedUser = await prisma.user.update({ where: { id }, data: { name: data.name } });

        return NextResponse.json({ data: updatedUser, status: 201 });
    } catch (e) {
        return NextResponse.json({ status: 500 });
    }
}


export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const idParam = (await params).id;
        const id = Number(idParam);
        if (Number.isNaN(id)) {
            return NextResponse.json({ status: 400, message: "Invalid id" });
        }

        const user = await prisma.user.findUnique({ where: { id } });

        if (!user) return NextResponse.json({ status: 404, message: "User not found" });

        await prisma.user.delete({ where: { id } });

        return NextResponse.json({ status: 204 });
    } catch (e) {
        return NextResponse.json({ status: 500 });
    }
}