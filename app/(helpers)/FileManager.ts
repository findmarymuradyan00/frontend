"use server"

import { readFile, writeFile } from "fs/promises"
import { Song } from "./types"
import uniqid from 'uniqid'

export const getAllSongs = async ():Promise<Partial<Song>[]>=>{
    const rawData = await readFile('./data.json','utf-8')
    if(!rawData) return []

    return JSON.parse(rawData)
}

export const deleteSong = async (id:string):Promise<void>=>{
    const songs = await getAllSongs()
    const filtered = songs.filter(s => s.id !== id)
    await writeFile("./data.json", JSON.stringify(filtered))
}
export const updateSong = async (song: Song): Promise<void> => {
    const songs = await getAllSongs()
    const index = songs.findIndex(s => s.id === song.id)
    if (index === -1) return
    songs[index] = { ...songs[index], ...song }
    await writeFile("./data.json", JSON.stringify(songs))
}

export const addNewSong = async (song:Partial<Song>):Promise<void>=>{
    const songs = await getAllSongs()
    songs.push({
        ...song,
        id:uniqid("user_")
    })
    await writeFile("./data.json", JSON.stringify(songs))
}