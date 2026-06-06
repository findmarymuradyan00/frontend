import type React from "react";
import { useGet } from "../../../../helpers/hooks/useGet";
import { Http } from "../../../../configs/api";
import { useState, useEffect } from "react";
import { useAuth } from "../../../../helpers/hooks/useAuth";

type Reaction = {
  id: number;
  postId: number;
  userId: number;
};
type Props = {
  id: number;
};
type Response = {
  reactions: Reaction[];
};
export const PostLikes: React.FC<Props> = ({ id }) => {
  const { data, refetch } = useGet<Response>(`/posts/${id}/likes`);
  const [user] = useAuth();
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (data && user) {
      setIsLiked(data.reactions.some((r) => r.userId === user.id));
    }
  }, [data, user]);

  const handleLike = () => {
    Http.post<{ reactionStatus: boolean }>(`posts/${id}/likes`)
      .then((resposne) =>
        resposne.data.reactionStatus ? setIsLiked(true) : setIsLiked(false),
      )
      .finally(() => refetch());
  };

  return (
    <div className="flex items-center gap-1.5">
      <svg
        onClick={handleLike}
        className={`w-4 h-4 cursor-pointer transition-colors duration-200 ${isLiked ? "text-red-500 fill-red-500" : "text-[rgb(254, 254, 254)]/40 fill-none"}`}
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
      <span
        className={`text-xs font-semibold transition-colors duration-200 ${isLiked ? "text-red-500" : "text-[rgb(254,254,254)]/60"}`}
      >
        {data?.reactions.length ?? 0}
      </span>
    </div>
  );
};
