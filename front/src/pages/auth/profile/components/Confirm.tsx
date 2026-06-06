import React from "react"
import ReactModal from "react-modal"

type Props = {

  onConfirm: () => void
  onCancel: () => void
}

export const Confirm:React.FC<Props> = ({ onConfirm, onCancel }) => {
  return (
    <ReactModal
        isOpen={true}
        onRequestClose={onCancel}
        overlayClassName="fixed inset-0 bg-[rgb(74,68,102)]/40 backdrop-blur-sm flex items-center justify-center z-50"
        className="outline-none w-full max-w-sm mx-4"
    >
      <div className="rounded-3xl bg-[rgb(241,247,212)] shadow-[0_8px_32px_rgba(74,68,102,0.18)] p-8 flex flex-col gap-6">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[rgb(74,68,102)] to-[rgb(110,173,188)] flex items-center justify-center shadow-[0_4px_12px_rgba(74,68,102,0.18)]">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
          </div>
        </div>

        {/* Message */}
        <div className="text-center space-y-1">
          <p className="text-[10px] font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.12em]">
            Are you sure you want to proceed
          </p>
          <p className="text-[rgb(74,68,102)] font-semibold text-sm leading-relaxed">
         
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onConfirm}
            className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-[rgb(74,68,102)] via-[rgb(88,80,120)] to-[rgb(110,173,188)] text-white text-sm font-bold tracking-wide shadow-[0_4px_12px_rgba(74,68,102,0.18)] hover:shadow-[0_6px_18px_rgba(110,173,188,0.18)] hover:scale-[1.01] active:scale-[0.98] transition-all duration-300"
          >
            Yes
          </button>
          <button
            onClick={onCancel}
            className="flex-1 py-3.5 rounded-2xl border-2 border-[rgb(74,68,102)]/12 bg-white/50 text-[rgb(74,68,102)] text-sm font-semibold hover:bg-white hover:border-[rgb(110,173,188)]/50 hover:shadow-md transition-all duration-300"
          >
            No
          </button>
        </div>
      </div>
    </ReactModal>
  )
}