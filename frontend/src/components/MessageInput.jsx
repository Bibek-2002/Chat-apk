import { useRef, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { Image, Send, X } from "lucide-react";
import toast from "react-hot-toast";

const MessageInput = () => {
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const { sendMessage } = useChatStore();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;

    try {
      await sendMessage({
        text: text.trim(),
        image: imagePreview,
      });

      // Clear form
      setText("");
      setImagePreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return (
    <div className="w-full border-t border-violet-500/20 bg-gradient-to-r from-[#0d0631]/80 via-[#0a0524]/80 to-[#0b0630]/80 px-4 py-5 backdrop-blur-2xl">
      {imagePreview && (
        <div className="mb-4 flex items-center gap-3">
          <div className="relative overflow-hidden rounded-2xl border border-violet-500/30 bg-[#0b0628]/80 p-1 shadow-[0_12px_30px_-18px_rgba(168,85,247,0.6)]">
            <img src={imagePreview} alt="Preview" className="size-20 rounded-xl object-cover" />
            <button
              onClick={removeImage}
              className="absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full bg-rose-500 text-white shadow-[0_0_18px_rgba(244,63,94,0.6)]"
              type="button"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSendMessage} className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-3 rounded-2xl border border-violet-500/25 bg-[#120a3d]/70 px-4 py-3 shadow-[inset_0_0_0_rgba(0,0,0,0)]">
          <input
            type="text"
            className="w-full bg-transparent text-sm text-indigo-100 outline-none placeholder:text-indigo-300/40"
            placeholder="Craft your next cosmic message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleImageChange}
          />

          <button
            type="button"
            className={`hidden items-center justify-center rounded-full border border-violet-500/30 p-3 text-indigo-200 transition hover:border-violet-400/60 hover:bg-violet-500/15 sm:flex ${
              imagePreview ? "text-emerald-300" : ""
            }`}
            onClick={() => fileInputRef.current?.click()}
          >
            <Image size={18} />
          </button>
        </div>
        <button
          type="submit"
          className="flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_-20px_rgba(129,140,248,0.75)] transition hover:saturate-125 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!text.trim() && !imagePreview}
        >
          <Send size={18} className="mr-2" />
          Send
        </button>
      </form>
    </div>
  );
};
export default MessageInput;
