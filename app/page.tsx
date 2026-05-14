'use client';
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(file);
  };

  const saveAndGo = (displayName: string, photoUrl: string | null) => {
    setLoading(true);
    localStorage.setItem('greetings_profile', JSON.stringify({ name: displayName, photoUrl }));
    router.push('/home');
  };

  const handleContinue = () => {
    if (!name.trim()) return;
    saveAndGo(name.trim(), photo);
  };

  const handleGuest = () => {
    saveAndGo('Guest', null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl">
        {/* Logo area */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">🎉</div>
          <h1 className="text-2xl font-bold text-gray-800">Greetings App</h1>
          <p className="text-gray-400 text-sm mt-1">Create & share personalized cards</p>
        </div>

        {/* Photo picker */}
        <div className="flex flex-col items-center mb-6">
          <div
            onClick={() => fileRef.current?.click()}
            className="w-24 h-24 rounded-full overflow-hidden bg-gray-100 border-2 border-dashed border-purple-300 flex items-center justify-center cursor-pointer hover:border-purple-500 transition"
          >
            {photo ? (
              <img src={photo} alt="profile" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center">
                <div className="text-2xl">📷</div>
                <p className="text-[10px] text-gray-400 mt-1">Add Photo</p>
              </div>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
          {photo && (
            <button
              onClick={() => setPhoto(null)}
              className="text-xs text-red-400 mt-1 hover:text-red-600"
            >
              Remove photo
            </button>
          )}
        </div>

        {/* Name input */}
        <div className="mb-4">
          <label className="text-xs font-medium text-gray-600 mb-1 block">Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleContinue()}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-300 transition"
          />
        </div>

        {/* Actions */}
        <button
          onClick={handleContinue}
          disabled={!name.trim() || loading}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-40 text-white font-semibold py-3 rounded-xl transition mb-3"
        >
          {loading ? 'Loading…' : 'Continue'}
        </button>

        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400">or</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <button
          onClick={handleGuest}
          disabled={loading}
          className="w-full border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium py-3 rounded-xl transition text-sm"
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
}
