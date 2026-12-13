export interface ApkRelease {
  version: string;
  label: string;
  releaseDate: string;
  size: string;
  fileName: string;
  downloadUrl: string;
  highlights: string;
}

export interface ScreenshotItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: 'jungle' | 'customization' | 'combat';
}

export interface GameFeature {
  number: string;
  title: string;
  description: string;
  detail: string;
  previewImage?: string;
}

export const LATEST_RELEASE: ApkRelease = {
  version: '0.2',
  label: 'Latest Release',
  releaseDate: 'December 2026',
  size: '80.3 MB',
  fileName: 'KERALA MINI MILTIA BY NIBRAS.apk',
  downloadUrl: 'https://github.com/hiiamnibraz/KMM-LR/releases/download/LR/KERALA.MINI.MILTIA.BY.NIBRAS.apk',
  highlights:
    'Updated Kerala river jungle backdrop, high-contrast HD terrain tiles, coir rope tactical UI, and improved LAN + Bluetooth lobby stability.',
};

export const ALL_VERSIONS_URL =
  'https://github.com/hiiamnibraz/KERALA-MINI-MILTIA-BY-NIBRAS-ALL-VERSIONS/releases';

export const GAME_FEATURES: GameFeature[] = [
  {
    number: '01',
    title: 'High Graphics Mode',
    description:
      'Crisp 2D high-definition rendering across maps, foliage, explosive effects, and HUD gauges without sacrificing mobile frame rates.',
    detail: 'Configurable inside Settings → Configure → Graphics',
    previewImage: '/assets/aistudio/Screenshot_20261213-152900_8bdbbd92.png',
  },
  {
    number: '02',
    title: 'Kerala-Themed Environments',
    description:
      'Battle beneath lush coconut palm canopies, winding Kerala rivers, misty Western Ghats hills, and rich laterite earth cliffs.',
    detail: 'Authentic tropical backdrops & dark palm menu canvas',
    previewImage: '/assets/aistudio/Screenshot_20261213-152850_981fd6a8.png',
  },
  {
    number: '03',
    title: 'Realistic Weapon & Character Textures',
    description:
      'Detailed metallic rifles, tactical camo uniforms, armored cyborg skins, and sharpened particle fire lines for every duel.',
    detail: 'Upgraded sprites for guns, explosions, and armor',
  },
  {
    number: '04',
    title: 'Full LAN Multiplayer',
    description:
      'Host or join fast local Wi-Fi hotspot matches with zero internet required—built for hostel, campus, and squad sessions.',
    detail: 'Low-latency local Wi-Fi arena hosting',
  },
  {
    number: '05',
    title: 'Bluetooth Multiplayer',
    description:
      'Pair directly with nearby friends via Bluetooth for quick 1v1 or squad skirmishes anywhere, even completely offline.',
    detail: 'Direct device-to-device offline combat',
  },
  {
    number: '06',
    title: 'Custom Avatars & Coir Rope UI',
    description:
      'Expressive soldier loadouts—from armored robots to shaded officers—paired with tactile woven coir-rope buttons and Malayalam callouts.',
    detail: 'Hand-crafted Kerala coir & gold interface styling',
    previewImage: '/assets/aistudio/Screenshot_20261213-152604_cf179d0f.png',
  },
];

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'main-menu',
    src: '/assets/aistudio/Screenshot_20261213-152604_cf179d0f.png',
    title: 'Main Menu & Coir Interface',
    caption: 'Dark palm-frond lobby featuring Kerala Mini Militia branding and woven coir-rope buttons.',
    category: 'customization',
  },
  {
    id: 'jungle-caves',
    src: '/assets/aistudio/Screenshot_20261213-152900_8bdbbd92.png',
    title: 'Kerala Jungle Riverfront',
    caption: 'Lush coconut palm valley backdrop paired with earthy red laterite cliffs and HD soldiers.',
    category: 'jungle',
  },
  {
    id: 'jungle-squad',
    src: '/assets/aistudio/Screenshot_20261213-152915_52340604.png',
    title: 'Squad Firefight in the Palms',
    caption: 'Multi-soldier combat across rocky overhangs with drone bots and high-res foliage.',
    category: 'combat',
  },
  {
    id: 'move-aakaan',
    src: '/assets/aistudio/Screenshot_20261213-152850_981fd6a8.png',
    title: 'Tropical Backwater Arena',
    caption: 'Signature Malayalam-English "MOVE AAKAAN" callouts over scenic river & palm canopy.',
    category: 'jungle',
  },
  {
    id: 'bunker-combat',
    src: '/assets/aistudio/Screenshot_20261213-153023_2714ff72.png',
    title: 'Sandstone Bunker CQB',
    caption: 'Tactical indoor corridor duel featuring textured sandstone walls and woven coir HUD controls.',
    category: 'combat',
  },
  {
    id: 'avatar-camo',
    src: '/assets/aistudio/Screenshot_20261213-152615_151cc47e.png',
    title: 'Camo Commando Loadout',
    caption: 'Detailed woodland helmet, beard, and tactical olive uniform in the avatar hangar.',
    category: 'customization',
  },
  {
    id: 'avatar-officer',
    src: '/assets/aistudio/Screenshot_20261213-152620_74a80edf.png',
    title: 'Khaki Officer & Shades',
    caption: 'Custom khaki uniform with gold belt buckle and signature heart-frame shades.',
    category: 'customization',
  },
  {
    id: 'avatar-cyborg',
    src: '/assets/aistudio/Screenshot_20261213-152631_34aea555.png',
    title: 'Armored Cyborg Skin',
    caption: 'Riveted steel robot chassis with glowing red visor eyes in the profile screen.',
    category: 'customization',
  },
];
