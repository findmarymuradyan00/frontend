import type React from "react"
import { BASE } from "../configs/api"

type Props = {
  avatar?: string
  firstName: string
  lastName: string
  className?: string
  initialsClassName?: string
  onClick?:()=>void
}

export const Image: React.FC<Props> = ({ avatar, firstName, lastName, className = "", initialsClassName = "", onClick}) => {
  const initials = `${firstName[0]}${lastName[0]}`.toUpperCase()
  const avatarSrc = avatar?.startsWith("http") ? avatar : `${BASE}/${avatar}`

  return avatar ? (
  <img
    src={avatarSrc}
    alt={`${firstName} ${lastName}`}
    onClick={onClick}
    className={`rounded-full object-cover cursor-pointer ${className}`}
  />
) : (
  <div
    onClick={onClick}
    className={`rounded-full flex items-center justify-center cursor-pointer ${className}`}
  >
    <span className={initialsClassName}>{initials}</span>
  </div>
)
}
