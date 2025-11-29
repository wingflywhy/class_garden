export interface Student {
  id: string;
  name: string;
  level: number; // 0 to MAX_LEVEL-1
  badges: number;
}

export type ThemeType = 'garden' | 'cyber';

export interface ThemeConfig {
  id: ThemeType;
  name: string;
  images: string[]; // Array of image URLs
  colors: {
    bar: string;
    bg: string;
    text: string;
    badge: string;
  };
}
