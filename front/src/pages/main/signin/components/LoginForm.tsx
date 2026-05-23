import { useState } from "react"
import { useForm, type SubmitHandler } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import type { LoginUser } from "../../../../helpers/types"
import { Http } from "../../../../configs/api"
import axios from "axios"

export const LoginForm = () => {


const {register, handleSubmit, formState:{errors}} = useForm<LoginUser>()
  const [error, setError] = useState<string | null>(null)

  const navigate = useNavigate()


  const handleSignin:SubmitHandler<LoginUser> = (data) =>{
    Http
    .post<{token:string}>('/auth/signin', data)
    .then(response=> {
      console.log(response.data)
      localStorage.setItem("auth_token", response.data.token)
      navigate('/profile')
  })
    .catch( err=> {
      if(axios.isAxiosError(err)){
        const response = err.response?.data as {message:string}
        setError(response.message)
      }
    })
    
  }
    return(
        <>
        <form onSubmit={ handleSubmit(handleSignin)} className="space-y-5">
            {/* Username */}
             <p className="text-red-500 text-xs h-4 transition-opacity">
                <span className={error ? "opacity-100" : "opacity-0"}>
                  {error || "placeholder"}
                </span>
              </p>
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
                placeholder="Enter your username"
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
                placeholder="Enter your password"
                className="w-full px-4 py-3.5 rounded-2xl border-2 border-[rgb(74,68,102)]/10 bg-white/60 backdrop-blur-sm text-[rgb(74,68,102)] text-sm placeholder-[rgb(74,68,102)]/30 shadow-sm focus:outline-none focus:border-[rgb(110,173,188)] focus:bg-white focus:shadow-[0_0_0_4px_rgba(110,173,188,0.15)] hover:border-[rgb(74,68,102)]/20 hover:shadow-md transition-all duration-300"
              />
              <p className="text-red-500 text-xs h-4 transition-opacity">
                <span className={errors.password ? "opacity-100" : "opacity-0"}>
                  {errors.password?.message || "placeholder"}
                </span>
              </p>
            </div>

            {/* Remember / Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="w-4 h-4 rounded-md border-2 border-[rgb(74,68,102)]/25 group-hover:border-[rgb(110,173,188)] transition-colors duration-200" />
                <span className="text-xs text-[rgb(74,68,102)]/55 group-hover:text-[rgb(74,68,102)]/80 transition-colors">
                  Remember me
                </span>
              </label>
              <a
                href="#"
                className="text-xs font-semibold text-[rgb(110,173,188)] hover:text-[rgb(74,68,102)] transition-colors duration-200"
              >
                Forgot password?
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-4 mt-1 rounded-2xl bg-gradient-to-r from-[rgb(74,68,102)] via-[rgb(88,80,120)] to-[rgb(110,173,188)] text-white text-sm font-bold tracking-wide shadow-[0_4px_12px_rgba(74,68,102,0.18)] hover:shadow-[0_6px_18px_rgba(110,173,188,0.18)] hover:scale-[1.01] active:scale-[0.98] transition-all duration-300"
            >
              Log in
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 py-1">
              <div className="flex-1 h-px bg-[rgb(74,68,102)]/10" />
              <span className="text-[10px] font-semibold text-[rgb(74,68,102)]/35 uppercase tracking-widest">
                or
              </span>
              <div className="flex-1 h-px bg-[rgb(74,68,102)]/10" />
            </div>

            {/* OAuth buttons */}
            <div className="grid grid-cols-2 gap-3">
              {["Google", "GitHub"].map((provider) => (
                <button
                  key={provider}
                  type="button"
                  className="py-3 rounded-2xl border-2 border-[rgb(74,68,102)]/10 bg-white/50 text-[rgb(74,68,102)] text-xs font-semibold tracking-wide hover:bg-white hover:border-[rgb(110,173,188)]/50 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  {provider}
                </button>
              ))}
            </div>
          </form>
        </>
    )
}