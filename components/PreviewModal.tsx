"use client";
import { Template, UserProfile } from "@/lib/types";
import { downloadCard } from "@/lib/templates";

interface Props {
  template: Template;
  profile: UserProfile;
  onClose: () => void;
}

export default function PreviewModal({ template, profile, onClose }: Props) {
  const initial = profile.name.charAt(0).toUpperCase();

  const handleDownload = () => {
    downloadCard(template, profile);
  };

  const handleShare = async () => {
    const text = `${profile.name} sends you greetings!\n\n${template.quote}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Greeting Card", text });
      } catch {
        // user cancelled
      }
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(text);
      alert("Text copied to clipboard! Paste it anywhere to share.");
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `${profile.name} sends you greetings!\n\n${template.quote}`,
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex flex-col items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm bg-white rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h3 className="font-semibold text-gray-800">Preview</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl leading-none"
          >
            ✕
          </button>
        </div>

        {/* Card preview */}
        <div
          className={`relative bg-gradient-to-br ${template.gradient}`}
          style={{ aspectRatio: "4/5" }}
        >
          {/* Dark header */}
          <div className="absolute top-0 left-0 right-0 h-14 bg-black/50 flex items-center justify-center">
            <span className="text-white font-semibold tracking-wide">
              {profile.name}
            </span>
          </div>

          {/* Profile circle */}
          <div className="absolute top-8 left-4 w-16 h-16 rounded-full border-[3px] border-green-400 overflow-hidden bg-white/20 flex items-center justify-center">
            {profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt="profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-white font-bold text-2xl">{initial}</span>
            )}
          </div>

          {/* Quote */}
          <div className="absolute inset-0 flex items-center justify-center px-6 pt-20 pb-10">
            <p className="text-white text-center text-sm leading-6 font-medium drop-shadow-md">
              {template.quote}
            </p>
          </div>

          {/* Branding */}
          <div className="absolute bottom-2 right-0 left-0 text-center">
            <span className="text-white/50 text-[10px]">
              ClassPlus Assignment
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="p-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-xl transition text-sm"
            >
              <span>⬇️</span> Download
            </button>
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2.5 rounded-xl transition text-sm"
            >
              <span>📤</span> Share
            </button>
          </div>

          <button
            onClick={handleWhatsApp}
            className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium py-2.5 rounded-xl transition text-sm"
          >
            <span>💬</span> Share on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
