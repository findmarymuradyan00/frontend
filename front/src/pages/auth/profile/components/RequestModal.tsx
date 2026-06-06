import React, { useState } from "react"
import { useGet } from "../../../../helpers/hooks/useGet"
import type { RequestAccount } from "../../../../helpers/types"
import { Image } from "../../../../components/Image"
import ReactModal from "react-modal"
import { Http } from "../../../../configs/api"

type Response = {
    id: number
    sender: RequestAccount
}
type Props={
    setRequestModal:(v:boolean) =>void
    onUpdate: () => void
}
export const RequestModal:React.FC<Props> = ({setRequestModal, onUpdate}) => {

    const [accepted, setAccepted] = useState<number[]>([])
    const [decline, setDecline] = useState<number[]>([])

    const { data } = useGet<{ requests: Response[] }>('/follow/requests')

    const handleAccept = (id: number) => {
        Http.patch(`/follow/requests/accept/${id}`)
            .then(() => { setAccepted(prev => [...prev, id]); onUpdate() })
    }
    const handleDecline = (id: number) => {
        Http.patch(`/follow/requests/decline/${id}`)
            .then(() => { setDecline(prev => [...prev, id]); onUpdate() })
    }

    return (
        <ReactModal
            isOpen={true}
            ariaHideApp={false}
            overlayClassName="fixed inset-0 bg-[rgb(74,68,102)]/40 backdrop-blur-sm flex items-center justify-center z-50"
            className="outline-none w-full max-w-md mx-4"
        >
            <div className="rounded-3xl bg-[rgb(241,247,212)] shadow-[0_8px_40px_rgba(74,68,102,0.22)] p-6 flex flex-col gap-4 max-h-[80vh] overflow-hidden">

                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.12em]">Incoming</p>
                        <p className="text-[rgb(74,68,102)] font-extrabold text-lg leading-tight">Follow Requests</p>
                    </div>
                    <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/60 text-[rgb(74,68,102)]/50 hover:bg-white hover:text-[rgb(74,68,102)] transition-all duration-200">
                        <svg onClick={()=>setRequestModal(false)} className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="overflow-y-auto space-y-2 pr-1">
                    {data?.requests.map(d =>
                        <div key={d.id} className="flex items-center gap-3 p-3 rounded-2xl bg-white/60 border border-[rgb(74,68,102)]/8">
                            <Image
                                avatar={d.sender.avatar}
                                firstName={d.sender.username}
                                lastName=""
                                className="w-10 h-10 shrink-0 bg-white/20"
                                initialsClassName="text-sm font-bold text-[rgb(74,68,102)]"
                            />
                            <p className="flex-1 text-sm font-semibold text-[rgb(74,68,102)]">@{d.sender.username}</p>
                            <div className="flex gap-2">
                                {accepted.includes(d.id) ? (
                                    <span className="px-4 py-1.5 rounded-xl bg-[rgb(159,203,173)]/30 text-[rgb(74,68,102)] text-xs font-bold">Accepted</span>
                                ) : decline.includes(d.id) ? (
                                    <span className="px-4 py-1.5 rounded-xl bg-[rgb(74,68,102)]/10 text-[rgb(74,68,102)]/40 text-xs font-bold">Declined</span>
                                ) : (
                                    <>
                                        <button onClick={() => handleAccept(d.id)} className="px-4 py-1.5 cursor-pointer rounded-xl bg-gradient-to-r from-[rgb(74,68,102)] to-[rgb(110,173,188)] text-white text-xs font-bold shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
                                            Accept
                                        </button>
                                        <button onClick={() => handleDecline(d.id)} className="px-4 py-1.5 cursor-pointer rounded-xl border border-[rgb(74,68,102)]/15 bg-white/50 text-[rgb(74,68,102)] text-xs font-semibold hover:bg-white hover:border-[rgb(74,68,102)]/30 transition-all duration-200">
                                            Decline
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ReactModal>
    )
}
