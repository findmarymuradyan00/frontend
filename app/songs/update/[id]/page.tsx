"use client"

import { Song } from "@/app/(helpers)/types"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { useParams } from "next/navigation"

const fields: { name: keyof Song; label: string; placeholder: string }[] = [
  { name: "user",     label: "User",     placeholder: "e.g. john_doe" },
  { name: "title",    label: "Title",    placeholder: "e.g. Bohemian Rhapsody" },
  { name: "artist",   label: "Artist",   placeholder: "e.g. Queen" },
  { name: "genre",    label: "Genre",    placeholder: "e.g. Rock" },
  { name: "duration", label: "Duration", placeholder: "e.g. 5:55" },
]

export default function UpdateSong() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const { register, handleSubmit, formState: { errors }, reset } = useForm<Song>()

  useEffect(() => {
    axios
    .get<Song[]>('/api/songs')
    .then((response) => {
      const song = response.data.find(s => s.id === id)
      reset(song)
    })
    .catch(err => {
      if(axios.isAxiosError(err)){
        console.error(err.response?.data ?? err.message)
      }
    })
  }, [id])

  const onSubmit = (data: Song) => {
    axios.patch(`/api/songs/`, data).then(() => router.push('/'))
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
      <div className="w-full max-w-lg">
        <p className="text-p-orange text-sm font-semibold uppercase tracking-widest mb-1">Update entry</p>
        <h1 className="text-4xl font-bold text-p-dark mb-8">Update Song</h1>

        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-p-orange via-p-amber to-p-yellow" />

          <form onSubmit={handleSubmit(onSubmit)} className="p-8 flex flex-col gap-5">
            {fields.map((field) => (
              <div key={field.name} className="flex flex-col gap-1.5">
                <label htmlFor={field.name} className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  {field.label}
                </label>
                <input
                  id={field.name}
                  type="text"
                  placeholder={field.placeholder}
                  {...register(field.name, { required: `${field.label} is required` })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm text-p-dark placeholder-stone-300 focus:outline-none focus:border-p-amber focus:bg-white focus:ring-2 focus:ring-p-amber/20 transition-all"
                />
                {errors[field.name] && (
                  <span className="text-xs text-red-400">{errors[field.name]?.message}</span>
                )}
              </div>
            ))}

            <div className="pt-2 flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-p-dark hover:bg-p-orange text-white font-semibold py-3 rounded-xl transition-colors text-sm"
              >
                Save Changes
              </button>
              <a
                href="/"
                className="px-5 py-3 rounded-xl border border-stone-200 text-stone-500 hover:border-stone-300 hover:text-stone-700 text-sm font-medium transition-colors text-center"
              >
                Cancel
              </a>
            </div>
          </form>
        </div>

        <div className="mt-6 h-1 w-24 rounded-full bg-p-orange opacity-40" />
      </div>
    </div>
  )
}