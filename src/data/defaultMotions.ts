import type { Motion } from '../types';

export const TOTAL_MOTIONS = 6;
export const MAX_MOTION_LENGTH = 640;

export const ALL_MOTION_IDS = [1, 2, 3, 4, 5, 6] as const;

export const DEFAULT_MOTIONS: readonly Motion[] = [
  {
    id: 1,
    text: 'Dewan ini percaya bahwa estetika visual (dekorasi dan desain) lebih menentukan keberhasilan branding sebuah acara dibanding kuantitas konten dokumentasi.',
  },
  {
    id: 2,
    text: "Dewan ini menyesalkan budaya 'foto dulu sebelum mulai' yang mengorbankan esensi dan kekhidmatan acara.",
  },
  {
    id: 3,
    text: 'Dewan ini percaya bahwa dalam era media sosial, tim PDD seharusnya memiliki hak veto atas konsep acara demi memaksimalkan potensi viral.',
  },
  {
    id: 4,
    text: 'Dewan ini akan mewajibkan seluruh panitia lintas divisi menjadi kontributor dokumentasi aktif alih-alih mengandalkan tim PDD semata.',
  },
  {
    id: 5,
    text: 'Dewan ini percaya bahwa penggunaan AI generatif untuk aset publikasi dan dekorasi lebih menguntungkan daripada mengandalkan kreativitas manual tim.',
  },
  {
    id: 6,
    text: 'Dewan ini percaya bahwa penerapan empat hari kerja dalam seminggu akan meningkatkan produktivitas nasional.',
  },
];

export function createDefaultMotions(): Motion[] {
  return DEFAULT_MOTIONS.map((motion) => ({ ...motion }));
}

export function createDefaultDrawData() {
  return {
    motions: createDefaultMotions(),
    remaining: [...ALL_MOTION_IDS],
    history: [] as number[],
    muted: false,
  };
}
