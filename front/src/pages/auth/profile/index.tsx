import { Link, useOutletContext } from "react-router-dom";
import type { Context, Post } from "../../../helpers/types";
import { ProfileHeader } from "./components/ProfileHeader";
import { SectionLabel } from "./components/SectionLabel";
import { AddPost } from "../posts/AddPost";
import { BASE, Http } from "../../../configs/api";
import { Search } from "./components/Search";
import { PostLikes } from "./components/PostLikes";

export const Profile = () => {
  const { user, setUser } = useOutletContext<Context>();

  const handleDelete = (id: number) => {
  Http.delete(`/posts/${id}`).then(() => {
    setUser({
      ...user,
      posts: user.posts.filter((post: Post) => post.id !== id),
    });
  });
};

  return (
    user && (
      <div className="p-6 md:p-8 space-y-6">
        <ProfileHeader user={user} />

        {/* ── Posts + Sidebar ── */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Posts grid */}
          <div className="w-fit shrink-0 rounded-3xl bg-white/60 border border-[rgb(74,68,102)]/8 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between">
              <SectionLabel color="bg-[rgb(110,173,188)]" title="Posts" />
              <div className="flex items-center gap-3">
                <Link to={'posts'} className="text-xs font-semibold text-[rgb(74,68,102)]/50 hover:text-[rgb(110,173,188)] transition-colors duration-200">
                  Show more
                </Link>
                <AddPost />
              </div>
            </div>

            {user.posts.length === 0 ? (
              <p className="text-xs text-[rgb(74,68,102)]/35 py-4 text-center">
                No posts yet
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {user.posts.slice(0, 3).map((post: Post) => (

                  <div
                    key={post.id}
                    className="group relative rounded-2xl overflow-hidden w-40 h-40 bg-[rgb(74,68,102)]/5"
                  >
                    <img
                      src={`${BASE}/${post.postImage}`}
                      alt="post"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <button onClick={()=>handleDelete(post.id)} className="absolute cursor-pointer top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-7 h-7 flex items-center justify-center rounded-lg bg-black/40 hover:bg-red-500/80 text-white">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                    {post.description && (
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgb(74,68,102)]/70 to-transparent px-3 py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-white text-xs font-medium line-clamp-2">
                          {post.description}
                        </p>
                       <PostLikes id={post.id} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Search Section */}
          <div className="lg:w-72 shrink-0">
            <Search />
          </div>


        </div>
      </div>
    )
  );
};
