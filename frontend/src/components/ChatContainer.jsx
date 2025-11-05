import { useChatStore } from "../store/useChatStore";
import { useEffect, useRef } from "react";

import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import MessageSkeleton from "./skeletons/MessageSkeleton";
import { useAuthStore } from "../store/useAuthStore";
import { formatMessageTime } from "../lib/utils";

const ChatContainer = () => {
  const {
    messages,
    getMessages,
    isMessagesLoading,
    selectedUser,
    subscribeToMessages,
    unsubscribeFromMessages,
  } = useChatStore();
  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    getMessages(selectedUser._id);

    subscribeToMessages();

    return () => unsubscribeFromMessages();
  }, [selectedUser._id, getMessages, subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    if (messageEndRef.current && messages) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (isMessagesLoading) {
    return (
      <div className="flex flex-1 flex-col overflow-hidden">
        <ChatHeader />
        <MessageSkeleton />
        <MessageInput />
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-gradient-to-br from-[#0f072f]/60 via-[#0a0524]/70 to-[#050218]/80">
      <ChatHeader />

      <div className="relative flex-1 overflow-y-auto px-4 py-6">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.18),_transparent_60%)]" />
        <div className="absolute inset-14 pointer-events-none bg-[radial-gradient(circle_at_bottom,_rgba(56,189,248,0.12),_transparent_65%)]" />
        <div className="relative z-10 flex flex-col gap-4">
          {messages.map((message, index) => {
            const isOwn = message.senderId === authUser._id;
            const showAvatar = index === messages.length - 1 || messages[index + 1].senderId !== message.senderId;
            return (
              <div key={message._id} className={`flex w-full ${isOwn ? "justify-end" : "justify-start"}`} ref={messageEndRef}>
                <div className={`flex max-w-lg items-end gap-3 ${isOwn ? "flex-row-reverse" : "flex-row"}`}>
                  {showAvatar && (
                    <div className="relative hidden sm:block">
                      <div className="size-10 rounded-2xl border border-violet-500/30 bg-[#0d0631]/80 shadow-[0_0_18px_rgba(139,92,246,0.35)]">
                        <img
                          src={isOwn ? authUser.profilePic || "/avatar.png" : selectedUser.profilePic || "/avatar.png"}
                          alt="profile"
                          className="size-full rounded-2xl object-cover"
                        />
                      </div>
                    </div>
                  )}
                  <div
                    className={`group rounded-3xl border border-violet-500/25 px-4 py-3 shadow-[0_18px_40px_-25px_rgba(129,140,248,0.75)] backdrop-blur-2xl transition ${
                      isOwn
                        ? "bg-gradient-to-r from-violet-500/70 via-indigo-500/65 to-sky-500/70 text-white"
                        : "bg-[#120a3d]/70 text-indigo-100"
                    }`}
                  >
                    {message.image && (
                      <img
                        src={message.image}
                        alt="Attachment"
                        className="mb-2 max-h-48 w-full rounded-2xl object-cover"
                      />
                    )}
                    {message.text && <p className="text-sm leading-relaxed">{message.text}</p>}
                    <time className={`mt-2 block text-[10px] uppercase tracking-[0.2em] ${isOwn ? "text-white/70" : "text-indigo-200/60"}`}>
                      {formatMessageTime(message.createdAt)}
                    </time>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <MessageInput />
    </div>
  );
};
export default ChatContainer;
