import { useOutletContext } from "react-router-dom";
import type { Context } from "../../../../helpers/types";
import { Http } from "../../../../configs/api";

export const Privacy = () => {
  const { user, setUser } = useOutletContext<Context>();

  const handlePrivacy = () => {
    Http.patch<{ isAccountPrivate: boolean }>("/account/privacy").then((res) =>
      setUser({ ...user, isAccountPrivate: res.data.isAccountPrivate })
    );
  };

  const isPrivate = user.isAccountPrivate;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border-2 border-[rgb(74,68,102)]/10 bg-white/60 backdrop-blur-sm p-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 transition-all duration-300 ${
              isPrivate
                ? "bg-[rgb(74,68,102)]/10 text-[rgb(74,68,102)]"
                : "bg-[rgb(110,173,188)]/15 text-[rgb(110,173,188)]"
            }`}
          >
            {isPrivate ? "🔒" : "🌐"}
          </div>
          <div>
            <p className="text-sm font-bold text-[rgb(74,68,102)]">
              {isPrivate ? "Private account" : "Public account"}
            </p>
            <p className="text-xs text-[rgb(74,68,102)]/45 mt-0.5">
              {isPrivate
                ? "Only approved followers can see your posts"
                : "Anyone can see your posts and profile"}
            </p>
          </div>
        </div>

       
      </div>

      <button
        onClick={handlePrivacy}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-[rgb(74,68,102)] via-[rgb(88,80,120)] to-[rgb(110,173,188)] text-white text-sm font-bold tracking-wide shadow-[0_4px_12px_rgba(74,68,102,0.18)] hover:shadow-[0_6px_18px_rgba(110,173,188,0.18)] hover:scale-[1.01] active:scale-[0.98] transition-all duration-300"
      >
        {isPrivate ? "Make account public" : "Make account private"}
      </button>
    </div>
  );
};
