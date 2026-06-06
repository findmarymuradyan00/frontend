import { useEffect, useState } from "react"
import type { Account } from "../../../../helpers/types"
import { Http } from "../../../../configs/api"
import { Image } from "../../../../components/Image"
import { useDebounce } from "../../../../helpers/hooks/useDebounce"
import { Link } from "react-router-dom"

export const Search = () => {
    const [text, setText] = useState("")
    const [users, setUsers] = useState<Account[]>([])

    const debouncedText= useDebounce(text)
    useEffect(() => {
        if(!text) {
            return setUsers([])
        }
            Http
                .get<{ users: Account[] }>(`/account/search/${text}`)
                .then(response => setUsers(response.data.users))
    }, [debouncedText])

    return (
        <div className="h-full bg-[rgb(241,247,212)] rounded-3xl p-6 shadow-[0_8px_32px_rgba(74,68,102,0.1)]">
            <p className="text-[10px] font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.12em] mb-3">
                Find friends
            </p>

            <div className="relative mb-4">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[rgb(74,68,102)]/30 text-sm">
                    &#128269;
                </span>
                <input
                    type="text"
                    value={text}
                    placeholder="Search by name or username…"
                    onChange={(e) => setText(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-white/70 border border-[rgb(74,68,102)]/10 text-[rgb(74,68,102)] text-sm placeholder:text-[rgb(74,68,102)]/30 outline-none focus:border-[rgb(110,173,188)]/60 focus:shadow-[0_0_0_3px_rgba(110,173,188,0.12)] transition-all duration-200"
                />
            </div>

            {text && (
                <p className="text-[11px] text-[rgb(74,68,102)]/40 font-medium mb-3">
                    {users.length === 0 ? "No results" : `${users.length} result${users.length !== 1 ? "s" : ""}`}
                </p>
            )}

            <div className="flex flex-col gap-2 overflow-y-auto max-h-36 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[rgb(74,68,102)]/20 [&::-webkit-scrollbar-thumb]:rounded-full">
                {users.map(user => (
                    <Link to={`/profile/${user.username}`}>
                    <div
                        
                        key={user.id}
                        className="flex items-center gap-3 bg-white/60 rounded-2xl px-4 py-3 border border-[rgb(74,68,102)]/8 hover:border-[rgb(110,173,188)]/40 hover:shadow-sm cursor-pointer transition-all duration-200 group"
                    >
                        <Image
                            avatar={user.avatar}
                            firstName={user.firstName}
                            lastName={user.lastName}
                            className="w-9 h-9 border-2 border-[rgb(110,173,188)]/30 shrink-0"
                            initialsClassName="text-xs font-bold text-[rgb(74,68,102)]"
                        />
                        <div className="min-w-0">
                            <p className="text-[rgb(74,68,102)] text-sm font-semibold truncate leading-tight group-hover:text-[rgb(110,173,188)] transition-colors duration-200">
                                {user.firstName} {user.lastName}
                            </p>
                            <p className="text-[rgb(74,68,102)]/40 text-xs truncate">@{user.username}</p>
                        </div>
                    </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}
