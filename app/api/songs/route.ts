import { getAllSongs, addNewSong, updateSong } from "@/app/(helpers)/FileManager"
import { Song } from "@/app/(helpers)/types"
import { NextResponse } from "next/server"

export const GET = async ()=>{
    const songs = await getAllSongs()
    return NextResponse.json(songs)
}

export const POST = async (request:Request) =>{
    const body:Song = await request.json()
    await addNewSong(body)
    return NextResponse.json({ok:true}, {status:201})
}

export const PATCH = async (request:Request) =>{
    const body:Song = await request.json()
    await updateSong(body)
    return NextResponse.json({ok:true}, {status:200})
}