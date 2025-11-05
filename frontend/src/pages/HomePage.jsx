import { useChatStore } from "../store/useChatStore";

import Sidebar from "../components/Sidebar";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";

const HomePage = () => {
  const { selectedUser } = useChatStore();

  return (
    <div className="min-h-screen bg-transparent pt-24">
      <div className="mx-auto flex h-[calc(100vh-7rem)] w-full max-w-6xl flex-col px-4">
        <div className="relative h-full rounded-3xl border border-violet-500/20 bg-[#0d0631]/70 shadow-[0_40px_80px_-45px_rgba(59,130,246,0.45)] backdrop-blur-3xl">
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top,_rgba(147,51,234,0.2),_transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_bottom,_rgba(45,212,191,0.08),_transparent_55%)]" />
          <div className="relative z-10 flex h-full rounded-3xl overflow-hidden">
            <Sidebar />
            {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
          </div>
        </div>
      </div>
    </div>
  );
};
export default HomePage;
