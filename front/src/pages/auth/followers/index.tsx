import { Link } from "react-router-dom";
import { Image } from "../../../components/Image";
import { useAuth } from "../../../helpers/hooks/useAuth";

export const Followers = () => {
  const [user] = useAuth();

  return (
    <div className="p-6 md:p-8 space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <p className="text-[10px] font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.12em]">People</p>
        <p className="text-[rgb(74,68,102)] font-extrabold text-lg leading-tight">Followers</p>
        <span className="ml-auto text-xs font-bold text-[rgb(74,68,102)]/30">{user?.followers.length ?? 0}</span>
      </div>

      <div className="rounded-3xl bg-white/60 border border-[rgb(74,68,102)]/8 shadow-sm overflow-hidden">
        {user?.followers.length === 0 ? (
          <p className="text-xs text-[rgb(74,68,102)]/35 py-10 text-center">No followers yet</p>
        ) : (
          user?.followers.map((flw, i) => (
            <Link to={`/account/${i}`}
              key={flw.sender.id}
              className={`flex items-center gap-4 px-5 py-4 hover:bg-[rgb(74,68,102)]/4 transition-colors duration-200 cursor-pointer ${i !== 0 ? "border-t border-[rgb(74,68,102)]/6" : ""}`}
            >
              <Image
                avatar={flw.sender.avatar}
                firstName={flw.sender.firstName}
                lastName={flw.sender.lastName}
                className="w-10 h-10 shrink-0 bg-[rgb(110,173,188)]/20"
                initialsClassName="text-sm font-bold text-[rgb(74,68,102)]"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[rgb(74,68,102)] truncate">
                  {flw.sender.firstName} {flw.sender.lastName}
                </p>
                <p className="text-xs text-[rgb(74,68,102)]/40 truncate">@{flw.sender.username}</p>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
};
