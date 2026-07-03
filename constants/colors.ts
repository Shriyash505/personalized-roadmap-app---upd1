// constants/colors.ts
// Every color used in the app lives here.
// Components never hardcode hex values — they always import from this file.
// This makes theming, dark mode, and rebrand trivially easy.

export const Colors = {
  // ── Background Layers ──────────────────────────────────────────
  // Layered surface system inspired by Linear/Notion's depth logic
  bgBase: '#0D0F14',          // Deepest canvas — screen background
  bgSurface: '#13161C',       // Cards / elevated surfaces (level 1)
  bgElevated: '#1A1E27',      // Modals, dropdowns (level 2)
  bgSubtle: '#1E2230',        // Subtle separators, skeleton loaders

  // ── Brand / Accent ─────────────────────────────────────────────
  // A cool indigo-violet — distinctive, not the usual blue or green
  accentPrimary: '#6C7FFF',   // CTAs, progress fills, active states
  accentSecondary: '#9B8FFF', // Softer tint for secondary highlights
  accentGlow: '#6C7FFF22',    // Transparent glow for card halos

  // ── Subject Colors ─────────────────────────────────────────────
  // Each subject has its own identity — muted, purposeful, not garish
  physics: '#4ECDC4',         // Teal — scientific, precise
  chemistry: '#FF6B9D',       // Rose — reactive, energetic
  mathematics: '#F7B731',     // Amber — logical, warm

  // ── Semantic Colors ────────────────────────────────────────────
  success: '#2ECC71',
  warning: '#F39C12',
  danger: '#E74C3C',
  streakOrange: '#FF7043',    // Duolingo-inspired streak fire

  // ── Typography ─────────────────────────────────────────────────
  textPrimary: '#F0F2F8',     // Headlines, names — almost white
  textSecondary: '#8A93B0',   // Subheadings, labels
  textMuted: '#4A5168',       // Disabled, placeholders, footnotes
  textInverse: '#0D0F14',     // Text on light/accent backgrounds

  // ── Borders & Dividers ─────────────────────────────────────────
  borderSubtle: '#1E2230',    // Hairline separators
  borderDefault: '#252A3A',   // Card borders
  borderStrong: '#363D54',    // Active / focused borders

  // ── Gradients (used as arrays for LinearGradient) ──────────────
  gradientAccent: ['#6C7FFF', '#9B8FFF'] as const,
  gradientPhysics: ['#4ECDC4', '#44A8A0'] as const,
  gradientChemistry: ['#FF6B9D', '#D4547D'] as const,
  gradientMathematics: ['#F7B731', '#E0A528'] as const,
  gradientCard: ['#13161C', '#1A1E27'] as const,

  // ── Transparent ────────────────────────────────────────────────
  transparent: 'transparent',
  overlay: 'rgba(13, 15, 20, 0.6)',
} as const;

export type ColorKey = keyof typeof Colors;