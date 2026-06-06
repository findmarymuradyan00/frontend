import { useParams } from "react-router-dom"
import { useGet } from "../../../helpers/hooks/useGet"
import type { Account } from "../../../helpers/types"
import { Image } from "../../../components/Image"
import { BASE, Http } from "../../../configs/api"
import { PostLikes } from "../profile/components/PostLikes"

type Response = {
    followsMe: boolean
    requestSent: boolean
    followStatus: boolean
    user: Account
}

export const UserAccount = () => {
    const { username } = useParams()
    const { loading, data, error, refetch } = useGet<Response>(`/account/${username}`)

    if (loading) {
        return <p>loading</p>
    }
    if (error) {
        return <p>{error}</p>
    }

    const handleRequest = (e: React.MouseEvent<HTMLButtonElement>) =>{
        e.preventDefault()
        Http.post(`/follow/${data?.user.id}`)
        .then(()=>refetch())

    
    }
    return data && (
        <div className="p-6 md:p-8 space-y-6">
            <div className="rounded-3xl overflow-hidden shadow-[0_8px_32px_rgba(74,68,102,0.13)] flex flex-col md:flex-row">
                {/* Left – avatar panel */}
                <div className="md:w-[38%] bg-gradient-to-br from-[rgb(110,173,188)] via-[rgb(74,68,102)] to-[rgb(74,68,102)] p-10 flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 pointer-events-none opacity-10">
                        <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full border-2 border-white" />
                        <div className="absolute -bottom-10 -left-10 w-56 h-56 rounded-full border border-white" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-white" />
                    </div>
                    <div
                        className="absolute inset-0 pointer-events-none opacity-[0.07]"
                        style={{
                            backgroundImage: "radial-gradient(circle, rgb(241,247,212) 1px, transparent 1px)",
                            backgroundSize: "24px 24px",
                        }}
                    />

                    <div className="relative z-10 flex flex-col items-center gap-4">
                        <Image
                            avatar={data.user.avatar}
                            firstName={data.user.firstName}
                            lastName={data.user.lastName}
                            className="w-28 h-28 border-4 border-white/30 shadow-xl bg-white/20"
                            initialsClassName="text-2xl font-bold text-white"
                        />

                        <div className="text-center">
                            <p className="text-white font-extrabold text-xl tracking-tight">
                                {data.user.firstName} {data.user.lastName}
                            </p>
                            <p className="text-white/55 text-sm mt-1">@{data.user.username}</p>
                        </div>

                        {data.user.isAccountPrivate && (
                            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl px-3 py-1.5">
                                <span className="text-white/70 text-xs font-semibold tracking-wide">
                                    Private account
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right – details panel */}
                <div className="flex-1 bg-[rgb(241,247,212)] p-8 flex flex-col justify-between gap-6">
                    <div>
                        <p className="text-[10px] font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.12em] mb-2">
                            About
                        </p>
                        <p className="text-[rgb(74,68,102)]/60 text-sm leading-relaxed">
                            {data.user.bio || "No bio yet"}
                        </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        {[
                            { label: "Followers", value: data.user.followers.length },
                            { label: "Following", value: data.user.followings.length },
                            { label: "Posts", value: data.user.posts.length },
                        ].map(({ label, value }) => (
                            <div
                                key={label}
                                className="bg-white/60 rounded-2xl px-4 py-4 text-center border border-[rgb(74,68,102)]/8 shadow-sm"
                            >
                                <p className="text-2xl font-extrabold text-[rgb(74,68,102)] leading-none">
                                    {value}
                                </p>
                                <p className="text-[10px] font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.1em] mt-1">
                                    {label}
                                </p>
                            </div>
                        ))}
                    </div>

                    <button onClick={handleRequest} className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[rgb(74,68,102)] via-[rgb(88,80,120)] to-[rgb(110,173,188)] text-white text-sm font-bold tracking-wide shadow-[0_4px_12px_rgba(74,68,102,0.18)] hover:shadow-[0_6px_18px_rgba(110,173,188,0.18)] hover:scale-[1.01] active:scale-[0.98] transition-all duration-300">
                        {
                            data.requestSent ?
                            "cancel request" :
                            data.followStatus ?
                            "unfollow":
                            data.followsMe?
                            "follow back":"follow"
                        }
                    </button>

                </div>
            </div>

            {(!data.user.isAccountPrivate || data.followStatus) ? (
                <div className="rounded-3xl bg-white/60 border border-[rgb(74,68,102)]/8 shadow-sm p-5 space-y-4">
                    <p className="text-[10px] font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.12em]">Posts</p>
                    {data.user.posts.length === 0 ? (
                        <p className="text-xs text-[rgb(74,68,102)]/35 py-4 text-center">No posts yet</p>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {data.user.posts.map(post => (
                                <div key={post.id} className="group relative rounded-2xl overflow-hidden aspect-square bg-[rgb(74,68,102)]/5">
                                    <img
                                        src={`${BASE}/${post.postImage}`}
                                        alt="post"
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    {post.description && (
                                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgb(74,68,102)]/70 to-transparent px-3 py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                            <PostLikes id={post.id}/>
                                            <p className="text-white text-xs font-medium line-clamp-2">{post.description}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div className="rounded-3xl bg-white/60 border border-[rgb(74,68,102)]/8 shadow-sm p-10 flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[rgb(74,68,102)]/8 flex items-center justify-center">
                        <svg className="w-5 h-5 text-[rgb(74,68,102)]/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <p className="text-sm font-semibold text-[rgb(74,68,102)]/50">This account is private</p>
                    <p className="text-xs text-[rgb(74,68,102)]/35">Follow to see their posts</p>
                </div>
            )}
        </div>
    )
}
