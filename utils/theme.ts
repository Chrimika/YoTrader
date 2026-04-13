// ─── COULEURS ─────────────────────────────────────────────────────────────────
export const Colors = {
  // Fonds
  bgPrimary:    '#0D0F14',
  bgCard:       '#161B22',
  bgCardPress:  '#1C2128',

  // Accents
  green:        '#00C896',
  greenDim:     '#00C89626',
  gold:         '#F0B429',
  goldDim:      '#F0B42926',
  red:          '#FF4D4D',
  redDim:       '#FF4D4D26',

  // Textes
  textPrimary:  '#E6EDF3',
  textSecondary:'#8B949E',
  textMuted:    '#484F58',

  // Bordures
  border:       '#21262D',
  borderFocus:  '#00C896',

  // Overlay
  overlay:      '#0D0F14CC',
} as const;

// ─── ESPACEMENT ───────────────────────────────────────────────────────────────
export const Spacing = {
  xs:  4,
  sm:  8,
  md:  16,
  lg:  24,
  xl:  32,
  xxl: 48,
} as const;

// ─── BORDER RADIUS ────────────────────────────────────────────────────────────
export const Radius = {
  sm:   8,
  md:   12,
  lg:   16,
  xl:   24,
  full: 999,
} as const;

// ─── TYPOGRAPHIE ──────────────────────────────────────────────────────────────
export const Font = {
  regular:   'Montserrat_400Regular',
  medium:    'Montserrat_500Medium',
  semiBold:  'Montserrat_600SemiBold',
  bold:      'Montserrat_700Bold',
  extraBold: 'Montserrat_800ExtraBold',
} as const;

export const TextStyle = {
  h1:      { fontFamily: Font.bold,     fontSize: 28, lineHeight: 36, color: Colors.textPrimary },
  h2:      { fontFamily: Font.bold,     fontSize: 22, lineHeight: 30, color: Colors.textPrimary },
  h3:      { fontFamily: Font.semiBold, fontSize: 18, lineHeight: 26, color: Colors.textPrimary },
  body:    { fontFamily: Font.regular,  fontSize: 15, lineHeight: 22, color: Colors.textPrimary },
  bodySm:  { fontFamily: Font.regular,  fontSize: 13, lineHeight: 20, color: Colors.textSecondary },
  label:   { fontFamily: Font.medium,   fontSize: 12, lineHeight: 16, color: Colors.textSecondary, letterSpacing: 0.5 },
  price:   { fontFamily: Font.bold,     fontSize: 15, color: Colors.textPrimary },
  priceLg: { fontFamily: Font.bold,     fontSize: 26, color: Colors.textPrimary },
} as const;

// ─── OMBRES ───────────────────────────────────────────────────────────────────
export const Shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  modal: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 16,
  },
} as const;
