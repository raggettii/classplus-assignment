import { Template, UserProfile } from './types';

export const CATEGORIES = ['All', 'Birthday', 'Anniversary', 'Festival', 'Shayari', 'Motivational'];

export const TEMPLATES: Template[] = [
  {
    id: '1',
    category: 'Birthday',
    quote: '🎂 Wishing you a day filled with happiness and a year filled with joy. Happy Birthday!',
    isPremium: false,
    gradient: 'from-pink-400 to-orange-300',
    colors: { bg1: '#f472b6', bg2: '#fb923c', headerBg: 'rgba(0,0,0,0.55)', quoteColor: '#fff' },
  },
  {
    id: '2',
    category: 'Birthday',
    quote: '🎉 Another year older, wiser, and more wonderful. Have an amazing birthday!',
    isPremium: false,
    gradient: 'from-yellow-400 to-pink-400',
    colors: { bg1: '#facc15', bg2: '#f472b6', headerBg: 'rgba(0,0,0,0.55)', quoteColor: '#fff' },
  },
  {
    id: '3',
    category: 'Birthday',
    quote: '✨ May your birthday sparkle with moments of love, laughter, and all things beautiful.',
    isPremium: true,
    gradient: 'from-purple-500 to-pink-500',
    colors: { bg1: '#a855f7', bg2: '#ec4899', headerBg: 'rgba(0,0,0,0.6)', quoteColor: '#ffe4f0' },
  },
  {
    id: '4',
    category: 'Anniversary',
    quote: '💑 Every love story is beautiful, but ours is my favorite. Happy Anniversary!',
    isPremium: false,
    gradient: 'from-red-400 to-rose-600',
    colors: { bg1: '#f87171', bg2: '#e11d48', headerBg: 'rgba(0,0,0,0.55)', quoteColor: '#fff' },
  },
  {
    id: '5',
    category: 'Anniversary',
    quote: '💍 Years together have only made our bond stronger. Here\'s to forever and always.',
    isPremium: true,
    gradient: 'from-rose-400 to-fuchsia-500',
    colors: { bg1: '#fb7185', bg2: '#d946ef', headerBg: 'rgba(0,0,0,0.55)', quoteColor: '#fff5f5' },
  },
  {
    id: '6',
    category: 'Festival',
    quote: '🪔 May the festival of lights bring joy, peace, and prosperity to your home. Happy Diwali!',
    isPremium: false,
    gradient: 'from-yellow-500 to-orange-500',
    colors: { bg1: '#eab308', bg2: '#f97316', headerBg: 'rgba(0,0,0,0.55)', quoteColor: '#fff' },
  },
  {
    id: '7',
    category: 'Festival',
    quote: '🎊 Wishing you colorful moments, sweet memories, and a joyful celebration. Happy Holi!',
    isPremium: false,
    gradient: 'from-green-400 to-cyan-400',
    colors: { bg1: '#4ade80', bg2: '#22d3ee', headerBg: 'rgba(0,0,0,0.55)', quoteColor: '#fff' },
  },
  {
    id: '8',
    category: 'Festival',
    quote: '🌙 May this Eid bring happiness, health, and peace to you and your family. Eid Mubarak!',
    isPremium: true,
    gradient: 'from-emerald-500 to-teal-600',
    colors: { bg1: '#10b981', bg2: '#0d9488', headerBg: 'rgba(0,0,0,0.6)', quoteColor: '#d1fae5' },
  },
  {
    id: '9',
    category: 'Shayari',
    quote: '🌹 तू पास हो या दूर, फर्क नहीं पड़ता,\nतेरा ख्याल ही मेरे चेहरे पर मुस्कान ला देता है।',
    isPremium: false,
    gradient: 'from-rose-300 to-pink-500',
    colors: { bg1: '#fda4af', bg2: '#ec4899', headerBg: 'rgba(0,0,0,0.55)', quoteColor: '#fff' },
  },
  {
    id: '10',
    category: 'Shayari',
    quote: '💫 क्या हिसाब दूँ तुम्हें अपनी चाहत का,\nहर साँस के फासलों में तुम्हें पाया।',
    isPremium: false,
    gradient: 'from-violet-400 to-purple-600',
    colors: { bg1: '#a78bfa', bg2: '#9333ea', headerBg: 'rgba(0,0,0,0.55)', quoteColor: '#f3e8ff' },
  },
  {
    id: '11',
    category: 'Shayari',
    quote: '🌙 मोहब्बत का यह रंग अजब है,\nजो डुबोए वो ही तैरना सिखाए।',
    isPremium: true,
    gradient: 'from-indigo-500 to-blue-600',
    colors: { bg1: '#6366f1', bg2: '#2563eb', headerBg: 'rgba(0,0,0,0.6)', quoteColor: '#e0e7ff' },
  },
  {
    id: '12',
    category: 'Motivational',
    quote: '🚀 Believe in yourself. Every expert was once a beginner. Keep going!',
    isPremium: false,
    gradient: 'from-sky-400 to-blue-600',
    colors: { bg1: '#38bdf8', bg2: '#2563eb', headerBg: 'rgba(0,0,0,0.55)', quoteColor: '#fff' },
  },
  {
    id: '13',
    category: 'Motivational',
    quote: '🌟 Your only limit is your mind. Break the walls. Chase your dreams relentlessly.',
    isPremium: true,
    gradient: 'from-amber-400 to-orange-500',
    colors: { bg1: '#fbbf24', bg2: '#f97316', headerBg: 'rgba(0,0,0,0.55)', quoteColor: '#fff' },
  },
];

