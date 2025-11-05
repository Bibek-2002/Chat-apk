import { X } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  return (
    <div className="border-b border-violet-500/20 bg-gradient-to-r from-[#13094a]/70 via-[#0f0735]/80 to-[#09041f]/80 px-5 py-4 backdrop-blur-2xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="size-12 rounded-2xl border border-violet-500/30 bg-[#0b0628]/80 shadow-[0_0_25px_rgba(139,92,246,0.35)]">
              <img
                src={selectedUser.profilePic || "/avatar.png"}
                alt={selectedUser.fullName}
                className="size-full rounded-2xl object-cover"
              />
            </div>
            {onlineUsers.includes(selectedUser._id) && (
              <span className="absolute -bottom-1 -right-1 size-3 rounded-full border border-[#0b0628] bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{selectedUser.fullName}</h3>
            <p className="text-xs uppercase tracking-[0.3em] text-indigo-100/70">
              {onlineUsers.includes(selectedUser._id) ? "Online" : "Offline"}
            </p>
          </div>
        </div>
        <button
          className="rounded-full border border-violet-500/30 bg-[#120a3d]/70 p-2 text-indigo-100 transition hover:border-violet-400/60 hover:bg-violet-500/20"
          onClick={() => setSelectedUser(null)}
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
};
export default ChatHeader;
