'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { UserProfile, Template } from '@/lib/types';
import { TEMPLATES, CATEGORIES } from '@/lib/templates';
import TemplateCard from '@/components/TemplateCard';
import PreviewModal from '@/components/PreviewModal';
import PremiumModal from '@/components/PremiumModal';

export default function HomePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [showPremium, setShowPremium] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('greetings_profile');
    if (!stored) {
      router.push('/');
      return;
    }
    setProfile(JSON.parse(stored));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('greetings_profile');
    router.push('/');
  };

  const handleTemplateClick = (template: Template) => {
    if (template.isPremium) {
      setShowPremium(true);
    } else {
      setSelectedTemplate(template);
    }
  };

  const filtered =
    activeCategory === 'All'
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.category === activeCategory);

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-400">Loading…</p>
      </div>
    );
  }

  const initial = profile.name.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden bg-purple-100 border border-purple-200 flex items-center justify-center flex-shrink-0">
              {profile.photoUrl ? (
                <img src={profile.photoUrl} alt="profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-purple-600 font-bold text-sm">{initial}</span>
              )}
            </div>
            <div>
              <p className="text-[11px] text-gray-400 leading-none">Welcome back</p>
              <p className="text-sm font-semibold text-gray-800 leading-tight">{profile.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">🎉</span>
            <button
              onClick={handleLogout}
              className="text-xs text-gray-400 hover:text-red-500 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4">
        {/* Hero text */}
        <div className="py-5">
          <h2 className="text-xl font-bold text-gray-800">🔥 Trending for Today</h2>
          <p className="text-gray-400 text-sm mt-0.5">Pick a template and personalize it</p>
        </div>

        {/* Category chips */}
        <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide -mx-4 px-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition border ${
                activeCategory === cat
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-purple-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Template count */}
        <p className="text-xs text-gray-400 mt-3 mb-3">
          {filtered.length} templates {activeCategory !== 'All' ? `in ${activeCategory}` : 'total'}
        </p>

        {/* Template grid */}
        <div className="grid grid-cols-2 gap-3 pb-10">
          {filtered.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              profile={profile}
              onClick={() => handleTemplateClick(template)}
            />
          ))}
        </div>
      </div>

      {/* Free template preview modal */}
      {selectedTemplate && (
        <PreviewModal
          template={selectedTemplate}
          profile={profile}
          onClose={() => setSelectedTemplate(null)}
        />
      )}

      {/* Premium upsell modal */}
      {showPremium && <PremiumModal onClose={() => setShowPremium(false)} />}
    </div>
  );
}