// ─── Canvas download helper ───────────────────────────────────────────────────

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const paragraphs = text.split('\n');
  let currentY = y;
  for (const para of paragraphs) {
    const words = para.split(' ');
    let line = '';
    for (const word of words) {
      const testLine = line + word + ' ';
      if (ctx.measureText(testLine).width > maxWidth && line !== '') {
        ctx.fillText(line.trim(), x, currentY);
        currentY += lineHeight;
        line = word + ' ';
      } else {
        line = testLine;
      }
    }
    if (line.trim()) {
      ctx.fillText(line.trim(), x, currentY);
      currentY += lineHeight;
    }
  }
  return currentY;
}

function drawCard(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  template: Template,
  profile: UserProfile,
  profileImg: HTMLImageElement | null
) {
  const W = canvas.width;
  const H = canvas.height;

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, template.colors.bg1);
  grad.addColorStop(1, template.colors.bg2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Dark header bar
  ctx.fillStyle = template.colors.headerBg;
  ctx.fillRect(0, 0, W, 80);

  // User name in header
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(profile.name, W / 2, 52);

  // Profile circle (top-left, overlapping header)
  const cx = 65;
  const cy = 80;
  const r = 44;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.closePath();

  // Green border
  ctx.strokeStyle = '#22c55e';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.clip();

  if (profileImg) {
    ctx.drawImage(profileImg, cx - r, cy - r, r * 2, r * 2);
  } else {
    // Initials fallback
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    ctx.restore();
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${r}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(profile.name.charAt(0).toUpperCase(), cx, cy + r / 3);
    ctx.save();
  }
  ctx.restore();

  // Quote text
  const padding = 28;
  ctx.fillStyle = template.colors.quoteColor;
  ctx.font = '20px sans-serif';
  ctx.textAlign = 'center';
  wrapText(ctx, template.quote, W / 2, 165, W - padding * 2, 34);

  // Bottom branding
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.font = '13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Made with Greetings App', W / 2, H - 16);
}

export function downloadCard(template: Template, profile: UserProfile) {
  const canvas = document.createElement('canvas');
  canvas.width = 400;
  canvas.height = 480;
  const ctx = canvas.getContext('2d')!;

  const doDownload = (img: HTMLImageElement | null) => {
    drawCard(ctx, canvas, template, profile, img);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `greeting-${template.id}.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, 'image/png');
  };

  if (profile.photoUrl) {
    const img = new Image();
    img.onload = () => doDownload(img);
    img.onerror = () => doDownload(null);
    img.src = profile.photoUrl;
  } else {
    doDownload(null);
  }
}
