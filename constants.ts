import { ThemeConfig, ThemeType } from './types';

// Updated to 6 levels as per the 6-stage requirement (0 to 5)
export const MAX_LEVEL = 6;

export const INITIAL_STUDENT_NAMES = [
  "Alice", "Bob", "Charlie", "Diana", "Ethan", "Fiona",
  "George", "Hannah", "Ian", "Julia", "Kevin", "Luna"
];

// Sound Assets
// Using reliable Google CodeSkulptor assets to prevent "no supported sources" errors
export const SOUND_URLS = {
  GROW: 'https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3',
  LEVEL_UP: 'https://codeskulptor-demos.commondatastorage.googleapis.com/galaxy/bonus.wav'
};

// Configuration for Theme Images - Real Assets
const GARDEN_IMAGES = [
  "https://raw.githubusercontent.com/wingflywhy/static_resources/main/flower/flower_evolution_sprite_sheet_1.png", // Level 0 (Seed)
  "https://raw.githubusercontent.com/wingflywhy/static_resources/main/flower/flower_evolution_sprite_sheet_2.png", // Level 1
  "https://raw.githubusercontent.com/wingflywhy/static_resources/main/flower/flower_evolution_sprite_sheet_3.png", // Level 2
  "https://raw.githubusercontent.com/wingflywhy/static_resources/main/flower/flower_evolution_sprite_sheet_4.png", // Level 3
  "https://raw.githubusercontent.com/wingflywhy/static_resources/main/flower/flower_evolution_sprite_sheet_5.png", // Level 4
  "https://raw.githubusercontent.com/wingflywhy/static_resources/main/flower/flower_evolution_sprite_sheet_6.png"  // Level 5 (Final)
];

const CYBER_IMAGES = [
  "https://raw.githubusercontent.com/wingflywhy/static_resources/main/robot/robot_evolution_pixel_sheet_1.png", // Level 0 (Core)
  "https://raw.githubusercontent.com/wingflywhy/static_resources/main/robot/robot_evolution_pixel_sheet_2.png", // Level 1
  "https://raw.githubusercontent.com/wingflywhy/static_resources/main/robot/robot_evolution_pixel_sheet_3.png", // Level 2
  "https://raw.githubusercontent.com/wingflywhy/static_resources/main/robot/robot_evolution_pixel_sheet_4.png", // Level 3
  "https://raw.githubusercontent.com/wingflywhy/static_resources/main/robot/robot_evolution_pixel_sheet_5.png", // Level 4
  "https://raw.githubusercontent.com/wingflywhy/static_resources/main/robot/robot_evolution_pixel_sheet_6.png"  // Level 5 (Final)
];

export const THEMES: Record<ThemeType, ThemeConfig> = {
  garden: {
    id: 'garden',
    name: 'Secret Garden',
    images: GARDEN_IMAGES,
    colors: {
      bar: 'bg-green-500',
      bg: 'bg-green-50',
      text: 'text-green-800',
      badge: 'bg-yellow-400',
    },
  },
  cyber: {
    id: 'cyber',
    name: 'Cyber Dojo',
    images: CYBER_IMAGES,
    colors: {
      bar: 'bg-blue-500',
      bg: 'bg-slate-50',
      text: 'text-slate-800',
      badge: 'bg-cyan-400',
    },
  },
};