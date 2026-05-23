import { Link } from "react-router-dom"
import { LoginForm } from "./LoginForm"

export const LoginCard = () => {
    return(
        <>
        {/* Card */}
      <div className="relative z-10 w-full max-w-4xl mx-4 md:mx-8 rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.4)] flex flex-col md:flex-row">
        {/* ── Left panel ── */}
        <div className="hidden md:flex md:w-[45%] bg-gradient-to-br from-[rgb(110,173,188)] via-[rgb(74,68,102)] to-[rgb(74,68,102)] p-12 flex-col justify-between relative overflow-hidden">
          {/* Decorative rings */}
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full border-2 border-white" />
            <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full border border-white" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-white" />
          </div>

          {/* Dot grid overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgb(241,247,212) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Logo mark */}
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center mb-10 shadow-lg">
              <div className="w-5 h-5 rounded-full bg-[rgb(241,247,212)]" />
            </div>

            <h1 className="text-4xl font-extrabold text-white leading-tight mb-4 tracking-tight">
              Welcome <br /> back.
            </h1>
            <p className="text-white/60 text-base leading-relaxed max-w-xs">
              Connect with your world. Share moments, build communities, and
              stay in touch — always.
            </p>
          </div>

          {/* Social proof */}
          <div className="relative z-10 space-y-4">
            {/* Floating stat card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-md">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-1">
                Active today
              </p>
              <p className="text-white font-bold text-2xl">24,831</p>
              <div className="mt-2 h-1 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[rgb(159,203,173)] to-[rgb(110,173,188)]" />
              </div>
            </div>

            {/* Avatars */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[
                  "bg-[rgb(241,247,212)]/80",
                  "bg-[rgb(159,203,173)]/80",
                  "bg-[rgb(110,173,188)]/80",
                ].map((color, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full ${color} border-2 border-white/30 shadow-sm`}
                  />
                ))}
              </div>
              <p className="text-white/50 text-sm">
                Thousands of users active now
              </p>
            </div>
          </div>
        </div>

        {/* ── Right panel (form) ── */}
        <div className="w-full md:w-[55%] bg-[rgb(241,247,212)] bg-opacity-[0.97] backdrop-blur-2xl p-8 sm:p-12 flex flex-col justify-center">
          {/* Mobile logo */}
          <div className="md:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-[rgb(74,68,102)] flex items-center justify-center shadow">
              <div className="w-3.5 h-3.5 rounded-full bg-[rgb(241,247,212)]" />
            </div>
            <span className="font-bold text-[rgb(74,68,102)] text-sm tracking-wide">
              SocialNet
            </span>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-[rgb(74,68,102)] tracking-tight mb-1">
              Sign in
            </h2>
           
          </div>

          <LoginForm />

          {/* Sign up link */}
          <p className="text-center text-xs text-[rgb(74,68,102)]/45 mt-8">
            Don't have an account?{" "}
            <Link
              to={"/signup"}
              className="font-bold text-[rgb(74,68,102)]/70 hover:text-[rgb(110,173,188)] transition-colors duration-200"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
        </>
    )
}