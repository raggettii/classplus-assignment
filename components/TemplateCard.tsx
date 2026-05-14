'use client';
import { Template, UserProfile } from '@/lib/types';

interface Props {
  template: Template;
  profile: UserProfile;
  onClick: () => void;
}

export default function TemplateCard({ template, profile, onClick }: Props) {
  const initial = profile.name.charAt(0).toUpperCase();

  return (
    <div
      onClick={onClick}
      className="relative rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-200 select-none"
      style={{ aspectRatio: '4/5' }}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${template.gradient}`} />

      {/* Dark header overlay */}
      <div className="absolute top-0 left-0 right-0 h-12 bg-black/50 flex items-center justify-center">
        <span className="text-white font-semibold text-sm tracking-wide">{profile.name}</span>
      </div>

      {/* Profile circle */}
      <div className="absolute top-7 left-3 w-12 h-12 rounded-full border-2 border-green-400 overflow-hidden bg-white/20 flex items-center justify-center">
        {profile.photoUrl ? (
          <img src={profile.photoUrl} alt="profile" className="w-full h-full object-cover" />
        ) : (
          <span className="text-white font-bold text-lg">{initial}</span>
        )}
      </div>

      {/* Quote */}
      <div className="absolute inset-0 flex items-center justify-center px-4 pt-14 pb-8">
        <p className="text-white text-center text-xs leading-5 font-medium drop-shadow">
          {template.quote}
        </p>
      </div>

      {/* Premium badge */}
      {template.isPremium && (
        <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
          PREMIUM
        </div>
      )}

      {/* Category pill */}
      <div className="absolute bottom-2 right-2 bg-black/30 text-white text-[10px] px-2 py-0.5 rounded-full">
        {template.category}
      </div>
    </div>
  );
}
