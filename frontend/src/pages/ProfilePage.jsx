import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Camera, Mail, User } from "lucide-react";

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  return (
    <div className="min-h-screen bg-transparent pt-24">
      <div className="mx-auto w-full max-w-3xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-10 shadow-2xl backdrop-blur-xl">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-sky-400/5 to-emerald-400/15" />
          <div className="relative z-10 space-y-12">
            <div className="space-y-2 text-center">
              <p className="text-xs uppercase tracking-[0.45em] text-slate-400">Profile</p>
              <h1 className="text-3xl font-semibold text-white">Your cosmic identity</h1>
              <p className="text-sm text-slate-400">Keep your TwinkleChat presence updated</p>
            </div>

            <div className="flex flex-col items-center gap-6">
              <div className="relative">
                <div className="size-36 rounded-3xl border border-white/10 bg-white/5 p-1 shadow-lg shadow-sky-500/20">
                  <img
                    src={selectedImg || authUser.profilePic || "/avatar.png"}
                    alt="Profile"
                    className="size-full rounded-3xl object-cover"
                  />
                </div>
                <label
                  htmlFor="avatar-upload"
                  className={`absolute -bottom-2 -right-2 flex items-center gap-2 rounded-full border border-white/10 bg-gradient-to-r from-sky-500 to-emerald-400 px-4 py-2 text-xs font-semibold text-white shadow-lg transition hover:brightness-110 ${
                    isUpdatingProfile ? "pointer-events-none opacity-70" : ""
                  }`}
                >
                  <Camera className="size-4" />
                  {isUpdatingProfile ? "Uploading" : "Update"}
                  <input
                    type="file"
                    id="avatar-upload"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={isUpdatingProfile}
                  />
                </label>
              </div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                {isUpdatingProfile ? "Processing..." : "Tap update to refresh your avatar"}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-inner shadow-black/20">
                <div className="flex items-center gap-3 text-slate-400">
                  <User className="size-4" />
                  <span className="text-xs uppercase tracking-[0.3em]">Full name</span>
                </div>
                <p className="mt-3 text-lg font-semibold text-white">{authUser?.fullName}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-inner shadow-black/20">
                <div className="flex items-center gap-3 text-slate-400">
                  <Mail className="size-4" />
                  <span className="text-xs uppercase tracking-[0.3em]">Email</span>
                </div>
                <p className="mt-3 text-lg font-semibold text-white">{authUser?.email}</p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-inner shadow-black/20">
              <h2 className="text-base font-semibold uppercase tracking-[0.35em] text-slate-400">Account snapshot</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 text-sm text-slate-300">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Member since</p>
                  <p className="mt-3 text-lg font-semibold text-white">{authUser.createdAt?.split("T")[0]}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 text-sm text-slate-300">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Status</p>
                  <p className="mt-3 text-lg font-semibold text-emerald-300">Active</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProfilePage;
