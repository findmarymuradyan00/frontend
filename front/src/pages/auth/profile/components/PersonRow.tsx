import type React from "react"
import type { Account } from "../../../../helpers/types"

type Props = {account:Account}

export const PersonRow:React.FC<Props>= ({account}) => {
  const initials = `${account.firstName[0]}${account.lastName[0]}`.toUpperCase()
  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      {account.avatar ? (
        <img
          src={account.avatar}
          alt={`${account.firstName} ${account.lastName}`}
          className="w-9 h-9 rounded-full object-cover border-2 border-[rgb(74,68,102)]/8 shrink-0"
        />
      ) : (
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[rgb(110,173,188)] to-[rgb(74,68,102)] flex items-center justify-center border-2 border-white/30 shrink-0 shadow-sm">
          <span className="text-white text-xs font-extrabold">{initials}</span>
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-[rgb(74,68,102)] text-sm font-semibold truncate leading-tight group-hover:text-[rgb(110,173,188)] transition-colors duration-200">
          {account.firstName} {account.lastName}
        </p>
        <p className="text-[rgb(74,68,102)]/40 text-xs truncate">@{account.username}</p>
      </div>
    </div>
  )
}
