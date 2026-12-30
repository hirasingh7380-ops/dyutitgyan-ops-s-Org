import React, { useState } from 'react';
import { Download, Smartphone, Share, PlusSquare, MoreVertical, X, WifiOff } from 'lucide-react';
import { usePWAInstall, useOnlineStatus } from '../../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'header' }) => {
  const { isInstallable, isInstalled, isIOS, isMobile, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  // Hide completely when already running inside the installed standalone mobile app
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      {variant === 'card' ? (
        <button
          type="button"
          onClick={() => void handleClick()}
          className="w-full bg-gradient-hero text-white rounded-2xl p-4 shadow-card hover:opacity-95 flex items-center justify-between gap-3 text-left transition cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-gold text-[#2d1b4e] flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="font-display font-bold text-sm truncate">
                Install Mobile App
              </div>
              <div className="text-[11px] text-purple-200 truncate">
                Open full screen without Chrome / Safari bar
              </div>
            </div>
          </div>
          <Download className="w-4 h-4 text-amber-300 shrink-0" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => void handleClick()}
          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-plum-100 hover:bg-plum-100/80 text-[#2d1b4e] text-xs font-bold transition cursor-pointer shrink-0"
          title="Install Mobile App"
        >
          <Download className="w-3.5 h-3.5 text-[#6b43b0]" />
          <span className="hidden lg:inline">Install App</span>
        </button>
      )}

      {showGuide && (
        <div className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-plum-100 p-6 text-[#1b1426]">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-brand text-white flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-base text-[#2d1b4e]">
                    Install Dyudit Gyan App
                  </h3>
                  <p className="text-[11px] text-[#6c5f82]">Runs full-screen like a native app</p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close install guide"
                onClick={() => setShowGuide(false)}
                className="p-1.5 rounded-lg text-[#6c5f82] hover:bg-plum-50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-3 text-sm text-[#4b3e61] mb-5">
                <li className="flex items-start gap-2.5">
                  <Share className="w-4 h-4 text-[#6b43b0] shrink-0 mt-0.5" />
                  <span>
                    Safari toolbar me <strong>Share</strong> button tap karein.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <PlusSquare className="w-4 h-4 text-[#6b43b0] shrink-0 mt-0.5" />
                  <span>
                    Neeche scroll karke <strong>Add to Home Screen</strong> select karein aur <strong>Add</strong> tap karein.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="space-y-3 text-sm text-[#4b3e61] mb-5">
                <li className="flex items-start gap-2.5">
                  <MoreVertical className="w-4 h-4 text-[#6b43b0] shrink-0 mt-0.5" />
                  <span>
                    {isMobile ? 'Chrome' : 'Browser'} me top-right <strong>Menu (⋮)</strong> tap karein.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Download className="w-4 h-4 text-[#6b43b0] shrink-0 mt-0.5" />
                  <span>
                    <strong>Install app</strong> ya <strong>Add to Home screen</strong> choose karein.
                  </span>
                </li>
              </ol>
            )}

            <p className="text-[11px] text-[#6c5f82] bg-plum-50 rounded-xl p-3 mb-4 leading-relaxed">
              App install hone ke baad ye Home Screen se seedha bina Chrome/Safari bar ke open hoga. Login/Sign Up browser popup me secure tarike se hokar turant app me wapas aa jayega.
            </p>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full py-2.5 rounded-xl bg-gradient-brand text-white text-sm font-bold hover:opacity-95 cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 md:bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-[#1b1426] shadow-lg">
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Offline mode — cached view active</span>
    </div>
  );
};
