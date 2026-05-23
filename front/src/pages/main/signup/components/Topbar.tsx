import { NavLink } from "react-router-dom"
import type { NavItem } from "../../../../helpers/types"
import type React from "react"

type Props = {navItems: NavItem[]}

export const Topbar:React.FC<Props> = ({navItems}) => {


    return(
        <>
         <div className="fixed top-0 left-0 right-0 z-20 md:hidden flex items-center justify-between px-5 py-4 bg-[rgb(74,68,102)]/90 backdrop-blur-md border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-[rgb(241,247,212)]" />
            </div>
            <span className="font-extrabold text-white text-sm tracking-wide">
              SocialNet
            </span>
          </div>
          <div className="flex items-center gap-1">
            {navItems.slice(0, 5).map(({ to, icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/profile"}
                className={({ isActive }) =>
                  `w-9 h-9 rounded-xl flex items-center justify-center text-sm transition-all duration-200 ` +
                  (isActive
                    ? "bg-white/20 text-white"
                    : "text-white/45 hover:text-white/75")
                }
              >
                {icon}
              </NavLink>
            ))}
          </div>
        </div>
        </>
    )
}