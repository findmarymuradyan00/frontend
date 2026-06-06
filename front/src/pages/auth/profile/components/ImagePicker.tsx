import { useOutletContext } from "react-router-dom"
import { Image } from "../../../../components/Image"
import type { Context } from "../../../../helpers/types"
import { Confirm } from "./Confirm"
import { useRef, useState } from "react"
import { Http } from "../../../../configs/api"

export const ImagePicker =  () =>{
    const { user, setUser } = useOutletContext<Context>()
    const [confirmDialog, setConfirm] = useState(false)
    const selectedPic= useRef<HTMLInputElement | null>(null)

    const handleUpload = ()=>{
        if(!selectedPic.current) return
        const file = selectedPic.current.files?.[0]
        if(!file) return

        const form = new FormData()
        form.append("profile-pic", file)
        Http
            .patch('/account/avatar', form)
            .then((response) => setUser({ ...user, avatar: response.data.picture }))
            .catch(err => console.log(err))
            .finally(() => {
                setConfirm(false)
                if(selectedPic.current) selectedPic.current.value = ""
            })
    }
    return(
        <div>
             <Image
              avatar={user.avatar}
              firstName={user.firstName}
              lastName={user.lastName}
              onClick={()=>selectedPic.current?.click()}
              className="w-28 h-28 border-4 border-white/30 shadow-2xl bg-white/20 backdrop-blur-sm"
              initialsClassName="text-4xl font-extrabold text-white tracking-tight"
            />
            <input className="hidden" ref={selectedPic} onChange={()=>setConfirm(true)} type="file" />

            {confirmDialog &&
             <Confirm 
                onCancel={()=>setConfirm(false)} 
                onConfirm={handleUpload}
                />}
        </div>
    )
}