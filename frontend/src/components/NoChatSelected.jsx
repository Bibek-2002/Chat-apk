import { MessageSquare } from "lucide-react";

const NoChatSelected = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-10 bg-gradient-to-br from-[#120a3d]/60 via-[#0b0628]/70 to-[#05031a]/80 p-12 text-center">
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 animate-pulse rounded-full bg-violet-500/20 blur-3xl" />
        <div className="relative flex size-24 items-center justify-center rounded-[28px] border border-violet-500/30 bg-[#0b0628] shadow-[0_0_45px_rgba(139,92,246,0.4)]">
          <MessageSquare className="size-10 text-indigo-200" />
        </div>
      </div>
      <div className="space-y-4">
        <h2 className="text-3xl font-semibold text-white">Welcome to TwinkleChat</h2>
        <p className="mx-auto max-w-md text-sm text-indigo-100/70">
          Select someone from the left to start an immersive conversation in your new cosmic chat space.
        </p>
      </div>
    </div>
  );
};

export default NoChatSelected;
