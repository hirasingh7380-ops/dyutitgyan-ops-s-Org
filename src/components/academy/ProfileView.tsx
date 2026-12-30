import React, { useEffect, useState } from 'react';
import {
  User,
  LogOut,
  ShieldCheck,
  Gamepad2,
  HeartHandshake,
  Save,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface ProfileViewProps {
  enrolledCount: number;
  onOpenAdmin: () => void;
  onOpenDonate: () => void;
  onLaunchGame: () => void;
  onRequireSignIn: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  enrolledCount,
  onOpenAdmin,
  onOpenDonate,
  onLaunchGame,
  onRequireSignIn,
}) => {
  const { user, profile, isAdmin, signOutUser, updateUserProfile } = useAuth();
  const [name, setName] = useState(profile?.displayName || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    setName(profile?.displayName || '');
    setPhone(profile?.phone || '');
  }, [profile]);

  if (!user) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-3xl border border-plum-100 shadow-card p-8 text-center mt-6">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-plum-50 text-[#4c2e82] flex items-center justify-center mb-4">
          <User className="w-7 h-7" />
        </div>
        <h1 className="font-display text-2xl font-extrabold text-[#2d1b4e] mb-2">
          Learner Profile
        </h1>
        <p className="text-sm text-[#5b4f6e] leading-relaxed mb-6">
          Sign in with Google to save your courses, progress, phone number, and donation history.
        </p>
        <button
          type="button"
          onClick={onRequireSignIn}
          className="px-6 py-3 rounded-xl bg-gradient-brand text-white text-sm font-bold hover:opacity-95 cursor-pointer"
        >
          Sign In with Google
        </button>
      </div>
    );
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      await updateUserProfile({ displayName: name, phone });
      setFeedback('Profile updated successfully.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Failed to save profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      <div className="bg-gradient-hero text-white rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-card">
        <div className="flex items-center gap-4">
          {profile?.photoURL ? (
            <img
              src={profile.photoURL}
              alt={profile.displayName}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-2xl object-cover border-2 border-white/40"
            />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-gradient-gold text-[#2d1b4e] flex items-center justify-center font-display font-extrabold text-2xl">
              {(profile?.displayName || 'L').charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <h1 className="font-display text-xl sm:text-2xl font-extrabold truncate">
              {profile?.displayName || 'Learner'}
            </h1>
            <p className="text-xs sm:text-sm text-purple-200 truncate">{profile?.email}</p>
            <p className="text-xs text-amber-300 font-semibold mt-1">
              {enrolledCount} enrolled {enrolledCount === 1 ? 'course' : 'courses'}
              {isAdmin ? ' · Admin' : ''}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void signOutUser()}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold border border-white/20 transition cursor-pointer shrink-0"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={onLaunchGame}
          className="bg-white rounded-2xl border border-plum-100 p-4 shadow-card hover:shadow-card-hover flex items-center gap-3 text-left transition cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <Gamepad2 className="w-5 h-5" />
          </div>
          <div>
            <div className="font-display font-bold text-sm text-[#1b1426]">Play Kids Game</div>
            <div className="text-[11px] text-[#6c5f82]">Hindi, English & Math</div>
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenDonate}
          className="bg-white rounded-2xl border border-plum-100 p-4 shadow-card hover:shadow-card-hover flex items-center gap-3 text-left transition cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#6b43b0] flex items-center justify-center shrink-0">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div>
            <div className="font-display font-bold text-sm text-[#1b1426]">Donate</div>
            <div className="text-[11px] text-[#6c5f82]">Support our mission</div>
          </div>
        </button>

        {isAdmin && (
          <button
            type="button"
            onClick={onOpenAdmin}
            className="bg-white rounded-2xl border border-emerald-200 p-4 shadow-card hover:shadow-card-hover flex items-center gap-3 text-left transition cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-[#1b1426]">Admin Panel</div>
              <div className="text-[11px] text-emerald-700 font-medium">Manage courses & users</div>
            </div>
          </button>
        )}
      </div>

      {/* Edit Profile Form */}
      <form onSubmit={handleSave} className="bg-white rounded-3xl border border-plum-100 shadow-card p-6 space-y-4">
        <h2 className="font-display text-lg font-extrabold text-[#2d1b4e]">
          Account Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#5b4f6e] mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-plum-100 text-sm text-[#1b1426] focus:outline-none focus:border-[#6b43b0]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5b4f6e] mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              maxLength={20}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-plum-100 text-sm text-[#1b1426] focus:outline-none focus:border-[#6b43b0]"
            />
          </div>
        </div>

        {feedback && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-brand text-white text-sm font-bold hover:opacity-95 disabled:opacity-60 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Changes
        </button>
      </form>
    </div>
  );
};
