const AuthImagePattern = ({ title, subtitle }) => {
  return (
    <div className="relative hidden min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),_transparent_60%)] p-12 lg:flex">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.15),_transparent_60%)]" />
      <div className="relative z-10 w-full max-w-xl rounded-3xl border border-white/15 bg-slate-950/70 p-12 text-center shadow-2xl backdrop-blur-3xl">
        <div className="mx-auto grid w-40 grid-cols-4 gap-3 pb-10">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className={`aspect-square rounded-2xl bg-gradient-to-tr from-sky-500/30 via-indigo-500/20 to-emerald-400/30 ${
                i % 3 === 0 ? "animate-pulse" : ""
              }`}
            />
          ))}
        </div>
        <h2 className="text-3xl font-semibold text-white">{title}</h2>
        <p className="mt-4 text-sm text-slate-300">{subtitle}</p>
      </div>
    </div>
  );
};

export default AuthImagePattern;
