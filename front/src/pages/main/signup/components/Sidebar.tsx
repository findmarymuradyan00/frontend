import type React from "react"
import { NavLink, useNavigate } from "react-router-dom"
import type { NavItem } from "../../../../helpers/types"

type Props = {navItems: NavItem[]}
export const Sidebar:React.FC<Props> = ({navItems}) =>{

  const navigate = useNavigate()
  const handleLogOut = () => {
    localStorage.removeItem("auth_token")
    navigate("/login")
  }

    return(
        <>
                <aside className="relative z-10 hidden md:flex md:w-64 lg:w-72 shrink-0 flex-col bg-gradient-to-b from-[rgb(74,68,102)] to-[rgb(58,53,82)] border-r border-white/[0.07] overflow-hidden">
          {/* Decorative rings */}
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full border-2 border-white" />
            <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full border border-white" />
          </div>

          {/* Dot grid overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.06]"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgb(241,247,212) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Logo */}
          <div className="relative z-10 flex items-center gap-3 px-7 pt-8 pb-10">
            <div className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center shadow-lg">
              <div className="w-4 h-4 rounded-full bg-[rgb(241,247,212)]" />
            </div>
            <span className="font-extrabold text-white text-base tracking-wide">
              SocialNet
            </span>
          </div>

          {/* Nav links */}
          <nav className="relative z-10 flex-1 px-4 space-y-1">
            {navItems.map(({ to, label, icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/profile"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold tracking-wide transition-all duration-200 ` +
                  (isActive
                    ? "bg-white/15 text-white shadow-sm backdrop-blur-sm border border-white/10"
                    : "text-white/50 hover:text-white/85 hover:bg-white/8")
                }
              >
                <span className="text-base leading-none">{icon}</span>
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Log out */}
          <div className="relative z-10 px-4 pb-8 pt-4 ">
            <div className="h-px bg-white/10 mb-4 "  />
            <button onClick={handleLogOut } className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl cursor-pointer text-sm font-semibold text-white/50 hover:text-white/85 hover:bg-white/8 tracking-wide transition-all duration-200">
              <span className="text-base leading-none ">⊗</span>
              Log out
            </button>
          </div>
        </aside>
        </>
    )
}