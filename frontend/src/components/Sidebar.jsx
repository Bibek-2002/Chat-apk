import { useEffect, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import { Users } from "lucide-react";

const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();

  const { onlineUsers } = useAuthStore();
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const filteredUsers = showOnlineOnly
    ? users.filter((user) => onlineUsers.includes(user._id))
    : users;

  if (isUsersLoading) return <SidebarSkeleton />;

  return (
    <aside className="flex h-full w-24 flex-col border-r border-violet-500/20 bg-gradient-to-b from-[#13094a]/90 via-[#0c082f]/85 to-[#05031a]/90 backdrop-blur-2xl transition-all duration-200 lg:w-72">
      <div className="w-full border-b border-violet-500/20 p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/40 via-indigo-500/30 to-sky-500/40 text-indigo-100 shadow-[0_0_20px_rgba(139,92,246,0.35)]">
            <Users className="size-5" />
          </div>
          <span className="hidden text-sm font-medium uppercase tracking-[0.32em] text-indigo-100/80 lg:block">
            Contacts
          </span>
        </div>
        <div className="mt-4 hidden items-center justify-between rounded-xl border border-violet-500/25 bg-[#0d0631]/70 px-3 py-2 text-xs text-indigo-100/70 lg:flex">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={showOnlineOnly}
              onChange={(e) => setShowOnlineOnly(e.target.checked)}
              className="checkbox checkbox-xs border-violet-400/40 bg-transparent"
            />
            Show online only
          </label>
          <span className="text-indigo-200/70">{Math.max(onlineUsers.length - 1, 0)} live</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-4">
        <div className="space-y-2">
          {filteredUsers.map((user) => (
            <button
              key={user._id}
              onClick={() => setSelectedUser(user)}
              className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border border-transparent bg-white/0 px-3 py-3 text-left transition-all hover:-translate-y-[2px] hover:border-violet-500/30 hover:bg-violet-500/10 hover:shadow-[0_18px_40px_-20px_rgba(129,140,248,0.65)] ${
                selectedUser?._id === user._id
                  ? "border-violet-500/50 bg-violet-500/15 shadow-[0_20px_45px_-25px_rgba(139,92,246,0.9)]"
                  : ""
              }`}
            >
              <div className="relative mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#120a3d]/80 lg:mx-0">
                <img
                  src={user.profilePic || "/avatar.png"}
                  alt={user.name}
                  className="size-12 rounded-2xl object-cover"
                />
                {onlineUsers.includes(user._id) && (
                  <span className="absolute -bottom-1 -right-1 size-3.5 rounded-full border border-[#0b0628] bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
                )}
              </div>
              <div className="hidden min-w-0 flex-1 lg:block">
                <div className="flex items-center justify-between">
                  <p className="truncate text-sm font-semibold text-white">{user.fullName}</p>
                  {onlineUsers.includes(user._id) && <span className="text-[10px] uppercase text-emerald-300">Online</span>}
                </div>
                <p className="truncate text-xs text-indigo-100/70">
                  {onlineUsers.includes(user._id) ? "Available to chat" : "Tap to start a conversation"}
                </p>
              </div>
            </button>
          ))}

          {filteredUsers.length === 0 && (
            <div className="rounded-2xl border border-dashed border-violet-500/30 px-4 py-6 text-center text-xs text-indigo-100/60">
              No online users yet
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
export default Sidebar;
