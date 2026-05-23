import { Outlet } from "react-router-dom";
import { useAuth } from "../../helpers/hooks/useAuth";
import { Sidebar } from "../main/signup/components/Sidebar";
import { Topbar } from "../main/signup/components/Topbar";

const navItems = [
  { to: "/profile", label: "Profile", icon: "○" },
  { to: "/profile/posts", label: "Posts", icon: "◈" },
  { to: "/profile/messages", label: "Messages", icon: "◻" },
  { to: "/profile/followers", label: "Followers", icon: "◎" },
  { to: "/profile/followings", label: "Followings", icon: "◉" },
  { to: "/profile/settings", label: "Settings", icon: "◇" },
];

export const AuthLayout = () => {
  const [user, setUser] = useAuth()

  return (
    user && (
      <div className="min-h-screen w-full flex bg-[rgb(74,68,102)] relative overflow-hidden">
        {/* Ambient background blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[rgb(110,173,188)] opacity-[0.10] blur-3xl" />
          <div className="absolute -bottom-40 -right-20 w-[600px] h-[600px] rounded-full bg-[rgb(159,203,173)] opacity-[0.10] blur-3xl" />
          <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] rounded-full bg-[rgb(241,247,212)] opacity-[0.05] blur-2xl" />
        </div>

        {/* ── Sidebar ── */}
        <Sidebar navItems={navItems}/>

        {/* ── Mobile top bar ── */}
       <Topbar navItems={navItems}/>

        {/* ── Main content ── */}
        <main className="relative z-10 flex-1 flex flex-col md:m-4 md:rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.35)] mt-16 md:mt-0">
          {/* Content header strip */}
          <div className="bg-[rgb(241,247,212)]/97 backdrop-blur-2xl border-b border-[rgb(74,68,102)]/8 px-8 py-5 hidden md:flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[rgb(110,173,188)]" />
              <span className="text-xs font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.12em]">
                Dashboard
              </span>
            </div>
            <div className="w-8 h-8 rounded-2xl bg-gradient-to-br from-[rgb(74,68,102)] to-[rgb(110,173,188)] shadow-sm" />
          </div>

          {/* Outlet */}
          <div className="flex-1 bg-[rgb(241,247,212)]/97 backdrop-blur-2xl overflow-y-auto">
            <Outlet context={{ user, setUser }} />
          </div>
        </main>
      </div>
    )
  );
};
