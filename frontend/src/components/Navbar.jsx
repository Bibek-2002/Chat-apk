import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, MessageSquare, Settings, User } from "lucide-react";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <header className="fixed top-0 z-40 w-full border-b border-white/10 bg-gradient-to-br from-[#0a052c]/80 via-[#120a3d]/80 to-[#040221]/80 backdrop-blur-2xl">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="group flex items-center gap-3">
          <div className="size-11 rounded-2xl bg-gradient-to-br from-violet-500/80 via-fuchsia-500/75 to-sky-500/80 p-[1px] shadow-[0_0_30px_rgba(168,85,247,0.45)]">
            <div className="flex size-full items-center justify-center rounded-2xl bg-[#0b0628]">
              <MessageSquare className="h-5 w-5 text-indigo-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3" />
            </div>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-indigo-200/70">Stellar Network</p>
            <h1 className="text-xl font-semibold text-white">TwinkleChat</h1>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to={"/settings"}
            className="btn btn-sm gap-2 border border-violet-400/30 bg-violet-500/10 text-slate-100 transition hover:border-violet-400/60 hover:bg-violet-500/20"
          >
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">Settings</span>
          </Link>

          {authUser && (
            <>
              <Link
                to={"/profile"}
                className="btn btn-sm gap-2 border border-fuchsia-400/30 bg-fuchsia-500/10 text-slate-100 transition hover:border-fuchsia-400/60 hover:bg-fuchsia-500/20"
              >
                <User className="size-5" />
                <span className="hidden sm:inline">Profile</span>
              </Link>

              <button
                className="flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-sky-500/25 hover:border-sky-400/60"
                onClick={logout}
              >
                <LogOut className="size-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
export default Navbar;
