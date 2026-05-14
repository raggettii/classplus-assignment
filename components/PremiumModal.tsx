'use client';

interface Props {
  onClose: () => void;
}

export default function PremiumModal({ onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60" onClick={onClose}>
      <div
        className="bg-white w-full max-w-md rounded-t-2xl p-6 pb-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-5" />

        <div className="text-center mb-6">
          <div className="text-5xl mb-3">👑</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Premium Template</h2>
          <p className="text-gray-500 text-sm">
            Unlock all premium templates with a subscription. Get unlimited access to exclusive
            designs, special categories, and more.
          </p>
        </div>

        {/* Features list */}
        <div className="bg-gray-50 rounded-xl p-4 mb-5 space-y-2">
          {[
            '✅ Unlimited premium templates',
            '✅ Ad-free experience',
            '✅ Early access to new designs',
            '✅ Custom font options',
          ].map((f) => (
            <p key={f} className="text-sm text-gray-700">
              {f}
            </p>
          ))}
        </div>

        <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-bold py-3 rounded-xl transition mb-3">
          Upgrade to Premium — ₹99/month
        </button>

        <button onClick={onClose} className="w-full text-gray-500 text-sm hover:text-gray-700 transition">
          Maybe later
        </button>
      </div>
    </div>
  );
}
