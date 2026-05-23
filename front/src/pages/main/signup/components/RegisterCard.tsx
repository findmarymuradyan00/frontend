import { Link } from "react-router-dom"
import { RegisterForm } from "./RegisterForm"

export const RegisterCard = () => {


    return(
        <>
        {/* Card */}
      <div className="relative z-10 w-full max-w-4xl mx-4 md:mx-8 rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.4)] flex flex-col md:flex-row">
        {/* ── Left panel ── */}
        <div className="hidden md:flex md:w-[42%] bg-gradient-to-br from-[rgb(159,203,173)] via-[rgb(74,68,102)] to-[rgb(74,68,102)] p-12 flex-col justify-between relative overflow-hidden">
          {/* Decorative rings */}
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <div className="absolute -top-16 -left-16 w-72 h-72 rounded-full border-2 border-white" />
            <div className="absolute bottom-0 -right-24 w-80 h-80 rounded-full border border-white" />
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

          {/* Logo mark + copy */}
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center mb-10 shadow-lg">
              <div className="w-5 h-5 rounded-full bg-[rgb(241,247,212)]" />
            </div>

            <h1 className="text-4xl font-extrabold text-white leading-tight mb-4 tracking-tight">
              Start your <br /> journey.
            </h1>
            <p className="text-white/60 text-base leading-relaxed max-w-xs">
              Create your account in seconds. Join a community that grows with
              you.
            </p>
          </div>

          {/* Feature list */}
          <div className="relative z-10 space-y-3">
            {[
              { label: "Private & secure", sub: "Your data stays yours" },
              { label: "Real connections", sub: "People, not algorithms" },
              { label: "Always free", sub: "No hidden fees" },
            ].map(({ label, sub }) => (
              <div
                key={label}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/10 shadow-sm"
              >
                <div className="w-2 h-2 rounded-full bg-[rgb(159,203,173)] shrink-0" />
                <div>
                  <p className="text-white text-sm font-semibold leading-none">
                    {label}
                  </p>
                  <p className="text-white/45 text-xs mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right panel (form) ── */}
        <div className="w-full md:w-[58%] bg-[rgb(241,247,212)] bg-opacity-[0.97] backdrop-blur-2xl p-8 sm:p-12 flex flex-col justify-center">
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
          <div className="mb-7">
            <h2 className="text-3xl font-extrabold text-[rgb(74,68,102)] tracking-tight mb-1">
              Create account
            </h2>
            <p className="text-[rgb(74,68,102)]/50 text-sm">
              Fill in the details below to get started.
            </p>
          </div>

         <RegisterForm />

          {/* Sign in link */}
          <p className="text-center text-xs text-[rgb(74,68,102)]/45 mt-7">
            Already have an account?{" "}
            <Link
              to={"/"}
              className="font-bold text-[rgb(74,68,102)]/70 hover:text-[rgb(110,173,188)] transition-colors duration-200"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
        </>
    )
}