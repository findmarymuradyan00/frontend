import React, { useRef, useState } from "react";
import ReactModal from "react-modal";

type Props = {
  onSave: (title: string, desc: string, img: File | null) => void;
  onCancel: () => void;
};

export const PostModal: React.FC<Props> = ({ onSave, onCancel }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [img, setImg] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setImg(file);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <ReactModal
      isOpen={true}
      onRequestClose={onCancel}
      overlayClassName="fixed inset-0 bg-[rgb(74,68,102)]/40 backdrop-blur-sm flex items-center justify-center z-50"
      className="outline-none w-full max-w-md mx-4"
    >
      <div className="rounded-3xl bg-[rgb(241,247,212)] shadow-[0_8px_40px_rgba(74,68,102,0.22)] p-8 flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.12em]">
              New Post
            </p>
            <p className="text-[rgb(74,68,102)] font-extrabold text-lg leading-tight">
              Share a moment
            </p>
          </div>
          <button
            onClick={onCancel}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/60 text-[rgb(74,68,102)]/50 hover:bg-white hover:text-[rgb(74,68,102)] transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Image upload */}
        <div
          onClick={() => fileRef.current?.click()}
          className="relative cursor-pointer rounded-2xl overflow-hidden border-2 border-dashed border-[rgb(74,68,102)]/20 hover:border-[rgb(110,173,188)]/60 transition-colors duration-200"
          style={{ minHeight: "160px" }}
        >
          {preview ? (
            <img
              src={preview}
              alt="preview"
              className="w-full h-48 object-cover"
            />
          ) : (
            <div className="h-40 flex flex-col items-center justify-center gap-2 bg-white/40">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[rgb(74,68,102)] to-[rgb(110,173,188)] flex items-center justify-center shadow-sm">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-[rgb(74,68,102)]/50 text-xs font-semibold">
                Click to upload image
              </p>
            </div>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) handleFile(e.target.files[0]);
            }}
          />
        </div>

        {/* Title */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.12em]">
            Title
          </label>
          <input
            type="text"
            placeholder="Give your post a title…"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-white/60 rounded-xl px-4 py-3 text-sm text-[rgb(74,68,102)] placeholder-[rgb(74,68,102)]/30 border border-[rgb(74,68,102)]/10 focus:outline-none focus:border-[rgb(110,173,188)]/60 focus:bg-white transition-all duration-200"
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-bold text-[rgb(74,68,102)]/40 uppercase tracking-[0.12em]">
            Caption
          </label>
          <textarea
            placeholder="What's on your mind…"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            rows={3}
            className="w-full bg-white/60 rounded-xl px-4 py-3 text-sm text-[rgb(74,68,102)] placeholder-[rgb(74,68,102)]/30 border border-[rgb(74,68,102)]/10 focus:outline-none focus:border-[rgb(110,173,188)]/60 focus:bg-white resize-none transition-all duration-200"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-1">
          <button
            onClick={() => onSave(title, desc, img)}
            className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-[rgb(74,68,102)] via-[rgb(88,80,120)] to-[rgb(110,173,188)] text-white text-sm font-bold tracking-wide shadow-[0_4px_12px_rgba(74,68,102,0.18)] hover:shadow-[0_6px_18px_rgba(110,173,188,0.25)] hover:scale-[1.01] active:scale-[0.98] transition-all duration-300"
          >
            Post
          </button>
          <button
            onClick={onCancel}
            className="flex-1 py-3.5 rounded-2xl border-2 border-[rgb(74,68,102)]/12 bg-white/50 text-[rgb(74,68,102)] text-sm font-semibold hover:bg-white hover:border-[rgb(110,173,188)]/50 hover:shadow-md transition-all duration-300"
          >
            Cancel
          </button>
        </div>
      </div>
    </ReactModal>
  );
};
