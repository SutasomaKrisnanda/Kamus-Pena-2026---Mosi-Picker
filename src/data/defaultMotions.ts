import type { Motion } from '../types';

export const TOTAL_MOTIONS = 6;
export const MAX_MOTION_LENGTH = 640;

export const ALL_MOTION_IDS = [1, 2, 3, 4, 5, 6] as const;

export const DEFAULT_MOTIONS: readonly Motion[] = [
  {
    id: 1,
    text: 'Menurunnya minat anggota untuk terlibat dalam kepanitiaan HERMESTHA menunjukkan adanya tantangan dalam pengelolaan sumber daya manusia organisasi. Di sisi lain, tingginya beban akademik mahasiswa menuntut organisasi untuk memiliki sistem pembagian tanggung jawab yang lebih efektif dan proporsional. Bagaimana strategi Anda dalam menciptakan sistem pengelolaan sumber daya manusia yang mampu meningkatkan partisipasi anggota sekaligus menjaga keseimbangan antara tanggung jawab organisasi dan akademik?',
  },
  {
    id: 2,
    text: "Minimnya kesediaan anggota untuk mengambil peran sebagai fungsionaris serta rendahnya minat fungsionaris untuk melanjutkan kepengurusan sebagai kepala divisi menunjukkan adanya tantangan dalam menciptakan regenerasi kepemimpinan yang berkelanjutan di HERMESTHA. Apa strategi strategis Anda dalam membangun sistem regenerasi kepemimpinan yang mampu memastikan ketersediaan kader potensial pada setiap jenjang struktural HERMESTHA?",
  },
  {
    id: 3,
    text: 'Kredibilitas seorang ketua tidak hanya ditentukan oleh kewenangan struktural yang dimilikinya, tetapi juga oleh konsistensi dalam mengambil keputusan dan kemampuannya mengakomodasi kebutuhan setiap elemen organisasi. Namun, perbedaan pandangan antara ketua dan kepala divisi mengenai tata kelola organisasi dapat memunculkan krisis kepercayaan terhadap kepemimpinan. Bagaimana Anda membangun legitimasi dan kredibilitas kepemimpinan agar setiap kebijakan yang ditetapkan dapat memperoleh kepercayaan dan dukungan dari seluruh elemen HERMESTHA?',
  },
  {
    id: 4,
    text: 'Menurunnya minat anggota terhadap merchandise HERMESTHA, khususnya produk jaket fungsionaris, menunjukkan adanya tantangan dalam mempertahankan relevansi produk usaha organisasi terhadap kebutuhan dan preferensi anggota. Apa program strategis Anda dalam mengembangkan Funmerch sebagai unit usaha yang inovatif, adaptif, dan berkelanjutan?',
  },
  {
    id: 5,
    text: 'Rendahnya capaian indeks prestasi anggota dan stagnasi target menuju PIMNAS menunjukkan bahwa pengembangan kapasitas akademik dan prestasi kompetitif masih menjadi tantangan bagi HERMESTHA. Padahal, organisasi mahasiswa seharusnya mampu menjadi wadah pengembangan potensi akademik sekaligus pencapaian prestasi anggotanya. Bagaimana strategi Anda dalam mengintegrasikan pengembangan akademik dan pembinaan prestasi guna mewujudkan HERMESTHA sebagai organisasi yang unggul secara akademik dan kompetitif?',
  },
  {
    id: 6,
    text: 'Kegiatan studi banding yang dilaksanakan HERMESTHA cenderung masih berorientasi pada pemenuhan agenda formal organisasi, sementara esensi utama studi banding sebagai sarana pertukaran pengetahuan, pengalaman, dan praktik baik ant organisasi belum terimplementasi secara optimal. Apa strategi Anda dalam mentransformasi kegiatan studi banding menjadi sarana pengembangan organisasi yang memberikan dampak nyata dan berkelanjutan bagi HERMESTHA?',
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
