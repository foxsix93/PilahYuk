// Data kategori & item sampah + konten edukasi (cara buang, kenapa penting)
import { Leaf, Package2, Recycle, AlertTriangle } from 'lucide-react-native';
import { CAT_COLORS } from './theme';

export const CATEGORIES = [
  {
    id: 'organik',
    name: 'Organik',
    desc: 'Terurai secara alami',
    icon: Leaf,
    colors: CAT_COLORS.organik,
    bin: 'Tempat sampah HIJAU',
    steps: [
      'Pisahkan dari sampah lain sejak di dapur',
      'Tiriskan air agar tidak cepat bau',
      'Masukkan ke komposter atau wadah organik',
      'Olah jadi kompos untuk tanaman',
    ],
    why: 'Sampah organik yang menumpuk di TPA melepas gas metana. Dikompos, ia justru menyuburkan tanah dan menutup siklus alami.',
  },
  {
    id: 'anorganik',
    name: 'Anorganik',
    desc: 'Sulit terurai alami',
    icon: Package2,
    colors: CAT_COLORS.anorganik,
    bin: 'Tempat sampah KUNING / abu-abu',
    steps: [
      'Bersihkan sisa makanan atau cairan',
      'Keringkan sebelum dikumpulkan',
      'Kumpulkan rapi dalam satu wadah',
      'Setor ke TPS atau petugas kebersihan',
    ],
    why: 'Plastik dan sejenisnya butuh ratusan tahun untuk terurai dan mudah mencemari tanah serta laut bila tercampur.',
  },
  {
    id: 'daur',
    name: 'Daur Ulang',
    desc: 'Bisa diolah kembali',
    icon: Recycle,
    colors: CAT_COLORS.daur,
    bin: 'Tempat sampah BIRU',
    steps: [
      'Bilas hingga bersih dari sisa isi',
      'Keringkan dan pipihkan agar hemat ruang',
      'Pisahkan jenis: plastik, kertas, logam',
      'Setor ke bank sampah terdekat',
    ],
    why: 'Mendaur ulang menghemat energi dan bahan baku — 1 kg kertas daur ulang menyelamatkan pohon dan ribuan liter air.',
  },
  {
    id: 'b3',
    name: 'B3 / Berbahaya',
    desc: 'Limbah bahan berbahaya',
    icon: AlertTriangle,
    colors: CAT_COLORS.b3,
    bin: 'Drop point B3 khusus',
    steps: [
      'JANGAN campur dengan sampah biasa',
      'Simpan dalam wadah tertutup dan aman',
      'Jauhkan dari anak-anak dan air',
      'Antar ke drop point B3, apotek, atau bank sampah',
    ],
    why: 'Mengandung zat beracun seperti logam berat dan bahan kimia. Salah buang bisa mencemari air tanah dan membahayakan kesehatan.',
  },
];

const RAW_ITEMS = [
  ['organik', 'Sisa makanan', 'Nasi, sayur, tulang'],
  ['organik', 'Kulit buah & sayur', 'Pisang, jeruk, wortel'],
  ['organik', 'Daun & ranting kering', 'Dari sapuan halaman'],
  ['organik', 'Ampas kopi & teh', 'Bagus untuk kompos'],
  ['organik', 'Cangkang telur', 'Hancurkan dulu'],
  ['organik', 'Nasi basi', 'Jangan ke wastafel'],
  ['anorganik', 'Kantong plastik', 'Kresek belanja'],
  ['anorganik', 'Styrofoam', 'Wadah makanan'],
  ['anorganik', 'Popok sekali pakai', 'Bungkus rapat'],
  ['anorganik', 'Bungkus snack', 'Kemasan metalize'],
  ['anorganik', 'Sedotan plastik', 'Pakai sedotan ulang'],
  ['anorganik', 'Tisu bekas', 'Tidak bisa didaur ulang'],
  ['daur', 'Botol plastik PET', 'Air mineral, soda'],
  ['daur', 'Kardus & kertas', 'Pipihkan dulu'],
  ['daur', 'Kaleng aluminium', 'Minuman kaleng'],
  ['daur', 'Botol kaca', 'Hati-hati pecah'],
  ['daur', 'Koran bekas', 'Ikat rapi'],
  ['b3', 'Baterai bekas', 'Jangan dibakar'],
  ['b3', 'Bohlam / lampu', 'Mudah pecah'],
  ['b3', 'Kaleng cat & pilox', 'Sisa bahan kimia'],
  ['b3', 'Obat kadaluarsa', 'Jangan buang ke toilet'],
  ['b3', 'Elektronik rusak', 'E-waste'],
  ['b3', 'Oli bekas', 'Cemari air parah'],
];

export const ITEMS = RAW_ITEMS.map((r, i) => ({
  id: 'i' + i,
  catId: r[0],
  name: r[1],
  note: r[2],
}));

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
export const getCategoryItems = (catId) => ITEMS.filter((i) => i.catId === catId);
export const getItem = (id) => ITEMS.find((i) => i.id === id) || ITEMS[0];
export const searchItems = (q) => {
  const s = (q || '').trim().toLowerCase();
  if (!s) return ITEMS;
  return ITEMS.filter((i) => i.name.toLowerCase().includes(s));
};
