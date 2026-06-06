import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { PostModal } from "./PostModal";
import { Http } from "../../../configs/api";

export const AddPost = () => {
  const { user, setUser } = useOutletContext<any>();

  const [addPost, setAddPost] = useState(false);

  const handleSave = (title: string, desc: string, img: File | null) => {
    if (!img || !title || !desc) return;

    const form = new FormData();
    form.append("image", img);
    form.append("title", title);
    form.append("description", desc);

    Http.post("/posts", form)
      .then((response) => setUser({ ...user, posts: [response.data.postInfo, ...user.posts] }))
      .catch((err) => console.log(err))
      .finally(() => setAddPost(false));

    setAddPost(false);
  };

  return (
    <div>
      <button
        onClick={() => setAddPost(true)}
        className="flex cursor-pointer items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[rgb(74,68,102)] via-[rgb(88,80,120)] to-[rgb(110,173,188)] text-white text-sm font-bold tracking-wide shadow-[0_4px_12px_rgba(74,68,102,0.22)] hover:shadow-[0_6px_20px_rgba(110,173,188,0.30)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4v16m8-8H4"
          />
        </svg>
        Add Post
      </button>

      {addPost && (
        <PostModal onCancel={() => setAddPost(false)} onSave={handleSave} />
      )}
    </div>
  );
};
