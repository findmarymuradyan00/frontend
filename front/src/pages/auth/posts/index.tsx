import { useOutletContext } from "react-router-dom"
import { BASE, Http } from "../../../configs/api"
import type { Context, Post } from "../../../helpers/types"
import { PostLikes } from "../profile/components/PostLikes"

export const Posts = () => {
    const { user: data, setUser } = useOutletContext<Context>()

    const handleDelete = (id: number) => {
      Http.delete(`/posts/${id}`).then(() => {
        setUser({
          ...data,
          posts: data.posts.filter((post: Post) => post.id !== id),
        });
      });
    };
    return (
        <div className="p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-2">
                <p className="text-[10px] font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.12em]">My</p>
                <p className="text-[rgb(74,68,102)] font-extrabold text-lg leading-tight">Posts</p>
                <span className="ml-auto text-xs font-bold text-[rgb(74,68,102)]/30">{data?.posts?.length ?? 0}</span>
            </div>

            {data?.posts?.length === 0 ? (
                <p className="text-xs text-[rgb(74,68,102)]/35 py-10 text-center">No posts yet</p>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {data?.posts?.map(post => (
                        <div key={post.id} className="group relative rounded-2xl overflow-hidden bg-white/60 border border-[rgb(74,68,102)]/8 shadow-sm">
                            <button onClick={() => handleDelete(post.id)} className="absolute cursor-pointer top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-7 h-7 flex items-center justify-center rounded-lg bg-black/40 hover:bg-red-500/80 text-white">
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                            <div className="aspect-square overflow-hidden">
                                <img
                                    src={`${BASE}/${post.postImage}`}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-3 space-y-1">
                                <p className="text-[rgb(74,68,102)] text-sm font-semibold truncate">{post.title}</p>
                                {post.description && (
                                    <div>
                                        <p className="text-[rgb(74,68,102)]/50 text-xs line-clamp-2">{post.description}</p>
                                        <PostLikes id={post.id} />

                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
