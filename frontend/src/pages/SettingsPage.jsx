import { THEMES } from "../constants";
import { useThemeStore } from "../store/useThemeStore";
import { Send } from "lucide-react";

const PREVIEW_MESSAGES = [
  { id: 1, content: "Hey! How's it going?", isSent: false },
  { id: 2, content: "I'm doing great! Just working on some new features.", isSent: true },
];

const SettingsPage = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="min-h-screen bg-transparent pt-24">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 pb-24">
        <div className="space-y-3 text-center">
          <p className="text-xs uppercase tracking-[0.45em] text-slate-400">Personalize</p>
          <h2 className="text-3xl font-semibold text-white">Tailor your TwinkleChat vibes</h2>
          <p className="text-sm text-slate-400">Choose a theme and preview how your cosmic chats will glow.</p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col gap-10">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-inner shadow-black/20">
                <h3 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Themes</h3>
                <p className="mt-2 text-xs text-slate-500">Tap to instantly restyle your experience.</p>
                <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                  {THEMES.map((t) => (
                    <button
                      key={t}
                      className={`group flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/70 p-3 text-xs font-medium text-slate-300 transition hover:border-sky-400/40 hover:bg-slate-800/70 ${
                        theme === t ? "border-sky-400/60 bg-slate-800/80" : ""
                      }`}
                      onClick={() => setTheme(t)}
                    >
                      <div className="flex h-12 w-full items-center justify-center rounded-xl" data-theme={t}>
                        <div className="flex w-full gap-1 rounded-lg bg-base-100 p-1">
                          <div className="h-8 flex-1 rounded-md bg-primary"></div>
                          <div className="h-8 flex-1 rounded-md bg-secondary"></div>
                          <div className="h-8 flex-1 rounded-md bg-accent"></div>
                          <div className="h-8 flex-1 rounded-md bg-neutral"></div>
                        </div>
                      </div>
                      <span className="truncate text-[10px] uppercase tracking-[0.3em] text-slate-500 group-hover:text-slate-300">
                        {t.charAt(0).toUpperCase() + t.slice(1)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-inner shadow-black/20">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(79,70,229,0.08),_transparent_65%)]" />
                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Active theme</p>
                      <p className="text-lg font-semibold text-white">{theme.charAt(0).toUpperCase() + theme.slice(1)}</p>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-slate-300">
                      Previewing
                    </span>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Palette</p>
                    <div className="mt-3 flex gap-2">
                      <span className="h-10 w-10 rounded-full border border-white/10 bg-primary" data-theme={theme} />
                      <span className="h-10 w-10 rounded-full border border-white/10 bg-secondary" data-theme={theme} />
                      <span className="h-10 w-10 rounded-full border border-white/10 bg-accent" data-theme={theme} />
                      <span className="h-10 w-10 rounded-full border border-white/10 bg-neutral" data-theme={theme} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-inner shadow-black/20">
              <h3 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Live preview</h3>
              <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900/70 shadow-lg" data-theme={theme}>
                <div className="border-b border-white/10 bg-white/5 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-2xl bg-primary text-primary-content font-semibold">
                      J
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">John Doe</p>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Online</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 px-5 py-6">
                  {PREVIEW_MESSAGES.map((message) => (
                    <div key={message.id} className={`flex ${message.isSent ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-xs rounded-2xl border border-white/10 px-4 py-3 text-sm leading-relaxed shadow-lg ${
                          message.isSent
                            ? "bg-gradient-to-r from-indigo-500/60 via-sky-500/60 to-emerald-400/60 text-white"
                            : "bg-white/10 text-slate-200"
                        }`}
                      >
                        <p>{message.content}</p>
                        <span className={`mt-2 block text-[10px] uppercase tracking-[0.2em] ${message.isSent ? "text-white/70" : "text-slate-500"}`}>
                          12:00 PM
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/10 bg-white/5 px-5 py-4">
                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-slate-300">
                    <input className="flex-1 bg-transparent text-slate-200 outline-none" placeholder="Type a message..." value="This is a preview" readOnly />
                    <button className="flex size-10 items-center justify-center rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-400 text-white shadow-lg">
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SettingsPage;
