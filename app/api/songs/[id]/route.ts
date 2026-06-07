import { deleteSong } from "@/app/(helpers)/FileManager"
import { NextResponse } from "next/server"

export const DELETE = async (_req: Request, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params
    await deleteSong(id)
    return NextResponse.json({ ok: true })
}
