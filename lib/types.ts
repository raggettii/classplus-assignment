export interface UserProfile {
  name: string;
  photoUrl: string | null; // base64 data URL
}

export interface Template {
  id: string;
  category: string;
  quote: string;
  isPremium: boolean;
  // Tailwind gradient classes for preview
  gradient: string;
  // Hex colors for canvas download
  colors: {
    bg1: string;
    bg2: string;
    headerBg: string;
    quoteColor: string;
  };
}
