const MessageSkeleton = () => {
  // Create an array of 6 items for skeleton messages
  const skeletonMessages = Array(6).fill(null);

  return (
    <div className="relative flex-1 overflow-y-auto px-4 py-6">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.14),_transparent_60%)]" />
      <div className="absolute inset-12 pointer-events-none bg-[radial-gradient(circle_at_bottom,_rgba(56,189,248,0.12),_transparent_65%)]" />
      <div className="relative z-10 space-y-6">
        {skeletonMessages.map((_, idx) => (
          <div key={idx} className={`flex w-full ${idx % 2 === 0 ? "justify-start" : "justify-end"}`}>
            <div className={`flex max-w-sm items-end gap-3 ${idx % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
              <div className="relative hidden size-10 rounded-2xl border border-violet-500/30 bg-[#0d0631]/70 shadow-[0_0_18px_rgba(139,92,246,0.35)] sm:block">
                <div className="skeleton size-full rounded-2xl" />
              </div>
              <div className="rounded-3xl border border-violet-500/25 bg-[#120a3d]/70 px-4 py-5 shadow-[0_18px_40px_-25px_rgba(129,140,248,0.6)]">
                <div className="skeleton h-4 w-24 rounded-full" />
                <div className="mt-3 space-y-3">
                  <div className="skeleton h-3 w-40 rounded-full" />
                  <div className="skeleton h-3 w-32 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MessageSkeleton;
