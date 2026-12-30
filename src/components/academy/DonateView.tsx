import React, { useEffect, useState } from 'react';
import { HeartHandshake, CheckCircle2, Loader2, ArrowLeft } from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { DonationItem } from '../../data/academyData';
import { db, clampText, handleFirestoreError, OperationType, sanitizeId } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';

const PRESET_AMOUNTS = [10, 50, 100, 500, 1000];

interface DonateViewProps {
  onBack: () => void;
  onRequireSignIn: () => void;
}

export const DonateView: React.FC<DonateViewProps> = ({ onBack, onRequireSignIn }) => {
  const { user, profile } = useAuth();
  const [amount, setAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [history, setHistory] = useState<DonationItem[]>([]);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (!user || !user.emailVerified) {
      setHistory([]);
      return;
    }
    let active = true;
    const loadHistory = async () => {
      try {
        const snap = await getDocs(
          query(
            collection(db, 'donations'),
            where('userId', '==', user.uid),
            orderBy('createdAt', 'desc'),
            limit(15)
          )
        );
        if (active) {
          setHistory(
            snap.docs.map((d) => {
              const raw = d.data();
              return {
                id: d.id,
                userId: String(raw.userId || ''),
                donorName: String(raw.donorName || 'Supporter'),
                amountInr: Number(raw.amountInr || 0),
                note: typeof raw.note === 'string' ? raw.note : undefined,
                status: raw.status === 'completed' ? 'completed' : 'pledged',
                createdAtMs: raw.createdAt?.toMillis?.() ?? Date.now(),
              };
            })
          );
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'donations', { rethrow: false });
      }
    };
    void loadHistory();
    return () => {
      active = false;
    };
  }, [user]);

  const activeAmount = customAmount.trim() ? Number(customAmount) : amount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    if (!user) {
      onRequireSignIn();
      return;
    }
    if (!user.emailVerified) {
      setStatusMsg({ type: 'err', text: 'Please sign in with a verified Google account.' });
      return;
    }
    if (!Number.isFinite(activeAmount) || activeAmount < 10 || activeAmount > 1000000) {
      setStatusMsg({ type: 'err', text: 'Please choose an amount between ₹10 and ₹10,00,000.' });
      return;
    }

    setSubmitting(true);
    const id = sanitizeId(`don-${user.uid.slice(0, 8)}-${Date.now()}`);
    const donorName = clampText(profile?.displayName || user.displayName || 'Supporter', 80);
    const cleanNote = clampText(note, 240);

    try {
      const payload: Record<string, unknown> = {
        id,
        userId: user.uid,
        donorName,
        amountInr: Math.round(activeAmount),
        status: 'pledged',
        createdAt: serverTimestamp(),
      };
      if (cleanNote) payload.note = cleanNote;

      await setDoc(doc(db, 'donations', id), payload);
      setHistory((prev) => [
        {
          id,
          userId: user.uid,
          donorName,
          amountInr: Math.round(activeAmount),
          note: cleanNote || undefined,
          status: 'pledged',
          createdAtMs: Date.now(),
        },
        ...prev,
      ]);
      setNote('');
      setCustomAmount('');
      setStatusMsg({
        type: 'ok',
        text: `Thank you! Your donation pledge of ₹${Math.round(activeAmount).toLocaleString('en-IN')} has been recorded.`,
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `donations/${id}`, { rethrow: false });
      setStatusMsg({ type: 'err', text: 'Could not save your donation pledge. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5b4f6e] hover:text-[#2d1b4e] cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="rounded-3xl bg-gradient-hero text-white p-6 sm:p-8 shadow-card">
        <div className="w-12 h-12 rounded-2xl bg-gradient-gold text-[#2d1b4e] flex items-center justify-center mb-4">
          <HeartHandshake className="w-6 h-6" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold mb-2">
          Support Dyudit Gyan Mission
        </h1>
        <p className="text-sm text-purple-100/90 leading-relaxed max-w-xl">
          Every contribution helps expand free Hindi, English & Math learning games, audio stories, and scholarship batches for deserving students.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-plum-100 shadow-card p-6 sm:p-7 space-y-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5b4f6e] mb-3">
            Select Support Amount (INR)
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
            {PRESET_AMOUNTS.map((val) => {
              const selected = !customAmount.trim() && amount === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setAmount(val);
                    setCustomAmount('');
                  }}
                  className={`py-3 rounded-xl font-display font-extrabold text-sm transition cursor-pointer ${
                    selected
                      ? 'bg-[#2d1b4e] text-white shadow-sm'
                      : 'bg-plum-50 text-[#2d1b4e] hover:bg-plum-100'
                  }`}
                >
                  ₹{val}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#5b4f6e] mb-1.5">
              Custom Amount (₹)
            </label>
            <input
              type="number"
              min={10}
              max={1000000}
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="e.g. 251"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-plum-100 text-sm text-[#1b1426] focus:outline-none focus:border-[#6b43b0]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5b4f6e] mb-1.5">
              Encouragement Note (Optional)
            </label>
            <input
              type="text"
              maxLength={240}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="For kids learning & books"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#faf9fd] border border-plum-100 text-sm text-[#1b1426] focus:outline-none focus:border-[#6b43b0]"
            />
          </div>
        </div>

        {statusMsg && (
          <div
            className={`p-3.5 rounded-2xl text-sm flex items-start gap-2 border ${
              statusMsg.type === 'ok'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-amber-50 border-amber-200 text-amber-800'
            }`}
          >
            {statusMsg.type === 'ok' && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 px-5 rounded-xl bg-gradient-brand text-white font-display font-bold text-sm flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.99] transition disabled:opacity-60 cursor-pointer"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          Record Donation Pledge · ₹{Number.isFinite(activeAmount) ? Math.max(0, Math.round(activeAmount)).toLocaleString('en-IN') : '0'}
        </button>
        <p className="text-[11px] text-[#7c7091] text-center">
          Online payment gateway checkout is not connected in this preview; your pledge is saved to your academy account.
        </p>
      </form>

      {user && history.length > 0 && (
        <section className="bg-white rounded-3xl border border-plum-100 shadow-card p-6">
          <h2 className="font-display font-bold text-base text-[#2d1b4e] mb-3">
            Your Donation History
          </h2>
          <div className="divide-y divide-plum-50">
            {history.map((d) => (
              <div key={d.id} className="py-3 flex items-center justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <div className="font-semibold text-[#1b1426] truncate">
                    {d.note || 'Academy Support Pledge'}
                  </div>
                  <div className="text-xs text-[#7c7091] capitalize">{d.status}</div>
                </div>
                <div className="font-display font-extrabold text-[#2d1b4e] shrink-0">
                  ₹{d.amountInr.toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
