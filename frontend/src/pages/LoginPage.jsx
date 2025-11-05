import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import AuthImagePattern from "../components/AuthImagePattern";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Loader2, Lock, Mail, MessageSquare, Send } from "lucide-react";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { login, isLoggingIn } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    login(formData);
  };

  return (
    <div className="grid min-h-screen overflow-hidden bg-gradient-to-br from-[#090424] via-[#0f0537] to-[#05031a] lg:grid-cols-2">
      <div className="relative flex items-center justify-center px-6 py-16 sm:px-12">
        <div className="absolute inset-0">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(168,85,247,0.32),_transparent_60%)]" />
          <div className="pointer-events-none absolute inset-y-12 left-12 hidden h-[420px] w-[420px] rounded-full bg-sky-500/25 blur-3xl lg:block" />
          <div className="pointer-events-none absolute bottom-10 right-10 hidden h-64 w-64 rounded-full bg-fuchsia-500/20 blur-3xl lg:block" />
        </div>
        <div className="relative z-10 w-full max-w-md space-y-10 rounded-3xl border border-violet-500/20 bg-[#0b0628]/80 p-10 shadow-[0_45px_90px_-50px_rgba(129,140,248,0.7)] backdrop-blur-3xl">
          <div className="flex flex-col gap-5 text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-3xl border border-white/10 bg-white/5">
              <MessageSquare className="size-7 text-sky-300" />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-semibold text-white">Welcome Back</h1>
              <p className="text-sm text-slate-400">Sign in to continue your conversations</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.35em] text-slate-400">Email</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-500">
                  <Mail className="size-5" />
                </div>
                <input
                  type="email"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-12 py-4 text-sm text-white outline-none transition focus:border-sky-400/70 focus:ring-0"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.35em] text-slate-400">Password</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-500">
                  <Lock className="size-5" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-12 py-4 text-sm text-white outline-none transition focus:border-sky-400/70 focus:ring-0"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-4 flex items-center text-slate-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-400 py-4 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isLoggingIn}
            >
              {isLoggingIn ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-5" />}
              {isLoggingIn ? "Signing in" : "Sign in"}
            </button>
          </form>

          <div className="text-center text-sm text-slate-400">
            Don&apos;t have an account?
            <Link to="/signup" className="ml-2 text-sky-300 hover:text-sky-200">
              Create account
            </Link>
          </div>
        </div>
      </div>

      <AuthImagePattern
        title={"Welcome back to TwinkleChat"}
        subtitle={"Reconnect instantly and drift through your conversations with style."}
      />
    </div>
  );
};
export default LoginPage;
