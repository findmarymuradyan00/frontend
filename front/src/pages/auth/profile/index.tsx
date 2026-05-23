import { useOutletContext } from "react-router-dom"
import type { Context } from "../../../helpers/types"
import { ProfileHeader } from "./components/ProfileHeader"
import { PersonRow } from "./components/PersonRow"
import { SectionLabel } from "./components/SectionLabel"

export const Profile = () => {
  const { user } = useOutletContext<Context>()

  return user && (
    <div className="p-6 md:p-8 space-y-6">

      
    <ProfileHeader user={user} />

      {/* ── Posts + Sidebar ── */}
      <div className="flex flex-col lg:flex-row gap-6">

        {/* Posts grid */}
        <div className="flex-1 space-y-4">
          <SectionLabel color="bg-[rgb(110,173,188)]" title="Posts" />

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
       
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-72 space-y-4 shrink-0">

          {/* Followers preview */}
          <div className="rounded-3xl bg-white/60 border border-[rgb(74,68,102)]/8 shadow-sm p-5 space-y-3">
            <div className="flex items-center justify-between mb-1">
              <SectionLabel color="bg-[rgb(159,203,173)]" title="Followers" />
              <span className="text-xs font-bold text-[rgb(74,68,102)]/30">
                {user.followers.length}
              </span>
            </div>

            {user.followers.length === 0 ? (
              <p className="text-xs text-[rgb(74,68,102)]/35 py-2">No followers yet</p>
            ) : (
              user.followers.slice(0, 5).map(person => (
                <PersonRow key={person.id} account={person} />
              ))
            )}
          </div>

          {/* Following preview */}
          <div className="rounded-3xl bg-white/60 border border-[rgb(74,68,102)]/8 shadow-sm p-5 space-y-3">
            <div className="flex items-center justify-between mb-1">
              <SectionLabel color="bg-[rgb(110,173,188)]" title="Following" />
              <span className="text-xs font-bold text-[rgb(74,68,102)]/30">
                {user.followings.length}
              </span>
            </div>

            {user.followings.length === 0 ? (
              <p className="text-xs text-[rgb(74,68,102)]/35 py-2">Not following anyone yet</p>
            ) : (
              user.followings.slice(0, 5).map(person => (
                <PersonRow key={person.id} account={person} />
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
