// Sistem visual PilahYuk — tema organik (warna alam, daun, tekstur lembut)

export const COLORS = {
  bg: '#F4F2E9',
  surface: '#FFFFFF',
  surfaceWarm: '#FCFBF6',
  ink: '#243024',
  inkDeep: '#1E4D30',
  primary: '#2E6B43',
  primaryDeep: '#1D4A30',
  leaf: '#A8D58B',
  leafSoft: '#DCEBD2',
  leafSoft2: '#BFDDB0',
  muted: '#6E7563',
  muted2: '#9AA08C',
  border: '#EFEDE0',
  borderStrong: '#E4E1D2',
  amberCard: '#FBF3DC',
  amberInk: '#6B5A1E',
};

// Warna per kategori sampah
export const CAT_COLORS = {
  organik:   { bg: '#E4F0D8', soft: '#EDF4E4', ink: '#3E6B1E', dot: '#6BA23A' },
  anorganik: { bg: '#FBEBD0', soft: '#FBF2E1', ink: '#9A6512', dot: '#E0A53C' },
  daur:      { bg: '#D9E9F2', soft: '#E6F1F7', ink: '#1F5C7A', dot: '#3E92C4' },
  b3:        { bg: '#F6DEDA', soft: '#FAE9E5', ink: '#9A3B2E', dot: '#D2604E' },
};

// Nama font hasil load @expo-google-fonts (lihat App.js)
export const FONTS = {
  display:   'BricolageGrotesque_700Bold',
  displayX:  'BricolageGrotesque_800ExtraBold',
  regular:   'HankenGrotesk_400Regular',
  medium:    'HankenGrotesk_500Medium',
  semibold:  'HankenGrotesk_600SemiBold',
  bold:      'HankenGrotesk_700Bold',
};
