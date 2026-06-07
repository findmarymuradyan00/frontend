"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Song } from "./(helpers)/types"
import Link from "next/link"

export default function Home() {
  const [songs, setSongs] = useState<Song[]>([])

  useEffect(()=>{
    axios.get<Song[]>('/api/songs')
    .then(resposne=>{
      setSongs(resposne.data)
    })
    .catch(err => {
      if(axios.isAxiosError(err)){
        console.error(err.response?.data ?? err.message)
      }
    })
  },[])

  const handleDelete = (id:string) =>{
    axios.delete(`/api/songs/${id}`)
    .then(()=> setSongs(prev => prev.filter(song => song.id !== id)))
    .catch(err => {
      if(axios.isAxiosError(err)) console.error(err.response?.data ?? err.message)
    })
  }
  return (
    <div>
      {/* Page header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-p-orange text-sm font-semibold uppercase tracking-widest mb-1">Your Library</p>
          <h1 className="text-4xl font-bold text-p-dark">Songs</h1>
        </div>
        <span className="bg-p-yellow text-p-dark text-sm font-semibold px-4 py-1.5 rounded-full">
          {songs.length} {songs.length === 1 ? "track" : "tracks"}
        </span>
      </div>

      {/* Table card */}
      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-p-dark text-left">
              <th className="px-5 py-4 text-p-amber font-semibold text-xs uppercase tracking-wider">User</th>
              <th className="px-5 py-4 text-p-amber font-semibold text-xs uppercase tracking-wider">Title</th>
              <th className="px-5 py-4 text-p-amber font-semibold text-xs uppercase tracking-wider">Artist</th>
              <th className="px-5 py-4 text-p-amber font-semibold text-xs uppercase tracking-wider">Genre</th>
              <th className="px-5 py-4 text-p-amber font-semibold text-xs uppercase tracking-wider">Duration</th>
              <th className="px-5 py-4 text-p-amber font-semibold text-xs uppercase tracking-wider">ID</th>
              <th className="px-5 py-4 text-p-amber font-semibold text-xs uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {songs.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-16 text-center text-stone-400">
                  No songs yet. <a href="/songs/add" className="text-p-orange hover:underline font-medium">Add one →</a>
                </td>
              </tr>
            )}
            {songs.map((song) => (
              <tr key={song.id} className="hover:bg-p-yellow/10 transition-colors group">
                <td className="px-5 py-4 text-stone-600 font-medium">{song.user ?? "—"}</td>
                <td className="px-5 py-4 font-semibold text-p-dark">{song.title ?? "—"}</td>
                <td className="px-5 py-4 text-stone-500">{song.artist ?? "—"}</td>
                <td className="px-5 py-4">
                  {song.genre ? (
                    <span className="inline-block bg-p-green/25 text-stone-700 text-xs font-medium px-3 py-1 rounded-full border border-p-green/40">
                      {song.genre}
                    </span>
                  ) : "—"}
                </td>
                <td className="px-5 py-4 text-stone-500">{song.duration ?? "—"}</td>
                <td className="px-5 py-4 text-stone-300 font-mono text-xs">{song.id}</td>
                <td className="px-5 py-4 flex items-center gap-2">
                  <button
                    onClick={() => handleDelete(song.id)}
                    className="text-xs cursor-pointer font-medium px-3 py-1.5 rounded-lg bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 transition-colors"
                  >
                    Delete
                  </button>
                  <Link
                    href={`/songs/update/${song.id}`}
                    className="text-xs cursor-pointer font-medium px-3 py-1.5 rounded-lg bg-p-yellow/30 text-p-dark border border-p-yellow/60 hover:bg-p-yellow/50 transition-colors"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom accent bar */}
      <div className="mt-6 h-1 w-24 rounded-full bg-p-orange opacity-40" />
    </div>
  )
}
