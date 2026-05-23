import { useForm, type SubmitHandler } from "react-hook-form"
import { Http } from "../../../../configs/api"
import type { User } from "../../../../helpers/types"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { useState } from "react"

export const RegisterForm = () => {

    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate()

    const {register, handleSubmit, formState:{errors}} = useForm<User>()

    
  const handleSignup: SubmitHandler<User> = (data) => {
    Http.post<User>("/auth/signup", data)
      .then((res) => {
        console.log(res.data);
        navigate("/");
      })
      .catch((err) => {
        if (axios.isAxiosError(err)) {
          const response = err.response?.data as { message: string };
          setError(response.message);
        }
      });
  };
    return(
        <>
         <form onSubmit={handleSubmit(handleSignup)} className="space-y-4">
            {/* First Name + Last Name */}
            <p className="text-red-500 text-xs h-4 transition-opacity">
              <span className={error ? "opacity-100" : "opacity-0"}>
                {error || "placeholder"}
              </span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-[rgb(74,68,102)]/60 uppercase tracking-[0.12em]">
                  First Name
                </label>
                <input
                  {...register("firstName", { required: "fill the firstname" })}
                  type="text"
                  placeholder="John"
                  className="w-full px-4 py-3.5 rounded-2xl border-2 border-[rgb(74,68,102)]/10 bg-white/60 backdrop-blur-sm text-[rgb(74,68,102)] text-sm placeholder-[rgb(74,68,102)]/30 shadow-sm focus:outline-none focus:border-[rgb(159,203,173)] focus:bg-white focus:shadow-[0_0_0_4px_rgba(159,203,173,0.18)] hover:border-[rgb(74,68,102)]/20 hover:shadow-md transition-all duration-300"
                />
                <p className="text-red-500 text-xs h-4 transition-opacity">
                  <span
                    className={errors.firstName ? "opacity-100" : "opacity-0"}
                  >
                    {errors.firstName?.message || "placeholder"}
                  </span>
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-[rgb(74,68,102)]/60 uppercase tracking-[0.12em]">
                  Last Name
                </label>
                <input
                  {...register("lastName", { required: "fill the lastname" })}
                  type="text"
                  placeholder="Doe"
                  className="w-full px-4 py-3.5 rounded-2xl border-2 border-[rgb(74,68,102)]/10 bg-white/60 backdrop-blur-sm text-[rgb(74,68,102)] text-sm placeholder-[rgb(74,68,102)]/30 shadow-sm focus:outline-none focus:border-[rgb(159,203,173)] focus:bg-white focus:shadow-[0_0_0_4px_rgba(159,203,173,0.18)] hover:border-[rgb(74,68,102)]/20 hover:shadow-md transition-all duration-300"
                />
                <p className="text-red-500 text-xs h-4 transition-opacity">
                  <span
                    className={errors.lastName ? "opacity-100" : "opacity-0"}
                  >
                    {errors.lastName?.message || "placeholder"}
                  </span>
                </p>
              </div>
            </div>

            {/* Username */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-[rgb(74,68,102)]/60 uppercase tracking-[0.12em]">
                Username
              </label>
              <input
                {...register("username", {
                  required: "fill the username",
                  minLength: { value: 8, message: "username is too short" },
                })}
                type="text"
                placeholder="johndoe123"
                className="w-full px-4 py-3.5 rounded-2xl border-2 border-[rgb(74,68,102)]/10 bg-white/60 backdrop-blur-sm text-[rgb(74,68,102)] text-sm placeholder-[rgb(74,68,102)]/30 shadow-sm focus:outline-none focus:border-[rgb(110,173,188)] focus:bg-white focus:shadow-[0_0_0_4px_rgba(110,173,188,0.15)] hover:border-[rgb(74,68,102)]/20 hover:shadow-md transition-all duration-300"
              />
              <p className="text-red-500 text-xs h-4 transition-opacity">
                <span className={errors.username ? "opacity-100" : "opacity-0"}>
                  {errors.username?.message || "placeholder"}
                </span>
              </p>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-[rgb(74,68,102)]/60 uppercase tracking-[0.12em]">
                Password
              </label>
              <input
                {...register("password", {
                  required: "fill the password",
                  minLength: { value: 6, message: "password too short" },
                })}
                type="password"
                placeholder="Min. 8 characters"
                className="w-full px-4 py-3.5 rounded-2xl border-2 border-[rgb(74,68,102)]/10 bg-white/60 backdrop-blur-sm text-[rgb(74,68,102)] text-sm placeholder-[rgb(74,68,102)]/30 shadow-sm focus:outline-none focus:border-[rgb(110,173,188)] focus:bg-white focus:shadow-[0_0_0_4px_rgba(110,173,188,0.15)] hover:border-[rgb(74,68,102)]/20 hover:shadow-md transition-all duration-300"
              />
              <p className="text-red-500 text-xs h-4 transition-opacity">
                <span className={errors.password ? "opacity-100" : "opacity-0"}>
                  {errors.password?.message || "placeholder"}
                </span>
              </p>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2.5 cursor-pointer group mt-1">
              <div className="mt-0.5 w-4 h-4 rounded-md border-2 border-[rgb(74,68,102)]/25 group-hover:border-[rgb(159,203,173)] transition-colors duration-200 shrink-0" />
              <span className="text-xs text-[rgb(74,68,102)]/55 leading-relaxed group-hover:text-[rgb(74,68,102)]/75 transition-colors">
                I agree to the{" "}
                <a
                  href="#"
                  className="font-semibold text-[rgb(110,173,188)] hover:text-[rgb(74,68,102)] transition-colors"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="#"
                  className="font-semibold text-[rgb(110,173,188)] hover:text-[rgb(74,68,102)] transition-colors"
                >
                  Privacy Policy
                </a>
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-4 mt-1 rounded-2xl bg-gradient-to-r from-[rgb(74,68,102)] via-[rgb(88,80,120)] to-[rgb(110,173,188)] text-white text-sm font-bold tracking-wide shadow-[0_4px_12px_rgba(74,68,102,0.18)] hover:shadow-[0_6px_18px_rgba(110,173,188,0.18)] hover:scale-[1.01] active:scale-[0.98] transition-all duration-300"
            >
              Create account
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 py-1">
              <div className="flex-1 h-px bg-[rgb(74,68,102)]/10" />
              <span className="text-[10px] font-semibold text-[rgb(74,68,102)]/35 uppercase tracking-widest">
                or
              </span>
              <div className="flex-1 h-px bg-[rgb(74,68,102)]/10" />
            </div>
          </form>
        </>
    )
}