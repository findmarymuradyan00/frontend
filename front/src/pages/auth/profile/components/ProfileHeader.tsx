import type React from "react";
import type { Account } from "../../../../helpers/types";
import { useState } from "react";
import { Http } from "../../../../configs/api";

type Props = { user: Account };

export const ProfileHeader: React.FC<Props> = ({ user }) => {
  const initials = `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();

  const [bio, setBio] = useState(user.bio)
  const [editing, setEditing] = useState(false)

  return (
    <>
      {/* ── Profile header card ── */}
      <div className="rounded-3xl overflow-hidden shadow-[0_8px_32px_rgba(74,68,102,0.13)] flex flex-col md:flex-row">
        {/* Left – avatar panel */}
        <div className="md:w-[38%] bg-gradient-to-br from-[rgb(110,173,188)] via-[rgb(74,68,102)] to-[rgb(74,68,102)] p-10 flex flex-col items-center justify-center relative overflow-hidden">
          {/* Decorative rings */}
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full border-2 border-white" />
            <div className="absolute -bottom-10 -left-10 w-56 h-56 rounded-full border border-white" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-white" />
          </div>
          {/* Dot grid */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgb(241,247,212) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-4">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={`${user.firstName} ${user.lastName}`}
                className="w-28 h-28 rounded-full object-cover border-4 border-white/30 shadow-2xl"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/30 shadow-2xl flex items-center justify-center">
                <span className="text-4xl font-extrabold text-white tracking-tight">
                  {initials}
                </span>
              </div>
            )}

            <div className="text-center">
              <p className="text-white font-extrabold text-xl tracking-tight">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-white/55 text-sm mt-1">@{user.username}</p>
            </div>

            {user.isAccountPrivate && (
              <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-3 py-1.5">
                <span className="text-white/70 text-xs font-semibold tracking-wide">
                  Private account
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right – details panel */}
        <div className="flex-1 bg-[rgb(241,247,212)] p-8 flex flex-col justify-between gap-6">
          {/* Bio */}
          <div>
            <p className="text-[10px] font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.12em] mb-2">
              About
            </p>
            {editing ? (
              <textarea
                autoFocus
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    Http.patch("/account/bio", { bio })
                    setEditing(false)
                  }
                  if (e.key === "Escape") setEditing(false)
                }}
                onBlur={() => setEditing(false)}
                rows={1}
                className="w-full bg-transparent text-[rgb(74,68,102)]/60 text-sm leading-relaxed resize-none outline-none"
              />
            ) : (
              <p
                onClick={() => setEditing(true)}
                className="text-[rgb(74,68,102)]/60 text-sm leading-relaxed cursor-text"
              >
                {bio || "Add a bio..."}
              </p>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Followers", value: user.followers.length },
              { label: "Following", value: user.followings.length },
               { label: "Posts", value: user.posts.length }

            ].map(({ label, value }) => (
              <div
                key={label}
                className="bg-white/60 rounded-2xl px-4 py-4 text-center border border-[rgb(74,68,102)]/8 shadow-sm"
              >
                <p className="text-2xl font-extrabold text-[rgb(74,68,102)] leading-none">
                  {value}
                </p>
                <p className="text-[10px] font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.1em] mt-1">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-[rgb(74,68,102)] via-[rgb(88,80,120)] to-[rgb(110,173,188)] text-white text-sm font-bold tracking-wide shadow-[0_4px_12px_rgba(74,68,102,0.18)] hover:shadow-[0_6px_18px_rgba(110,173,188,0.18)] hover:scale-[1.01] active:scale-[0.98] transition-all duration-300">
              Edit Profile
            </button>
            <button className="px-6 py-3.5 rounded-2xl border-2 border-[rgb(74,68,102)]/12 bg-white/50 text-[rgb(74,68,102)] text-sm font-semibold hover:bg-white hover:border-[rgb(110,173,188)]/50 hover:shadow-md transition-all duration-300">
              Share
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
