export const EVENT_LOGOS = [
  {
    src: '/assets/logo-undiksha.png',
    alt: 'Universitas Pendidikan Ganesha',
    label: 'UNDIKSHA',
    heightMultiplier: 1,
  },
  {
    src: '/assets/logo-hermestha.png',
    alt: 'BSO Ilmiah FK Undiksha Hermestha',
    label: 'HERMESTHA',
    heightMultiplier: 1,
  },
  {
    src: '/assets/logo-diktisaintek.png',
    alt: 'Diktisaintek Berdampak',
    label: 'DIKTISAINTEK',
    heightMultiplier: 1,
  },
  {
    src: '/assets/logo-kamus-pena-umum.png',
    alt: 'Kamus Pena',
    label: 'KAMUS PENA',
    // Compensates for baked-in vertical transparent padding so its optical height matches the other logos in normal layout flow.
    heightMultiplier: 1.12,
  },
] as const;
