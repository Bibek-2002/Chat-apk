import { Users } from "lucide-react";

const SidebarSkeleton = () => {
  // Create 8 skeleton items
  const skeletonContacts = Array(8).fill(null);

  return (
    <aside className="flex h-full w-24 flex-col border-r border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-200 lg:w-72">
      <div className="w-full border-b border-white/10 p-5">
        <div className="flex items-center gap-3 text-slate-300">
          <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/30 to-emerald-400/30">
            <Users className="size-5" />
          </div>
          <span className="hidden text-sm font-medium uppercase tracking-[0.2em] lg:block">Contacts</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-4">
        <div className="space-y-2">
          {skeletonContacts.map((_, idx) => (
            <div
              key={idx}
              className="flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-3 py-3"
            >
              <div className="relative mx-auto size-12 rounded-2xl bg-slate-800/60 lg:mx-0">
                <div className="skeleton size-full rounded-2xl" />
              </div>
              <div className="hidden min-w-0 flex-1 lg:block">
                <div className="skeleton mb-2 h-4 w-32 rounded-full" />
                <div className="skeleton h-3 w-16 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default SidebarSkeleton;
