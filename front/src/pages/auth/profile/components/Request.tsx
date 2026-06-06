import { useState } from "react"
import { RequestModal } from "./RequestModal"
import { useGet } from "../../../../helpers/hooks/useGet"
import type { FollowRequest } from "../../../../helpers/types"

export const Request = () =>{
    const [requestModal, setRequestModal] = useState(false)
    const {data, refetch} = useGet<{requests:FollowRequest[]}>('/follow/requests')


    return(
        <div className="relative inline-flex">
            <button onClick={()=>setRequestModal(true)} className="px-6 py-2 rounded-2xl border-2 border-[rgb(74,68,102)]/12 cursor-pointer bg-white/50 text-[rgb(74,68,102)] text-sm font-semibold hover:bg-white hover:border-[rgb(110,173,188)]/50 hover:shadow-md transition-all duration-300">
                Follow requests
            </button>
            {!!data?.requests?.length && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-[rgb(110,173,188)] text-white text-[10px] font-bold">
                    {data.requests.length}
                </span>
            )}
            {
                requestModal && <RequestModal setRequestModal={setRequestModal} onUpdate={refetch}/>
            }
        </div>
        
    )
}