import { useState } from "react";
import { Privacy } from "./components/Privacy";
import { Password } from "./components/Password";
import { Avatar } from "./components/Avatar";
import { Theme } from "./components/Theme";

type Tab = "privacy" | "password" | "avatar" | "theme";

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "privacy", label: "Privacy", icon: "🔒" },
  { id: "password", label: "Password", icon: "🔑" },
  { id: "avatar", label: "Avatar", icon: "🖼️" },
  { id: "theme", label: "Theme", icon: "🎨" },
];

const panels: Record<Tab, React.ReactNode> = {
  privacy: <Privacy />,
  password: <Password />,
  avatar: <Avatar />,
  theme: <Theme />,
};

export const Settings = () => {
  const [active, setActive] = useState<Tab>("privacy");

  return (
    <div className="min-h-screen bg-[rgb(241,247,212)] relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[rgb(110,173,188)] opacity-[0.07] blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[rgb(159,203,173)] opacity-10 blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto py-10 px-4">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-[rgb(74,68,102)]">
            Settings
          </h2>
          <p className="text-sm text-[rgb(74,68,102)]/45 mt-1 tracking-[0.04em]">
            Manage your account preferences
          </p>
        </div>

        <div className="flex gap-6 items-start">
          {/* Sidebar nav */}
          <nav className="w-52 shrink-0">
            <div className="rounded-3xl bg-white/60 border border-[rgb(74,68,102)]/8 shadow-[0_8px_32px_rgba(74,68,102,0.13)] backdrop-blur-sm overflow-hidden">
              <ul className="flex flex-col p-2 gap-1">
                {tabs.map((tab) => (
                  <li key={tab.id}>
                    <button
                      onClick={() => setActive(tab.id)}
                      className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold flex items-center gap-3 transition-all duration-300 ${
                        active === tab.id
                          ? "bg-gradient-to-r from-[rgb(74,68,102)] via-[rgb(88,80,120)] to-[rgb(110,173,188)] text-white shadow-[0_4px_12px_rgba(74,68,102,0.18)]"
                          : "text-[rgb(74,68,102)]/60 hover:bg-white hover:text-[rgb(74,68,102)] hover:shadow-sm"
                      }`}
                    >
                      <span className="text-base">{tab.icon}</span>
                      {tab.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Content panel */}
          <div className="flex-1 rounded-3xl bg-white/60 border border-[rgb(74,68,102)]/8 shadow-[0_8px_32px_rgba(74,68,102,0.13)] backdrop-blur-sm p-8">
            {/* Panel header accent */}
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-[rgb(110,173,188)]" />
              <span className="text-xs font-bold tracking-[0.12em] uppercase text-[rgb(74,68,102)]/45">
                {tabs.find((t) => t.id === active)?.label}
              </span>
            </div>

            {panels[active]}
          </div>
        </div>
      </div>
    </div>
  );
};
