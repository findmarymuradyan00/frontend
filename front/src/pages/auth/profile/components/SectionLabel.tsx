import React from "react"

type Props = {color:string, title:string}


export const SectionLabel:React.FC<Props> = ({color, title}) =>{


  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${color}`} />
      <p className="text-[10px] font-bold text-[rgb(74,68,102)]/45 uppercase tracking-[0.12em]">
        {title}
      </p>
    </div>
  )
}
