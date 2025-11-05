import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Eye, EyeOff, Loader2, Lock, Mail, MessageSquare, User } from "lucide-react";
import { Link } from "react-router-dom";

import AuthImagePattern from "../components/AuthImagePattern";
import toast from "react-hot-toast";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const { signup, isSigningUp } = useAuthStore();

  const validateForm = () => {
    if (!formData.fullName.trim()) return toast.error("Full name is required");
    if (!formData.email.trim()) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(formData.email)) return toast.error("Invalid email format");
    if (!formData.password) return toast.error("Password is required");
    if (formData.password.length < 6) return toast.error("Password must be at least 6 characters");

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const success = validateForm();

    if (success === true) signup(formData);
  };

  return (
    <div className="grid min-h-screen overflow-hidden lg:grid-cols-2">
      <div className="relative flex items-center justify-center px-6 py-16 sm:px-12">
        <div className="absolute inset-0">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.25),_transparent_55%)]" />
          <div className="pointer-events-none absolute inset-y-16 right-16 hidden h-[420px] w-[420px] rounded-full bg-emerald-400/20 blur-3xl lg:block" />
        </div>
        <div className="relative z-10 w-full max-w-md space-y-10 rounded-3xl border border-white/10 bg-slate-950/60 p-10 shadow-2xl backdrop-blur-3xl">
          <div className="flex flex-col gap-5 text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-3xl border border-white/10 bg-white/5">
              <MessageSquare className="size-7 text-emerald-300" />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-semibold text-white">Create an account</h1>
              <p className="text-sm text-slate-400">Join a constellation of conversations</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.35em] text-slate-400">Full name</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-500">
                  <User className="size-5" />
                </div>
                <input
                  type="text"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-12 py-4 text-sm text-white outline-none transition focus:border-emerald-400/70 focus:ring-0"
                  placeholder="Aurora Vega"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.35em] text-slate-400">Email</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-500">
                  <Mail className="size-5" />
                </div>
                <input
                  type="email"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-12 py-4 text-sm text-white outline-none transition focus:border-emerald-400/70 focus:ring-0"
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
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/60 px-12 py-4 text-sm text-white outline-none transition focus:border-emerald-400/70 focus:ring-0"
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
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 via-sky-500 to-indigo-500 py-4 text-sm font-semibold text-white shadow-lg shadow-emerald-400/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isSigningUp}
            >
              {isSigningUp ? <Loader2 className="size-5 animate-spin" /> : <MessageSquare className="size-5" />}
              {isSigningUp ? "Creating" : "Create account"}
            </button>
          </form>

          <div className="text-center text-sm text-slate-400">
            Already have an account?
            <Link to="/login" className="ml-2 text-emerald-300 hover:text-emerald-200">
              Sign in
            </Link>
          </div>
        </div>
      </div>

      <AuthImagePattern
        title="Step into TwinkleChat"
        subtitle="Connect across galaxies and keep your conversations orbiting in style."
      />
    </div>
  );
};
export default SignUpPage;
