import { useForm, type SubmitHandler } from "react-hook-form";
import { Http } from "../../../../configs/api";
import { useState } from "react";
type PasswordForm = { currentPassword: string; newPassword: string };

export const Password = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PasswordForm>();

  const [success, setSuccess] = useState<string | null>("");
  const [error, setError] = useState<string | null>("");

  const handlePassword: SubmitHandler<PasswordForm> = (data) => {
    setError(null)
    setSuccess(null)
    
    Http.patch("/account/settings/password", data)
      .then((res) => {
        console.log(res);
        reset();
        setSuccess("successfully set new password");
      })
      .catch(() => setError("something went wrong"));
  };

  return (
    <form onSubmit={handleSubmit(handlePassword)} className="space-y-5">
      <div className="space-y-1.5">
        <label className="text-[10px] font-bold text-[rgb(74,68,102)]/60 uppercase tracking-[0.12em]">
          Old password
        </label>
        <input
          type="password"
          placeholder="Enter your current password"
          {...register("currentPassword", {
            required: "Current password is required",
          })}
          className="w-full px-4 py-3.5 rounded-2xl border-2 border-[rgb(74,68,102)]/10 bg-white/60 backdrop-blur-sm text-[rgb(74,68,102)] text-sm placeholder-[rgb(74,68,102)]/30 shadow-sm focus:outline-none focus:border-[rgb(110,173,188)] focus:bg-white focus:shadow-[0_0_0_4px_rgba(110,173,188,0.15)] hover:border-[rgb(74,68,102)]/20 hover:shadow-md transition-all duration-300"
        />
        <p className="text-red-500 text-xs h-4 transition-opacity">
          <span
            className={errors.currentPassword ? "opacity-100" : "opacity-0"}
          >
            {errors.currentPassword?.message || "placeholder"}
          </span>
        </p>
      </div>

      <div className="space-y-1.5">
        <label className="text-[10px] font-bold text-[rgb(74,68,102)]/60 uppercase tracking-[0.12em]">
          New password
        </label>
        <input
          type="password"
          placeholder="Enter your new password"
          {...register("newPassword", { required: "New password is required" })}
          className="w-full px-4 py-3.5 rounded-2xl border-2 border-[rgb(74,68,102)]/10 bg-white/60 backdrop-blur-sm text-[rgb(74,68,102)] text-sm placeholder-[rgb(74,68,102)]/30 shadow-sm focus:outline-none focus:border-[rgb(110,173,188)] focus:bg-white focus:shadow-[0_0_0_4px_rgba(110,173,188,0.15)] hover:border-[rgb(74,68,102)]/20 hover:shadow-md transition-all duration-300"
        />
        <p className="text-red-500 text-xs h-4 transition-opacity">
          <span className={errors.newPassword ? "opacity-100" : "opacity-0"}>
            {errors.newPassword?.message || "placeholder"}
          </span>
        </p>
      </div>

      <button
        type="submit"
        className="w-full py-4 mt-1 rounded-2xl bg-gradient-to-r from-[rgb(74,68,102)] via-[rgb(88,80,120)] to-[rgb(110,173,188)] text-white text-sm font-bold tracking-wide shadow-[0_4px_12px_rgba(74,68,102,0.18)] hover:shadow-[0_6px_18px_rgba(110,173,188,0.18)] hover:scale-[1.01] active:scale-[0.98] transition-all duration-300"
      >
        Change password
      </button>
      {success && (
        <p className="text-[rgb(110,173,188)] text-xs font-semibold tracking-wide bg-[rgb(110,173,188)]/10 border border-[rgb(110,173,188)]/20 px-3 py-2 rounded-xl">
          {success}
        </p>
      )}
      {error && (
        <p className="text-[rgb(74,68,102)] text-xs font-semibold tracking-wide bg-[rgb(74,68,102)]/10 border border-[rgb(74,68,102)]/20 px-3 py-2 rounded-xl">
          {error}
        </p>
      )}
    </form>
  );
};
